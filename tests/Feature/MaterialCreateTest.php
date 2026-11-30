<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('authenticated users can view the create material page', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('materials.create'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('materials/create'));
});

test('create material form offers repeatable personal and corporate authors', function () {
    $page = file_get_contents(resource_path('js/pages/materials/create.tsx'));
    $authors = file_get_contents(resource_path('js/components/materials/material-author-fields.tsx'));

    expect($page)
        ->toContain("toOptions(['Personal', 'Corporate'])")
        ->toContain('MaterialAuthorFields');

    expect($authors)
        ->toContain('Add another author')
        ->toContain('Remove author')
        ->toContain('authors.length > 1');
});
