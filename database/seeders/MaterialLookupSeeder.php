<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MaterialLookupSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $this->syncMaterialTypes();

        $this->seedLookup('material_categories', [
            'Fiction',
            'Non-Fiction',
            'Reference',
            'Textbook',
            'Periodical',
        ]);

        $this->seedLookup('author_types', [
            'Author',
            'Editor',
            'Translator',
            'Illustrator',
        ]);

        $this->seedLookup('educational_levels', [
            'Elementary',
            'Junior High School',
            'Senior High School',
            'College',
            'Post-Graduate',
        ]);

        DB::table('locations')->upsert(
            collect(['Filipiniana', 'Foreign', 'Salesian'])->map(fn (string $name): array => [
                'name' => $name,
                'created_at' => now(),
                'updated_at' => now(),
            ])->all(),
            ['name'],
            ['updated_at'],
        );

        $this->seedLookup('material_statuses', [
            'Available',
            'Borrowed',
            'Reserved',
            'Damaged',
            'Lost',
            'Reference',
            'Archived',
            'Unavailable',
            'Library Use',
        ]);
    }

    /**
     * Ensure supported material types exist and remap legacy names.
     */
    private function syncMaterialTypes(): void
    {
        $now = now();

        foreach (['Book', 'Periodical Reference', 'Research'] as $name) {
            DB::table('material_types')->updateOrInsert(
                ['name' => $name],
                ['updated_at' => $now, 'created_at' => $now],
            );
        }

        $periodicalId = DB::table('material_types')->where('name', 'Periodical Reference')->value('id');

        if ($periodicalId) {
            $legacyIds = DB::table('material_types')
                ->whereIn('name', ['Journal', 'Magazine'])
                ->pluck('id');

            if ($legacyIds->isNotEmpty()) {
                DB::table('materials')
                    ->whereIn('material_type_id', $legacyIds->all())
                    ->update(['material_type_id' => $periodicalId]);

                DB::table('material_types')->whereIn('id', $legacyIds->all())->delete();
            }
        }
    }

    /**
     * Insert rows into a lookup table, skipping names that already exist.
     *
     * @param  array<int, string>  $names
     */
    private function seedLookup(string $table, array $names): void
    {
        $now = now();

        DB::table($table)->upsert(
            collect($names)->map(fn (string $name): array => [
                'name' => $name,
                'created_at' => $now,
                'updated_at' => $now,
            ])->all(),
            ['name'],
            ['updated_at'],
        );
    }
}
