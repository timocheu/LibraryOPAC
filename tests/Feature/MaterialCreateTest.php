<?php

use App\Models\Location;
use App\Models\MaterialCategory;
use App\Models\MaterialStatus;
use App\Models\MaterialType;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('authenticated users can view the create material page', function () {
    $type = MaterialType::create(['name' => 'Book']);
    $category = MaterialCategory::create(['name' => 'Textbook']);
    $location = Location::create(['name' => 'Main Library']);
    $status = MaterialStatus::create(['name' => 'Available']);

    $this->actingAs(User::factory()->create())
        ->get(route('materials.create'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('materials/create')
            ->has('types', 1)
            ->where('types.0.id', $type->id)
            ->where('types.0.name', 'Book')
            ->has('categories', 1)
            ->where('categories.0.id', $category->id)
            ->has('locations', 1)
            ->where('locations.0.id', $location->id)
            ->has('statuses', 1)
            ->where('statuses.0.id', $status->id)
            ->where('selectedType', null)
        );
});

test('create material page accepts a selected type', function () {
    $type = MaterialType::create(['name' => 'Book']);
    MaterialCategory::create(['name' => 'Textbook']);
    Location::create(['name' => 'Main Library']);
    MaterialStatus::create(['name' => 'Available']);

    $this->actingAs(User::factory()->create())
        ->get(route('materials.create', ['type' => 'Book']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('materials/create')
            ->where('selectedType.name', 'Book')
            ->where('selectedType.id', $type->id)
        );
});

test('create material form offers repeatable authors with personal/corporate type', function () {
    $page = file_get_contents(resource_path('js/pages/materials/create.tsx'));
    $authors = file_get_contents(resource_path('js/components/materials/material-author-fields.tsx'));

    expect($page)
        ->toContain('MaterialAuthorFields');

    expect($authors)
        ->toContain('Add another author')
        ->toContain('Remove author')
        ->toContain('Author type')
        ->toContain('Personal')
        ->toContain('Corporate');
});
