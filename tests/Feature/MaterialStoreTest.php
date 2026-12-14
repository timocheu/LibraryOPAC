<?php

use App\Models\AuthorType;
use App\Models\Location;
use App\Models\Material;
use App\Models\MaterialCategory;
use App\Models\MaterialCopy;
use App\Models\MaterialStatus;
use App\Models\MaterialType;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

function materialPayload(array $overrides = []): array
{
    $type = MaterialType::create(['name' => 'Book']);
    $category = MaterialCategory::create(['name' => 'Textbook', 'material_type_id' => $type->id]);

    return array_merge([
        'material_type_id' => $type->id,
        'category_id' => $category->id,
        'title' => 'Professional Cooking',
        'description' => 'A practical guide to cooking.',
        'authors' => [
            ['type' => 'Personal', 'name' => 'Dela Cruz, Juan'],
            ['type' => 'Corporate', 'name' => 'Acme Press'],
        ],
        'editor' => 'Reyes, Ana',
        'edition' => '3rd edition',
        'year_published' => 2024,
        'publishing_company' => 'Acme Press',
        'place_of_publication' => 'Cebu City',
        'series' => 'Kitchen Series',
        'subject' => 'Cooking',
        'isbn' => '978-971-0000-00-0',
        'page_count' => 320,
        'dimensions' => '8.5 x 11 in',
        'summary' => 'Summary text',
        'notes' => 'Note text',
        'accession_no' => 'ACC-1000',
        'call_no' => 'TX 652',
        'location_id' => Location::create(['name' => 'Filipiniana'])->id,
        'status_id' => MaterialStatus::create(['name' => 'Available'])->id,
        'source_of_fund' => 'School Fund',
    ], $overrides);
}

test('authenticated users can add a material with its copy and authors', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('materials.store'), materialPayload())
        ->assertRedirect(route('materials.index'));

    $material = Material::firstOrFail();

    expect($material->title)->toBe('Professional Cooking')
        ->and($material->dimensions)->toBe('8.5 x 11 in')
        ->and($material->summary)->toBe('Summary text')
        ->and($material->notes)->toBe('Note text')
        ->and($material->copies)->toHaveCount(1)
        ->and($material->copies->first()->accession_no)->toBe('ACC-1000')
        ->and($material->copies->first()->is_borrowable)->toBeTrue()
        ->and($material->copies->first()->source_of_fund)->toBe('School Fund')
        ->and($material->authors)->toHaveCount(3);

    $authorRoleId = AuthorType::where('name', 'Author')->value('id');
    $editorRoleId = AuthorType::where('name', 'Editor')->value('id');

    $personalAuthor = $material->authors->firstWhere('name', 'Dela Cruz, Juan');
    $corporateAuthor = $material->authors->firstWhere('name', 'Acme Press');
    $editor = $material->authors->firstWhere('name', 'Reyes, Ana');

    expect($personalAuthor->type)->toBe('Personal')
        ->and($corporateAuthor->type)->toBe('Corporate')
        ->and($personalAuthor->pivot->author_type_id)->toBe($authorRoleId)
        ->and($corporateAuthor->pivot->author_type_id)->toBe($authorRoleId)
        ->and($editor->pivot->author_type_id)->toBe($editorRoleId);
});

test('adding a material requires valid lookups and copy details', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('materials.store'), [
            'material_type_id' => 999,
            'category_id' => 999,
            'title' => '',
            'authors' => [
                ['type' => 'Robot', 'name' => ''],
            ],
            'location_id' => 999,
            'status_id' => 999,
            'accession_no' => '',
            'call_no' => '',
            'source_of_fund' => '',
        ])
        ->assertSessionHasErrors([
            'material_type_id',
            'category_id',
            'title',
            'location_id',
            'status_id',
            'accession_no',
            'call_no',
            'source_of_fund',
        ]);

    expect(Material::count())->toBe(0);
});

