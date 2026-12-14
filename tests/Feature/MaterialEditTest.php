<?php

use App\Models\Author;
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
use Inertia\Testing\AssertableInertia as Assert;

function editableMaterial(): array
{
    $type = MaterialType::create(['name' => 'Book']);
    $category = MaterialCategory::create(['name' => 'Textbook', 'material_type_id' => $type->id]);
    $location = Location::create(['name' => 'Filipiniana']);
    $status = MaterialStatus::create(['name' => 'Available']);
    $authorType = AuthorType::create(['name' => 'Author']);
    $editorType = AuthorType::create(['name' => 'Editor']);

    $material = Material::factory()->create([
        'material_type_id' => $type->id,
        'category_id' => $category->id,
        'title' => 'Professional Cooking',
        'year_published' => 2023,
    ]);

    MaterialCopy::create([
        'material_id' => $material->id,
        'accession_no' => 'ACC-1000',
        'call_no' => 'TX 652',
        'location_id' => $location->id,
        'status_id' => $status->id,
        'source_of_fund' => 'School Fund',
        'is_borrowable' => true,
    ]);

    $author = Author::factory()->create(['name' => 'Dela Cruz, Juan', 'type' => 'Personal']);
    $material->authors()->attach($author->id, ['author_type_id' => $authorType->id]);
    $editor = Author::factory()->create(['name' => 'Reyes, Ana', 'type' => 'Personal']);
    $material->authors()->attach($editor->id, ['author_type_id' => $editorType->id]);

    return compact('material', 'type', 'category', 'location', 'status');
}

function updateMaterialPayload(Material $material, array $overrides = []): array
{
    $copy = $material->copies()->orderBy('id')->firstOrFail();

    return array_merge([
        'material_type_id' => $material->material_type_id,
        'category_id' => $material->category_id,
        'title' => 'Updated Cooking Guide',
        'description' => null,
        'authors' => [['type' => 'Personal', 'name' => 'Dela Cruz, Juan']],
        'editor' => null,
        'edition' => null,
        'year_published' => 2024,
        'publication_month' => null,
        'publishing_company' => null,
        'place_of_publication' => null,
        'series' => null,
        'subject' => null,
        'isbn' => null,
        'issn' => null,
        'issue_number' => null,
        'volume_number' => null,
        'summary' => null,
        'notes' => null,
        'page_count' => null,
        'dimensions' => null,
        'accession_no' => $copy->accession_no,
        'call_no' => 'TX 652',
        'location_id' => $copy->location_id,
        'status_id' => $copy->status_id,
        'source_of_fund' => 'Donation',
    ], $overrides);
}

test('authenticated users can view the edit material page', function () {
    ['material' => $material, 'type' => $type] = editableMaterial();

    $this->actingAs(User::factory()->create())
        ->get(route('materials.edit', $material))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('materials/edit')
            ->where('material.id', $material->id)
            ->where('material.title', 'Professional Cooking')
            ->where('material.material_type_id', $type->id)
            ->where('material.authors.0.name', 'Dela Cruz, Juan')
            ->where('material.authors.0.type', 'Personal')
            ->where('material.editor', 'Reyes, Ana')
            ->where('material.copy.accession_no', 'ACC-1000')
            ->where('material.copy.call_no', 'TX 652')
            ->where('material.copy.source_of_fund', 'School Fund')
            ->where('material.picture_url', null)
            ->has('types', 1)
            ->has('categories', 1)
            ->has('locations', 1)
            ->has('statuses', 1)
        );
});

test('authenticated users can update a material and its copy', function () {
    ['material' => $material] = editableMaterial();

    $this->actingAs(User::factory()->create())
        ->put(route('materials.update', $material), updateMaterialPayload($material, [
            'authors' => [
                ['type' => 'Personal', 'name' => 'Santos, Maria'],
                ['type' => 'Corporate', 'name' => 'Acme Press'],
            ],
            'editor' => 'Reyes, Ana',
            'source_of_fund' => 'Donation',
            'dimensions' => '6 x 9 in',
        ]))
        ->assertRedirect(route('materials.index'));

    $material->refresh();

    expect($material->title)->toBe('Updated Cooking Guide')
        ->and($material->dimensions)->toBe('6 x 9 in')
        ->and($material->copies)->toHaveCount(1)
        ->and($material->copies->first()->accession_no)->toBe('ACC-1000')
        ->and($material->copies->first()->source_of_fund)->toBe('Donation')
        ->and($material->copies->first()->is_borrowable)->toBeTrue();
});

test('updating a material requires valid data', function () {
    ['material' => $material] = editableMaterial();

    $this->actingAs(User::factory()->create())
        ->put(route('materials.update', $material), [
            'material_type_id' => 999,
            'category_id' => 999,
            'title' => '',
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
});
