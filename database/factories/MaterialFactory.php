<?php

namespace Database\Factories;

use App\Models\Material;
use App\Models\MaterialCategory;
use App\Models\MaterialType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Material>
 */
class MaterialFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $type = MaterialType::firstOrCreate(['name' => 'Book']);
        $category = MaterialCategory::query()->where('material_type_id', $type->id)->first()
            ?? MaterialCategory::query()->create(['name' => fake()->unique()->words(2, true), 'material_type_id' => $type->id]);

        return [
            'material_type_id' => $type->id,
            'category_id' => $category->id,
            'title' => fake()->sentence(5),
            'description' => fake()->paragraph(),
            'edition' => fake()->randomElement([null, fake()->randomDigitNotNull().' ed.']),
            'year_published' => fake()->numberBetween(1950, 2026),
            'publication_month' => null,
            'publishing_company' => fake()->boolean(70) ? fake()->company() : null,
            'place_of_publication' => fake()->boolean(70) ? fake()->city() : null,
            'series' => fake()->boolean(20) ? fake()->words(3, true) : null,
            'notes' => fake()->boolean(20) ? fake()->paragraph() : null,
            'summary' => fake()->boolean(40) ? fake()->paragraph(3) : null,
            'subject' => fake()->words(2, true),
            'isbn' => fake()->boolean(40) ? fake()->unique()->isbn13() : null,
            'page_count' => fake()->boolean(60) ? fake()->numberBetween(50, 2000) : null,
            'dimensions' => fake()->boolean(30) ? fake()->randomElement(['8.5 x 11 in', '6 x 9 in']) : null,
            'issue_number' => null,
            'volume_number' => null,
            'source_title' => null,
            'issn' => null,
            'file_path' => null,
        ];
    }
}