test('accession numbers must be unique across copies', function () {
    $user = User::factory()->create();
    $payload = materialPayload();
    MaterialCopy::factory()->create([
        'accession_no' => $payload['accession_no'],
        'location_id' => $payload['location_id'],
        'status_id' => $payload['status_id'],
    ]);

    $before = Material::count();

    $this->actingAs($user)
        ->post(route('materials.store'), $payload)
        ->assertSessionHasErrors('accession_no');

    expect(Material::count())->toBe($before);
});

test('authors in one material must have distinct names', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('materials.store'), materialPayload([
            'authors' => [
                ['type' => 'Personal', 'name' => 'Dela Cruz, Juan'],
                ['type' => 'Corporate', 'name' => 'Dela Cruz, Juan'],
            ],
        ]))
        ->assertSessionHasErrors('authors.1.name');

    expect(Material::count())->toBe(0);
});

test('periodical reference requires issn and periodical-only fields', function () {
    $user = User::factory()->create();
    $type = MaterialType::create(['name' => 'Periodical Reference']);
    $category = MaterialCategory::create(['name' => 'Magazine', 'material_type_id' => $type->id]);

    $this->actingAs($user)
        ->post(route('materials.store'), [
            'material_type_id' => $type->id,
            'category_id' => $category->id,
            'title' => 'Science Monthly',
            'issn' => '1234-5678',
            'volume_number' => '10',
            'issue_number' => '2',
            'publication_month' => 5,
            'year_published' => 2025,
            'publishing_company' => 'Publisher Inc',
            'notes' => 'Library copy',
            'accession_no' => 'PER-001',
            'call_no' => 'PER 01',
            'location_id' => Location::create(['name' => 'Filipiniana'])->id,
            'status_id' => MaterialStatus::create(['name' => 'Available'])->id,
            'source_of_fund' => 'Donation',
        ])
        ->assertRedirect(route('materials.index'));

    $material = Material::firstOrFail();
    expect($material->issn)->toBe('1234-5678')
        ->and($material->publication_month)->toBe(5)
        ->and($material->copies->first()->source_of_fund)->toBe('Donation');
});

test('research stores abstract and institution without isbn issn', function () {
    $user = User::factory()->create();
    $type = MaterialType::create(['name' => 'Research']);
    $category = MaterialCategory::create(['name' => 'Thesis', 'material_type_id' => $type->id]);

    $this->actingAs($user)
        ->post(route('materials.store'), [
            'material_type_id' => $type->id,
            'category_id' => $category->id,
            'title' => 'AI in Libraries',
            'authors' => [['type' => 'Personal', 'name' => 'Jane Doe']],
            'publishing_company' => 'USJ-R',
            'year_published' => 2026,
            'summary' => 'Abstract here',
            'subject' => 'AI, Libraries',
            'notes' => 'Notes',
            'accession_no' => 'RES-001',
            'call_no' => 'RES 01',
            'location_id' => Location::create(['name' => 'Filipiniana'])->id,
            'status_id' => MaterialStatus::create(['name' => 'Available'])->id,
            'source_of_fund' => 'Grant',
        ])
        ->assertRedirect(route('materials.index'));

    $material = Material::firstOrFail();
    expect($material->summary)->toBe('Abstract here')
        ->and($material->publishing_company)->toBe('USJ-R')
        ->and($material->isbn)->toBeNull()
        ->and($material->issn)->toBeNull();
});

test('a material picture can be uploaded', function () {
    Storage::fake('public');

    $this->actingAs(User::factory()->create())
        ->post(route('materials.store'), materialPayload([
            'picture' => UploadedFile::fake()->image('cover.jpg'),
        ]))
        ->assertRedirect(route('materials.index'));

    $material = Material::firstOrFail();

    expect($material->file_path)->not->toBeNull();
    Storage::disk('public')->assertExists($material->file_path);
});

test('guests cannot add materials', function () {
    $this->post(route('materials.store'), [])
        ->assertRedirect(route('login'));

    expect(Material::count())->toBe(0);
});
