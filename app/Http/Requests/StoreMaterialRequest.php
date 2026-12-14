<?php

namespace App\Http\Requests;

use App\Models\MaterialType;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;

class StoreMaterialRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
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
            'description' => ['nullable', 'string'],
            'authors' => ['nullable', 'array'],
            'authors.*.type' => ['nullable', 'string', Rule::in(['Personal', 'Corporate'])],
            'authors.*.name' => ['required', 'string', 'max:255', 'distinct'],
            'editor' => ['nullable', 'string', 'max:255'],
            'edition' => ['nullable', 'string', 'max:255'],
            'year_published' => ['nullable', 'integer', 'between:1000,'.now()->year],
            'publishing_company' => ['nullable', 'string', 'max:255'],
            'place_of_publication' => ['nullable', 'string', 'max:255'],
            'series' => ['nullable', 'string', 'max:255'],
            'subject' => ['nullable', 'string', 'max:255'],
            'source_of_fund' => ['nullable', 'string', 'max:255'],
            'isbn' => $isBook ? ['nullable', 'string', 'max:32'] : ['prohibited'],
            'issn' => $isPeriodical ? ['nullable', 'string', 'max:32'] : ['prohibited'],
            'issue_number' => $isPeriodical ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'volume_number' => $isPeriodical ? ['nullable', 'string', 'max:255'] : ['prohibited'],
            'summary' => ['nullable', 'string'],
            'page_count' => ['nullable', 'integer', 'min:1'],
            'picture' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:5120'],
            'accession_no' => ['required', 'string', 'max:255', $this->accessionNoRule()],
            'call_no' => ['required', 'string', 'max:255'],
            'location_id' => ['required', 'integer', Rule::exists('locations', 'id')],
            'status_id' => ['required', 'integer', Rule::exists('material_statuses', 'id')],
        ];
    }

    /**
     * Get the uniqueness rule for the accession number.
     */
    protected function accessionNoRule(): Unique
    {
        return Rule::unique('material_copies', 'accession_no');
    }

    /**
     * Normalize author and editor names before validation.
     */
    protected function prepareForValidation(): void
    {
        $authors = collect($this->input('authors', []))
            ->map(fn (mixed $author): array => [
                'type' => is_array($author) ? trim((string) ($author['type'] ?? 'Personal')) : 'Personal',
                'name' => is_array($author) ? trim((string) ($author['name'] ?? '')) : trim((string) $author),
            ])
            ->filter(fn (array $author): bool => $author['name'] !== '' || $author['type'] !== 'Personal')
            ->map(fn (array $author): array => [
                'type' => in_array($author['type'], ['Personal', 'Corporate'], true) ? $author['type'] : $author['type'],
                'name' => $author['name'],
            ])
            ->values()
            ->all();

        $this->merge([
            'authors' => $authors,
            'editor' => is_string($this->input('editor')) && trim($this->input('editor')) !== ''
                ? trim($this->input('editor'))
                : null,
            'source_of_fund' => is_string($this->input('source_of_fund')) && trim($this->input('source_of_fund')) !== ''
                ? trim($this->input('source_of_fund'))
                : null,
            'issn' => is_string($this->input('issn')) && trim($this->input('issn')) !== ''
                ? trim($this->input('issn'))
                : null,
            'issue_number' => is_string($this->input('issue_number')) && trim($this->input('issue_number')) !== ''
                ? trim($this->input('issue_number'))
                : null,
            'volume_number' => is_string($this->input('volume_number')) && trim($this->input('volume_number')) !== ''
                ? trim($this->input('volume_number'))
                : null,
        ]);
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
