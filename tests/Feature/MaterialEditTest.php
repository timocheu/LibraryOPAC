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

/**
 * @return array{material: Material, type: MaterialType, category: MaterialCategory, location: Location, status: MaterialStatus}
 */
function editableMaterial(): array
{
    $type = MaterialType::create(['name' => 'Book']);
    $category = MaterialCategory::create(['name' => 'Textbook']);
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
        'is_borrowable' => true,
    ]);

    $author = Author::factory()->create([
        'name' => 'Dela Cruz, Juan',
        'type' => 'Personal',
    ]);
    $material->authors()->attach($author->id, ['author_type_id' => $authorType->id]);

    $editor = Author::factory()->create([
        'name' => 'Reyes, Ana',
        'type' => 'Personal',
    ]);
    $material->authors()->attach($editor->id, ['author_type_id' => $editorType->id]);

    return compact('material', 'type', 'category', 'location', 'status');
}

/**
 * @param  array<string, mixed>  $overrides
 * @return array<string, mixed>
 */
function updateMaterialPayload(Material $material, array $overrides = []): array
{
    $copy = $material->copies()->orderBy('id')->firstOrFail();

    return array_merge([
        'material_type_id' => $material->material_type_id,
        'category_id' => $material->category_id,
        'title' => 'Updated Cooking Guide',
        'description' => null,
        'authors' => [
            ['type' => 'Personal', 'name' => 'Dela Cruz, Juan'],
        ],
        'editor' => null,
        'edition' => null,
        'year_published' => 2024,
        'publishing_company' => null,
        'place_of_publication' => null,
        'series' => null,
        'subject' => null,
        'source_of_fund' => null,
        'isbn' => null,
        'issn' => null,
        'issue_number' => null,
        'volume_number' => null,
        'summary' => null,
        'page_count' => null,
        'accession_no' => $copy->accession_no,
        'call_no' => 'TX 652',
        'location_id' => $copy->location_id,
        'status_id' => $copy->status_id,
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
        ]))
        ->assertRedirect(route('materials.index'));

    $material->refresh();

    expect($material->title)->toBe('Updated Cooking Guide')
        ->and($material->year_published)->toBe(2024)
        ->and($material->copies)->toHaveCount(1)
        ->and($material->copies->first()->accession_no)->toBe('ACC-1000')
        ->and($material->copies->first()->is_borrowable)->toBeTrue()
        ->and($material->source_of_fund)->toBe('Donation')
        ->and($material->authors->pluck('name')->all())
        ->toContain('Santos, Maria', 'Acme Press', 'Reyes, Ana')
        ->not->toContain('Dela Cruz, Juan');

    $authorRoleId = AuthorType::where('name', 'Author')->value('id');
    $editorRoleId = AuthorType::where('name', 'Editor')->value('id');

    expect($material->authors->firstWhere('name', 'Santos, Maria')->pivot->author_type_id)->toBe($authorRoleId)
        ->and($material->authors->firstWhere('name', 'Acme Press')->pivot->author_type_id)->toBe($authorRoleId)
        ->and($material->authors->firstWhere('name', 'Reyes, Ana')->pivot->author_type_id)->toBe($editorRoleId);
});

test('updating a material keeps its own accession number valid', function () {
    ['material' => $material] = editableMaterial();

    $this->actingAs(User::factory()->create())
        ->put(route('materials.update', $material), updateMaterialPayload($material))
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('materials.index'));
});

test('updating a material rejects another copy accession number', function () {
    ['material' => $material, 'location' => $location, 'status' => $status] = editableMaterial();

    MaterialCopy::factory()->create([
        'accession_no' => 'ACC-2000',
        'location_id' => $location->id,
        'status_id' => $status->id,
    ]);

    $this->actingAs(User::factory()->create())
        ->put(route('materials.update', $material), updateMaterialPayload($material, [
            'accession_no' => 'ACC-2000',
        ]))
        ->assertSessionHasErrors('accession_no');

    expect($material->refresh()->title)->toBe('Professional Cooking');
});

