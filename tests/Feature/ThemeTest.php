<?php

use App\Models\User;
use Illuminate\Support\Facades\Route;

test('theme stylesheet declares navy and amber palette', function () {
    $css = file_get_contents(resource_path('css/app.css'));

    expect($css)
        ->toContain('--color-navy: #09254b;')
        ->toContain('--color-brand-amber: #ffab20;')
        ->toContain('--color-brand-amber-dark: #f8a00b;')
        ->toContain('--color-page: #efefef;')
        ->toContain('--color-line-warm: #584c4c;');
});

test('document shell is light only', function () {
    $this->get('/')
        ->assertSuccessful()
        ->assertDontSee('prefers-color-scheme')
        ->assertDontSee('html.dark')
        ->assertDontSee('class="dark"');
});

test('appearance settings route is removed', function () {
    expect(Route::has('appearance.edit'))->toBeFalse();

    $this->actingAs(User::factory()->create())
        ->get('/settings/appearance')
        ->assertNotFound();
});
