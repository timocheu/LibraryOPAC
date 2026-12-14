<?php

namespace Database\Factories;

use App\Models\Location;
use App\Models\Material;
use App\Models\MaterialCopy;
use App\Models\MaterialStatus;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MaterialCopy>
 */
class MaterialCopyFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $status = fake()->randomElement(['Available', 'Borrowed', 'Reserved', 'Library Use', 'Unavailable']);

        return [
            'material_id' => Material::factory(),
            'accession_no' => fake()->unique()->bothify('ACC-#####'),
            'call_no' => fake()->bothify('?? ###.##'),
            'location_id' => fn () => Location::firstOrCreate([
                'name' => fake()->randomElement(['Filipiniana', 'Foreign', 'Salesian']),
            ]),
            'status_id' => fn () => MaterialStatus::firstOrCreate([
                'name' => $status,
            ]),
            'source_of_fund' => fake()->randomElement(['Donation', 'School Fund', 'LGU Grant']),
            'is_borrowable' => $status === 'Available',
        ];
    }
}
