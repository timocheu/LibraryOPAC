<?php

use App\Models\Author;
use App\Models\AuthorType;
use App\Models\Location;
use App\Models\Material;
use App\Models\MaterialCopy;
use App\Models\MaterialStatus;
use App\Models\MaterialType;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('authenticated users can view the material index', function () {
    $user = User::factory()->create();
    $type = MaterialType::create(['name' => 'Book']);
    $status = MaterialStatus::create(['name' => 'Available']);
    $location = Location::create(['name' => 'Main Library']);
    $authorType = AuthorType::create(['name' => 'Author']);
    $author = Author::factory()->create(['name' => 'Villanueva, Ramon']);
    $material = Material::factory()->create([
        'material_type_id' => $type->id,
        'title' => 'Professional Cooking',
        'year_published' => 2023,
    ]);

    $material->authors()->attach($author->id, ['author_type_id' => $authorType->id]);

    MaterialCopy::create([
        'material_id' => $material->id,
        'accession_no' => 'ACC-0001',
        'location_id' => $location->id,
        'status_id' => $status->id,
        'call_no' => 'TX 652',
    ]);

    $this->actingAs($user)
        ->get(route('materials.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('materials/index')
            ->has('materials.data', 1)
            ->where('materials.data.0.title', 'Professional Cooking')
            ->where('materials.data.0.authors.0', 'Villanueva, Ramon')
            ->where('materials.data.0.year_published', 2023)
            ->where('materials.data.0.type', 'Book')
            ->where('materials.data.0.call_no', 'TX 652')
            ->where('materials.data.0.status', 'Available')
            ->where('materials.data.0.copies_count', 1)
            ->has('types', 1)
            ->has('statuses', 1)
            ->where('filters.search', '')
            ->where('filters.type', null)
            ->where('filters.status', null)
        );
});

test('materials can be searched by title, author, or isbn', function () {
    $user = User::factory()->create();
    $authorType = AuthorType::create(['name' => 'Author']);
    $cooking = Material::factory()->create(['title' => 'Professional Cooking']);
    $author = Author::factory()->create(['name' => 'Villanueva, Ramon']);
    $cooking->authors()->attach($author->id, ['author_type_id' => $authorType->id]);
    Material::factory()->create([
        'title' => 'Calculus Made Easy',
        'isbn' => '9781234567897',
    ]);

    $this->actingAs($user)
        ->get(route('materials.index', ['search' => 'Cooking']))
        ->assertInertia(fn (Assert $page) => $page
            ->has('materials.data', 1)
            ->where('materials.data.0.title', 'Professional Cooking')
            ->where('filters.search', 'Cooking')
        );

    $this->actingAs($user)
        ->get(route('materials.index', ['search' => 'Villanueva']))
        ->assertInertia(fn (Assert $page) => $page
            ->has('materials.data', 1)
            ->where('materials.data.0.title', 'Professional Cooking')
        );

    $this->actingAs($user)
        ->get(route('materials.index', ['search' => '9781234567897']))
        ->assertInertia(fn (Assert $page) => $page
            ->has('materials.data', 1)
            ->where('materials.data.0.title', 'Calculus Made Easy')
        );
});

test('materials can be filtered by type and copy status', function () {
    $user = User::factory()->create();
    $book = MaterialType::create(['name' => 'Book']);
    $periodical = MaterialType::create(['name' => 'Periodical Reference']);
    $available = MaterialStatus::create(['name' => 'Available']);
    $borrowed = MaterialStatus::create(['name' => 'Borrowed']);
    $location = Location::create(['name' => 'Main Library']);

    $availableMaterial = Material::factory()->create([
        'material_type_id' => $book->id,
        'title' => 'Available Book',
    ]);
    $borrowedMaterial = Material::factory()->create([
        'material_type_id' => $periodical->id,
        'title' => 'Borrowed Periodical',
    ]);

    MaterialCopy::create([
        'material_id' => $availableMaterial->id,
        'accession_no' => 'ACC-0001',
        'location_id' => $location->id,
        'status_id' => $available->id,
        'call_no' => 'QA 101',
    ]);
    MaterialCopy::create([
        'material_id' => $borrowedMaterial->id,
        'accession_no' => 'ACC-0002',
        'location_id' => $location->id,
        'status_id' => $borrowed->id,
        'call_no' => 'QA 102',
    ]);

    $this->actingAs($user)
        ->get(route('materials.index', ['type' => $book->id]))
        ->assertInertia(fn (Assert $page) => $page
            ->has('materials.data', 1)
            ->where('materials.data.0.title', 'Available Book')
            ->where('filters.type', $book->id)
        );

    $this->actingAs($user)
        ->get(route('materials.index', ['status' => $borrowed->id]))
        ->assertInertia(fn (Assert $page) => $page
            ->has('materials.data', 1)
            ->where('materials.data.0.title', 'Borrowed Periodical')
            ->where('filters.status', $borrowed->id)
        );
});

test('materials can be filtered by type name', function () {
    $book = MaterialType::create(['name' => 'Book']);
    $periodical = MaterialType::create(['name' => 'Periodical Reference']);

    Material::factory()->for($book, 'materialType')->create(['title' => 'Professional Cooking']);
    Material::factory()->for($periodical, 'materialType')->create(['title' => 'Culinary Digest']);

    $this->actingAs(User::factory()->create())
        ->get(route('materials.index', ['type' => 'Book']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('materials.data', 1)
            ->where('materials.data.0.title', 'Professional Cooking')
            ->where('activeType.name', 'Book')
            ->where('activeType.id', $book->id)
        );
});

test('materials index exposes null active type by default', function () {
    MaterialType::create(['name' => 'Book']);

    $this->actingAs(User::factory()->create())
        ->get(route('materials.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('activeType', null)
        );
});

test('the material index paginates results', function () {
    $user = User::factory()->create();

    Material::factory()->count(12)->create();

    $this->actingAs($user)
        ->get(route('materials.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->has('materials.data', 10)
            ->where('materials.current_page', 1)
            ->where('materials.last_page', 2)
            ->where('materials.total', 12)
        );

    $this->actingAs($user)
        ->get(route('materials.index', ['page' => 2]))
        ->assertInertia(fn (Assert $page) => $page
            ->has('materials.data', 2)
            ->where('materials.current_page', 2)
            ->where('materials.total', 12)
        );
});
