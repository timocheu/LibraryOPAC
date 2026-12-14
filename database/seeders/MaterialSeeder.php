<?php

namespace Database\Seeders;

use App\Models\Author;
use App\Models\AuthorType;
use App\Models\Location;
use App\Models\Material;
use App\Models\MaterialCategory;
use App\Models\MaterialCopy;
use App\Models\MaterialStatus;
use App\Models\MaterialType;
use Illuminate\Database\Seeder;

class MaterialSeeder extends Seeder
{
    /**
     * Seed demo catalog materials with authors, editors, and copies.
     */
    public function run(): void
    {
        $this->call(MaterialLookupSeeder::class);

        $authorRoleId = AuthorType::where('name', 'Author')->value('id');
        $editorRoleId = AuthorType::where('name', 'Editor')->value('id');

        foreach ($this->materials() as $data) {
            $material = Material::query()->firstOrCreate(
                ['title' => $data['title']],
                [
                    'material_type_id' => MaterialType::query()->where('name', $data['type'])->value('id'),
                    'category_id' => MaterialCategory::query()->where('name', $data['category'])->value('id'),
                    'description' => $data['description'] ?? null,
                    'edition' => $data['edition'] ?? null,
                    'year_published' => $data['year_published'],
                    'publishing_company' => $data['publishing_company'] ?? null,
                    'place_of_publication' => $data['place_of_publication'] ?? null,
                    'series' => $data['series'] ?? null,
                    'subject' => $data['subject'] ?? null,
                    'source_of_fund' => $data['source_of_fund'] ?? null,
                    'isbn' => $data['isbn'] ?? null,
                    'issn' => $data['issn'] ?? null,
                    'issue_number' => $data['issue_number'] ?? null,
                    'volume_number' => $data['volume_number'] ?? null,
                    'summary' => $data['summary'] ?? null,
                    'page_count' => $data['page_count'] ?? null,
                ],
            );

            foreach ($data['authors'] as $authorData) {
                $author = Author::query()->firstOrCreate([
                    'name' => $authorData['name'],
                    'type' => $authorData['type'],
                ]);

                $material->authors()->syncWithoutDetaching([
                    $author->id => ['author_type_id' => $authorRoleId],
                ]);
            }

            if (filled($data['editor'] ?? null)) {
                $editor = Author::query()->firstOrCreate([
                    'name' => $data['editor'],
                    'type' => 'Personal',
                ]);

                $material->authors()->syncWithoutDetaching([
                    $editor->id => ['author_type_id' => $editorRoleId],
                ]);
            }

            foreach ($data['copies'] as $copy) {
                MaterialCopy::query()->firstOrCreate(
                    ['accession_no' => $copy['accession_no']],
                    [
                        'material_id' => $material->id,
                        'call_no' => $data['call_no'],
                        'location_id' => Location::query()->where('name', $copy['location'])->value('id'),
                        'status_id' => MaterialStatus::query()->where('name', $copy['status'])->value('id'),
                        'is_borrowable' => strtolower((string) $copy['status']) === 'available',
                    ],
                );
            }
        }
    }

    /**
     * Demo materials and their copies.
     *
     * @return array<int, array<string, mixed>>
     */
    private function materials(): array
    {
        return [
            [
                'title' => 'Professional Cooking',
                'type' => 'Book',
                'category' => 'Textbook',
                'description' => 'A practical guide to professional cooking techniques.',
                'edition' => '9th edition',
                'year_published' => 2023,
                'publishing_company' => 'Wiley',
                'place_of_publication' => 'Hoboken, NJ',
                'subject' => 'Cooking',
                'source_of_fund' => 'School Fund',
                'isbn' => '978-1-119-40499-6',
                'page_count' => 1104,
                'call_no' => 'TX 652',
                'authors' => [
                    ['name' => 'Dela Cruz, Juan', 'type' => 'Personal'],
                ],
                'editor' => 'Reyes, Ana',
                'copies' => [
                    ['accession_no' => 'MOH-2026-0001', 'location' => 'Filipiniana', 'status' => 'Available'],
                    ['accession_no' => 'MOH-2026-0002', 'location' => 'Foreign', 'status' => 'Reserved'],
                ],
            ],
            [
                'title' => 'Journal of Philippine Librarianship',
                'type' => 'Periodical Reference',
                'category' => 'Periodical',
                'description' => 'A peer-reviewed journal on Philippine librarianship.',
                'year_published' => 2025,
                'publishing_company' => 'UP School of Library and Information Studies',
                'place_of_publication' => 'Quezon City',
                'subject' => 'Library science',
                'source_of_fund' => 'Donation',
                'issn' => '1234-5678',
                'issue_number' => '2',
                'volume_number' => '15',
                'call_no' => 'Z 665',
                'authors' => [
                    ['name' => 'UP School of Library and Information Studies', 'type' => 'Corporate'],
                ],
                'copies' => [
                    ['accession_no' => 'MOH-2026-0006', 'location' => 'Salesian', 'status' => 'Library Use'],
                ],
            ],
            [
                'title' => 'AI Fundamentals Research',
                'type' => 'Research',
                'category' => 'Reference',
                'summary' => 'An introductory research abstract on artificial intelligence in education.',
                'year_published' => 2026,
                'source_of_fund' => 'LGU Grant',
                'call_no' => 'Q 335',
                'authors' => [
                    ['name' => 'Open Learning Press', 'type' => 'Corporate'],
                ],
                'copies' => [
                    ['accession_no' => 'MOH-2026-0008', 'location' => 'Filipiniana', 'status' => 'Available'],
                ],
            ],
        ];
    }
}