test('updating a material replaces its picture', function () {
    Storage::fake('public');

    ['material' => $material] = editableMaterial();
    $oldPath = UploadedFile::fake()
        ->image('old-cover.jpg')
        ->store('materials', 'public');
    $material->update(['file_path' => $oldPath]);

    $this->actingAs(User::factory()->create())
        ->put(route('materials.update', $material), updateMaterialPayload($material, [
            'picture' => UploadedFile::fake()->image('new-cover.png'),
        ]))
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('materials.index'));

    $material->refresh();

    expect($material->file_path)->not->toBeNull()
        ->and($material->file_path)->not->toBe($oldPath);

    Storage::disk('public')->assertMissing($oldPath);
    Storage::disk('public')->assertExists($material->file_path);
});

test('updating a material rejects non-image pictures', function () {
    Storage::fake('public');

    ['material' => $material] = editableMaterial();

    $this->actingAs(User::factory()->create())
        ->put(route('materials.update', $material), updateMaterialPayload($material, [
            'picture' => UploadedFile::fake()->create(
                'document.pdf',
                100,
                'application/pdf',
            ),
        ]))
        ->assertSessionHasErrors('picture');

    expect($material->refresh()->title)->toBe('Professional Cooking');
});

test('authenticated users can delete a material with its related records', function () {
    Storage::fake('public');

    ['material' => $material] = editableMaterial();
    $picturePath = UploadedFile::fake()
        ->image('cover.jpg')
        ->store('materials', 'public');
    $material->update(['file_path' => $picturePath]);

    $this->actingAs(User::factory()->create())
        ->delete(route('materials.destroy', $material))
        ->assertRedirect(route('materials.index'));

    $this->assertDatabaseMissing('materials', ['id' => $material->id]);
    $this->assertDatabaseMissing('material_copies', ['material_id' => $material->id]);
    $this->assertDatabaseMissing('author_material', ['material_id' => $material->id]);
    Storage::disk('public')->assertMissing($picturePath);
});

test('guests cannot edit update or delete materials', function () {
    ['material' => $material] = editableMaterial();

    $this->get(route('materials.edit', $material))->assertRedirect(route('login'));
    $this->put(route('materials.update', $material), [])->assertRedirect(route('login'));
    $this->delete(route('materials.destroy', $material))->assertRedirect(route('login'));

    $this->assertDatabaseHas('materials', ['id' => $material->id]);
});

test('material index rows expose edit action and edit page exposes delete confirmation', function () {
    $row = file_get_contents(resource_path('js/components/materials/material-table-row.tsx'));
    $dialog = file_get_contents(resource_path('js/components/materials/material-delete-dialog.tsx'));
    $editPage = file_get_contents(resource_path('js/pages/materials/edit.tsx'));
    $createPage = file_get_contents(resource_path('js/pages/materials/create.tsx'));
    $pictureUpload = file_get_contents(resource_path('js/components/materials/material-picture-upload.tsx'));

    expect($row)
        ->toContain('edit.url(material.id)')
        ->not->toContain('MaterialDeleteDialog');

    expect($editPage)
        ->toContain('MaterialDeleteDialog')
        ->toContain('Delete material');

    expect($dialog)
        ->toContain('destroy.url(material.id)')
        ->toContain('Delete material')
        ->toContain('Are you sure');

    expect($editPage)
        ->toContain('updateMaterial.url(material.id)')
        ->toContain('formDataFromMaterial')
        ->toContain('MaterialPictureUpload');

    expect($createPage)
        ->toContain('MaterialPictureUpload')
        ->toContain('forceFormData: true');

    expect($pictureUpload)
        ->toContain('accept="image/jpeg,image/png,image/webp,image/gif"')
        ->toContain('acceptedTypes.includes(file.type)');
});
