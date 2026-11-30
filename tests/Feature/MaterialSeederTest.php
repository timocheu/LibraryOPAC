<?php

use App\Models\Author;
use App\Models\Material;
use App\Models\MaterialCopy;
use Database\Seeders\MaterialSeeder;

test('material seeder creates catalog data with authors and copies', function () {
    $this->seed(MaterialSeeder::class);

    expect(Material::count())->toBe(6)
        ->and(MaterialCopy::count())->toBe(8)
        ->and(Author::count())->toBe(10);

    $material = Material::where('title', 'Professional Cooking')->firstOrFail();

    expect($material->copies)->toHaveCount(2)
        ->and($material->authors)->toHaveCount(2)
        ->and($material->authors->firstWhere('name', 'Dela Cruz, Juan')->type)->toBe('Personal');

    $corporate = Material::where('title', 'AI Fundamentals')->firstOrFail();

    expect($corporate->authors->first()->name)->toBe('Open Learning Press')
        ->and($corporate->authors->first()->type)->toBe('Corporate');
});

test('material seeder is idempotent', function () {
    $this->seed(MaterialSeeder::class);

    $counts = [
        'materials' => Material::count(),
        'copies' => MaterialCopy::count(),
        'authors' => Author::count(),
    ];

    $this->seed(MaterialSeeder::class);

    expect(Material::count())->toBe($counts['materials'])
        ->and(MaterialCopy::count())->toBe($counts['copies'])
        ->and(Author::count())->toBe($counts['authors']);
});
