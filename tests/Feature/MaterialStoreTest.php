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
    return array_merge([
        'material_type_id' => MaterialType::create(['name' => 'Book'])->id,
        'category_id' => MaterialCategory::create(['name' => 'Textbook'])->id,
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
        'source_of_fund' => 'School Fund',
        'isbn' => '978-971-0000-00-0',
        'page_count' => 320,
        'accession_no' => 'ACC-1000',
        'call_no' => 'TX 652',
        'location_id' => Location::create(['name' => 'Filipiniana'])->id,
        'status_id' => MaterialStatus::create(['name' => 'Available'])->id,
    ], $overrides);
}

test('authenticated users can add a material with its copy and authors', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('materials.store'), materialPayload())
        ->assertRedirect(route('materials.index'));

    $material = Material::firstOrFail();

    expect($material->title)->toBe('Professional Cooking')
        ->and($material->year_published)->toBe(2024)
        ->and($material->publishing_company)->toBe('Acme Press')
        ->and($material->copies)->toHaveCount(1)
        ->and($material->copies->first()->accession_no)->toBe('ACC-1000')
        ->and($material->copies->first()->is_borrowable)->toBeTrue()
        ->and($material->source_of_fund)->toBe('School Fund')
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

    $this->assertDatabaseHas('authors', [
        'name' => 'Dela Cruz, Juan',
        'type' => 'Personal',
    ]);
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
        ])
        ->assertSessionHasErrors([
            'material_type_id',
            'category_id',
            'title',
            'authors.0.type',
            'authors.0.name',
            'location_id',
            'status_id',
            'accession_no',
            'call_no',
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

test('material pictures must be images', function () {
    Storage::fake('public');

    $this->actingAs(User::factory()->create())
        ->post(route('materials.store'), materialPayload([
            'picture' => UploadedFile::fake()->create(
                'document.pdf',
                100,
                'application/pdf',
            ),
        ]))
        ->assertSessionHasErrors('picture');

    expect(Material::count())->toBe(0);
});

test('guests cannot add materials', function () {
    $this->post(route('materials.store'), [])
        ->assertRedirect(route('login'));

    expect(Material::count())->toBe(0);
});
