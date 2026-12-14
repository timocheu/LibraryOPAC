<?php

use App\Models\Author;
use App\Models\AuthorType;
use App\Models\EducationalLevel;
use App\Models\Location;
use App\Models\Material;
use App\Models\MaterialCategory;
use App\Models\MaterialCopy;
use App\Models\MaterialStatus;
use App\Models\MaterialType;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

/**
 * @return array{material: Material, copy: MaterialCopy}
 */
function showableMaterial(): array
{
    $type = MaterialType::create(['name' => 'Book']);
    $category = MaterialCategory::create(['name' => 'Textbook']);
    $location = Location::create(['name' => 'Filipiniana']);
    $status = MaterialStatus::create(['name' => 'Available']);
    $authorType = AuthorType::create(['name' => 'Author']);
    $editorType = AuthorType::create(['name' => 'Editor']);
    $program = EducationalLevel::create(['name' => 'College']);

    $material = Material::factory()->create([
        'material_type_id' => $type->id,
        'category_id' => $category->id,
        'title' => 'Professional Cooking',
        'description' => 'A practical guide to professional cooking techniques.',
        'subject' => 'Cooking, Culinary',
        'edition' => '9th edition',
        'year_published' => 2023,
        'publishing_company' => 'Wiley',
        'place_of_publication' => 'Hoboken, NJ',
        'series' => 'Culinary Foundations',
        'source_of_fund' => 'School Fund',
        'isbn' => '978-1-119-40499-6',
        'page_count' => 1104,
    ]);

    $material->educationalLevels()->attach($program->id);

    $copy = MaterialCopy::create([
        'material_id' => $material->id,
        'accession_no' => 'MOH-2026-0001',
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

    return compact('material', 'copy');
}

test('authenticated users can view the material detail page', function () {
    ['material' => $material, 'copy' => $copy] = showableMaterial();

    $this->actingAs(User::factory()->create())
        ->get(route('materials.show', $material))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('materials/show')
            ->where('material.id', $material->id)
            ->where('material.title', 'Professional Cooking')
            ->where('material.description', 'A practical guide to professional cooking techniques.')
            ->where('material.subject', 'Cooking, Culinary')
            ->where('material.type', 'Book')
            ->where('material.category', 'Textbook')
            ->where('material.authors.0.name', 'Dela Cruz, Juan')
            ->where('material.authors.0.type', 'Personal')
            ->where('material.editor', 'Reyes, Ana')
            ->where('material.edition', '9th edition')
            ->where('material.year_published', 2023)
            ->where('material.publishing_company', 'Wiley')
            ->where('material.place_of_publication', 'Hoboken, NJ')
            ->where('material.series', 'Culinary Foundations')
            ->where('material.source_of_fund', 'School Fund')
            ->where('material.isbn', '978-1-119-40499-6')
            ->where('material.page_count', 1104)
            ->where('material.picture_url', null)
            ->where('material.programs.0', 'College')
            ->has('material.copies', 1)
            ->where('material.copies.0.id', $copy->id)
            ->where('material.copies.0.accession_no', 'MOH-2026-0001')
            ->where('material.copies.0.call_no', 'TX 652')
            ->where('material.copies.0.location', 'Filipiniana')
            ->where('material.copies.0.status', 'Available')
            ->where('material.copies.0.is_borrowable', true)
        );
});

test('material detail page exposes every copy in order', function () {
    ['material' => $material] = showableMaterial();

    MaterialCopy::create([
        'material_id' => $material->id,
        'accession_no' => 'MOH-2026-0002',
        'call_no' => 'TX 653',
        'location_id' => Location::where('name', 'Filipiniana')->value('id'),
        'status_id' => MaterialStatus::where('name', 'Library Use')->value('id') ?? MaterialStatus::create(['name' => 'Library Use'])->id,
        'is_borrowable' => false,
    ]);

    $this->actingAs(User::factory()->create())
        ->get(route('materials.show', $material))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('material.copies', 2)
            ->where('material.copies.1.accession_no', 'MOH-2026-0002')
            ->where('material.copies.1.call_no', 'TX 653')
            ->where('material.copies.1.is_borrowable', false)
        );
});

test('guests cannot view material details', function () {
    ['material' => $material] = showableMaterial();

    $this->get(route('materials.show', $material))->assertRedirect(route('login'));
});

test('missing materials return not found', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('materials.show', 999999))
        ->assertNotFound();
});

test('material detail page wires the view action and placeholder tabs', function () {
    $page = file_get_contents(resource_path('js/pages/materials/show.tsx'));
    $header = file_get_contents(resource_path('js/components/materials/material-detail-header.tsx'));
    $tabs = file_get_contents(resource_path('js/components/materials/material-detail-tabs.tsx'));
    $availability = file_get_contents(resource_path('js/components/materials/material-availability-tab.tsx'));
    $row = file_get_contents(resource_path('js/components/materials/material-table-row.tsx'));

    expect($page)
        ->toContain('MaterialDetailHeader')
        ->toContain('MaterialDetailTabs');

    expect($header)
        ->toContain('edit.url(material.id)')
        ->toContain('Reserve')
        ->toContain('Reservations coming soon');

    expect($tabs)
        ->toContain('Overview')
        ->toContain('Catalog Record')
        ->toContain('Availability and History');

    expect($availability)
        ->toContain('Borrowing history')
        ->toContain('Borrower')
        ->toContain('No borrowing records yet');

    expect($row)->toContain('show.url(material.id)');
});
