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
            $material = Material::firstOrCreate(
                ['title' => $data['title']],
                [
                    'material_type_id' => MaterialType::where('name', $data['type'])->value('id'),
                    'category_id' => MaterialCategory::where('name', $data['category'])->value('id'),
                    'description' => $data['description'],
                    'edition' => $data['edition'] ?? null,
                    'year_published' => $data['year_published'],
                    'publishing_company' => $data['publishing_company'],
                    'place_of_publication' => $data['place_of_publication'],
                    'series' => $data['series'] ?? null,
                    'subject' => $data['subject'],
                    'isbn' => $data['isbn'] ?? null,
                    'page_count' => $data['page_count'] ?? null,
                ],
            );

            foreach ($data['authors'] as $authorData) {
                $author = Author::firstOrCreate([
                    'name' => $authorData['name'],
                    'type' => $authorData['type'],
                ]);

                $material->authors()->syncWithoutDetaching([
                    $author->id => ['author_type_id' => $authorRoleId],
                ]);
            }

            if (filled($data['editor'] ?? null)) {
                $editor = Author::firstOrCreate([
                    'name' => $data['editor'],
                    'type' => 'Personal',
                ]);

                $material->authors()->syncWithoutDetaching([
                    $editor->id => ['author_type_id' => $editorRoleId],
                ]);
            }

            foreach ($data['copies'] as $copy) {
                MaterialCopy::firstOrCreate(
                    ['accession_no' => $copy['accession_no']],
                    [
                        'material_id' => $material->id,
                        'call_no' => $data['call_no'],
                        'location_id' => Location::where('name', $copy['location'])->value('id'),
                        'shelf_no' => $copy['shelf_no'],
                        'status_id' => MaterialStatus::where('name', $copy['status'])->value('id'),
                        'is_borrowable' => $copy['is_borrowable'],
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
                'isbn' => '978-1-119-40499-6',
                'page_count' => 1104,
                'call_no' => 'TX 652',
                'authors' => [
                    ['name' => 'Dela Cruz, Juan', 'type' => 'Personal'],
                ],
                'editor' => 'Reyes, Ana',
                'copies' => [
                    [
                        'accession_no' => 'MOH-2026-0001',
                        'location' => 'Main Library',
                        'shelf_no' => 'C-04',
                        'status' => 'Available',
                        'is_borrowable' => true,
                    ],
                    [
                        'accession_no' => 'MOH-2026-0002',
                        'location' => 'Reserve Section',
                        'shelf_no' => 'R-02',
                        'status' => 'Reserved',
                        'is_borrowable' => true,
                    ],
                ],
            ],
            [
                'title' => 'Introduction to Algorithms',
                'type' => 'Book',
                'category' => 'Textbook',
                'description' => 'A comprehensive introduction to modern algorithms.',
                'edition' => '4th edition',
                'year_published' => 2022,
                'publishing_company' => 'MIT Press',
                'place_of_publication' => 'Cambridge, MA',
                'subject' => 'Computer algorithms',
                'isbn' => '978-0-262-04630-5',
                'page_count' => 1312,
                'call_no' => 'QA 76.6',
                'authors' => [
                    ['name' => 'Cormen, Thomas H.', 'type' => 'Personal'],
                    ['name' => 'Leiserson, Charles E.', 'type' => 'Personal'],
                    ['name' => 'Rivest, Ronald L.', 'type' => 'Personal'],
                    ['name' => 'Stein, Clifford', 'type' => 'Personal'],
                ],
                'copies' => [
                    [
                        'accession_no' => 'MOH-2026-0003',
                        'location' => 'Main Library',
                        'shelf_no' => 'QA-12',
                        'status' => 'Available',
                        'is_borrowable' => true,
                    ],
                ],
            ],
            [
                'title' => 'Philippine History and Government',
                'type' => 'Book',
                'category' => 'Non-Fiction',
                'description' => 'Philippine history, government, and civics.',
                'edition' => '6th edition',
                'year_published' => 2021,
                'publishing_company' => 'Rex Book Store',
                'place_of_publication' => 'Manila',
                'subject' => 'Philippine history',
                'isbn' => '978-971-23-8267-4',
                'page_count' => 428,
                'call_no' => 'DS 668',
                'authors' => [
                    ['name' => 'Zaide, Sonia M.', 'type' => 'Personal'],
                ],
                'copies' => [
                    [
                        'accession_no' => 'MOH-2026-0004',
                        'location' => 'Main Library',
                        'shelf_no' => 'DS-03',
                        'status' => 'Available',
                        'is_borrowable' => true,
                    ],
                    [
                        'accession_no' => 'MOH-2026-0005',
                        'location' => 'Archives',
                        'shelf_no' => 'AR-01',
                        'status' => 'Available',
                        'is_borrowable' => false,
                    ],
                ],
            ],
            [
                'title' => 'Journal of Philippine Librarianship',
                'type' => 'Journal',
                'category' => 'Periodical',
                'description' => 'A peer-reviewed journal on Philippine librarianship.',
                'year_published' => 2025,
                'publishing_company' => 'UP School of Library and Information Studies',
                'place_of_publication' => 'Quezon City',
                'series' => 'Philippine Librarianship',
                'subject' => 'Library science',
                'call_no' => 'Z 665',
                'authors' => [
                    ['name' => 'UP School of Library and Information Studies', 'type' => 'Corporate'],
                ],
                'copies' => [
                    [
                        'accession_no' => 'MOH-2026-0006',
                        'location' => 'Periodicals Section',
                        'shelf_no' => 'P-07',
                        'status' => 'Available',
                        'is_borrowable' => false,
                    ],
                ],
            ],
            [
                'title' => 'Clean Code',
                'type' => 'Book',
                'category' => 'Non-Fiction',
                'description' => 'A handbook of agile software craftsmanship.',
                'year_published' => 2008,
                'publishing_company' => 'Prentice Hall',
                'place_of_publication' => 'Upper Saddle River, NJ',
                'subject' => 'Software engineering',
                'isbn' => '978-0-13-235088-4',
                'page_count' => 464,
                'call_no' => 'QA 76.76',
                'authors' => [
                    ['name' => 'Martin, Robert C.', 'type' => 'Personal'],
                ],
                'copies' => [
                    [
                        'accession_no' => 'MOH-2026-0007',
                        'location' => 'Main Library',
                        'shelf_no' => 'QA-21',
                        'status' => 'Borrowed',
                        'is_borrowable' => true,
                    ],
                ],
            ],
            [
                'title' => 'AI Fundamentals',
                'type' => 'E-Resource',
                'category' => 'Reference',
                'description' => 'An introductory reference on artificial intelligence.',
                'edition' => '2026 edition',
                'year_published' => 2026,
                'publishing_company' => 'Open Learning Press',
                'place_of_publication' => 'Cebu City',
                'subject' => 'Artificial intelligence',
                'isbn' => '978-971-0000-01-7',
                'page_count' => 256,
                'call_no' => 'Q 335',
                'authors' => [
                    ['name' => 'Open Learning Press', 'type' => 'Corporate'],
                ],
                'copies' => [
                    [
                        'accession_no' => 'MOH-2026-0008',
                        'location' => 'Main Library',
                        'shelf_no' => 'QA-30',
                        'status' => 'Available',
                        'is_borrowable' => true,
                    ],
                ],
            ],
        ];
    }
}
