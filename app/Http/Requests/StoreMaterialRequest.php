<?php

namespace App\Http\Requests;

use App\Models\MaterialCategory;
use App\Models\MaterialType;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;
use Illuminate\Validation\Validator;

class StoreMaterialRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $type = $this->materialTypeName();
        $isBook = $type === 'book';
        $isPeriodical = $type === 'periodical reference';
        $isResearch = $type === 'research';

        return [
            'material_type_id' => ['required', 'integer', Rule::exists('material_types', 'id')],
            'category_id' => ['required', 'integer', Rule::exists('material_categories', 'id')],
            'title' => ['required', 'string', 'max:255'],
            'description' => $isBook ? ['nullable', 'string'] : ['prohibited'],
            'authors' => ($isBook || $isResearch) ? ['nullable', 'array'] : ['prohibited'],
            'authors.*.type' => ($isBook || $isResearch) ? ['nullable', 'string', Rule::in(['Personal', 'Corporate'])] : ['prohibited'],
            'authors.*.name' => ($isBook || $isResearch) ? ['required', 'string', 'max:255', 'distinct'] : ['prohibited'],
            'editor' => $isBook ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'edition' => $isBook ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'year_published' => ['nullable', 'integer', 'between:1000,'.now()->year],
            'publication_month' => $isPeriodical ? ['nullable', 'integer', 'between:1,12'] : ['prohibited'],
            'publishing_company' => ['nullable', 'string', 'max:255'],
            'place_of_publication' => $isBook ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'series' => $isBook ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'subject' => ($isResearch || $isBook) ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'isbn' => $isBook ? ['nullable', 'string', 'max:32'] : ['prohibited'],
            'issn' => $isPeriodical ? ['required', 'string', 'max:32'] : ['prohibited'],
            'issue_number' => $isPeriodical ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'volume_number' => $isPeriodical ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'summary' => ($isBook || $isResearch) ? ['nullable', 'string'] : ['prohibited'],
            'notes' => ['nullable', 'string'],
            'page_count' => $isBook ? ['nullable', 'integer', 'min:1'] : ['prohibited'],
            'dimensions' => $isBook ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'picture' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:5120'],
            'accession_no' => ['required', 'string', 'max:255', $this->accessionNoRule()],
            'call_no' => ['required', 'string', 'max:255'],
            'location_id' => ['required', 'integer', Rule::exists('locations', 'id')],
            'status_id' => ['required', 'integer', Rule::exists('material_statuses', 'id')],
            'source_of_fund' => ['required', 'string', 'max:255'],
        ];
    }

    public function after(): array
    {
        return [function (Validator $validator): void {
            $typeId = $this->integer('material_type_id');
            $categoryId = $this->integer('category_id');

            if (! $typeId || ! $categoryId) {
                return;
            }

            $matches = MaterialCategory::query()
                ->whereKey($categoryId)
                ->where('material_type_id', $typeId)
                ->exists();

            if (! $matches) {
                $validator->errors()->add('category_id', 'Selected category does not belong to the selected material type.');
            }
        }];
    }

    protected function accessionNoRule(): Unique
    {
        return Rule::unique('material_copies', 'accession_no');
    }

    protected function prepareForValidation(): void
    {
        $type = $this->materialTypeName();
        $isPeriodical = $type === 'periodical reference';

        $authors = collect($this->input('authors', []))
            ->map(fn (mixed $author): array => [
                'type' => is_array($author) ? trim((string) ($author['type'] ?? 'Personal')) : 'Personal',
                'name' => is_array($author) ? trim((string) ($author['name'] ?? '')) : trim((string) $author),
            ])
            ->filter(fn (array $author): bool => $author['name'] !== '')
            ->map(fn (array $author): array => [
                'type' => in_array($author['type'], ['Personal', 'Corporate'], true) ? $author['type'] : 'Personal',
                'name' => $author['name'],
            ])
            ->values()
            ->all();

        $this->merge([
            'authors' => $isPeriodical ? [] : $authors,
            'editor' => $this->trimOrNull('editor'),
            'source_of_fund' => $this->trimOrNull('source_of_fund'),
            'issn' => $this->trimOrNull('issn'),
            'issue_number' => $this->trimOrNull('issue_number'),
            'volume_number' => $this->trimOrNull('volume_number'),
            'dimensions' => $this->trimOrNull('dimensions'),
            'notes' => $this->trimOrNull('notes'),
            'subject' => $this->trimOrNull('subject'),
            'publishing_company' => $this->trimOrNull('publishing_company'),
            'place_of_publication' => $this->trimOrNull('place_of_publication'),
            'series' => $this->trimOrNull('series'),
            'isbn' => $this->trimOrNull('isbn'),
            'summary' => $this->trimOrNull('summary'),
            'description' => $this->trimOrNull('description'),
        ]);
    }

    protected function trimOrNull(string $key): ?string
    {
        $value = $this->input($key);

        return is_string($value) && trim($value) !== '' ? trim($value) : null;
    }

    protected function materialTypeName(): ?string
    {
        $typeId = $this->integer('material_type_id');

        if (! $typeId) {
            return null;
        }

        $name = MaterialType::query()->whereKey($typeId)->value('name');

        return is_string($name) ? strtolower($name) : null;
    }
}
