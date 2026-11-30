<?php

namespace App\Http\Requests;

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
        return [
            'material_type_id' => ['required', 'integer', Rule::exists('material_types', 'id')],
            'category_id' => ['required', 'integer', Rule::exists('material_categories', 'id')],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'authors' => ['required', 'array', 'min:1'],
            'authors.*.type' => ['required', 'string', 'in:Personal,Corporate'],
            'authors.*.name' => ['required', 'string', 'max:255', 'distinct'],
            'editor' => ['nullable', 'string', 'max:255'],
            'edition' => ['nullable', 'string', 'max:255'],
            'year_published' => ['nullable', 'integer', 'between:1000,'.now()->year],
            'publishing_company' => ['nullable', 'string', 'max:255'],
            'place_of_publication' => ['nullable', 'string', 'max:255'],
            'series' => ['nullable', 'string', 'max:255'],
            'subject' => ['nullable', 'string', 'max:255'],
            'isbn' => ['nullable', 'string', 'max:32'],
            'page_count' => ['nullable', 'integer', 'min:1'],
            'picture' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,gif', 'max:5120'],
            'accession_no' => ['required', 'string', 'max:255', $this->accessionNoRule()],
            'call_no' => ['required', 'string', 'max:255'],
            'location_id' => ['required', 'integer', Rule::exists('locations', 'id')],
            'shelf_no' => ['nullable', 'string', 'max:255'],
            'status_id' => ['required', 'integer', Rule::exists('material_statuses', 'id')],
            'is_borrowable' => ['required', 'boolean'],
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
                'type' => is_array($author) ? ($author['type'] ?? null) : null,
                'name' => is_array($author) ? trim((string) ($author['name'] ?? '')) : '',
            ])
            ->values()
            ->all();

        $this->merge([
            'authors' => $authors,
            'editor' => is_string($this->input('editor')) && trim($this->input('editor')) !== ''
                ? trim($this->input('editor'))
                : null,
        ]);
    }
}
