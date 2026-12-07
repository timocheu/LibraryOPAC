<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected from user management', function () {
    $this->get(route('users.index'))->assertRedirect(route('login'));
});

test('authenticated users can view the members page', function () {
    $user = User::factory()->create(['name' => 'Jane Doe', 'role' => 'student']);

    $this->actingAs($user)
        ->get(route('users.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('users/index')
            ->has('users.data', 1)
            ->where('users.data.0.name', 'Jane Doe')
            ->where('users.data.0.role', 'student')
            ->where('users.data.0.status', 'active')
            ->where('filters.search', '')
        );
});

test('members can be searched', function () {
    $user = User::factory()->create();
    User::factory()->create(['name' => 'Alpha Student', 'email' => 'alpha@example.com']);
    User::factory()->create(['name' => 'Beta Teacher', 'email' => 'beta@example.com', 'role' => 'teacher']);

    $this->actingAs($user)
        ->get(route('users.index', ['search' => 'Alpha']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('users.data', 1)
            ->where('users.data.0.name', 'Alpha Student')
            ->where('filters.search', 'Alpha')
        );
});

test('authenticated users can register a member', function () {
    $admin = User::factory()->create();

    $this->actingAs($admin)
        ->post(route('users.store'), [
            'name' => 'New Member',
            'email' => 'new.member@example.com',
            'role' => 'student',
        ])
        ->assertRedirect(route('users.index'));

    $member = User::query()->where('email', 'new.member@example.com')->firstOrFail();

    expect($member->name)->toBe('New Member')
        ->and($member->role)->toBe('student')
        ->and($member->status)->toBe('active')
        ->and($member->password)->not->toBe('Password123!');
});

test('member registration requires valid data', function () {
    $admin = User::factory()->create();
    User::factory()->create(['email' => 'taken@example.com']);

    $this->actingAs($admin)
        ->post(route('users.store'), [
            'name' => '',
            'email' => 'taken@example.com',
            'role' => 'invalid',
        ])
        ->assertSessionHasErrors(['name', 'email', 'role']);
});

test('authenticated users can update a member', function () {
    $admin = User::factory()->create();
    $member = User::factory()->create(['role' => 'student']);

    $this->actingAs($admin)
        ->patch(route('users.update', $member), [
            'name' => 'Updated Name',
            'email' => 'updated@example.com',
            'role' => 'teacher',
        ])
        ->assertRedirect();

    $member->refresh();

    expect($member->name)->toBe('Updated Name')
        ->and($member->email)->toBe('updated@example.com')
        ->and($member->role)->toBe('teacher');
});

test('authenticated users can deactivate and reactivate a member', function () {
    $admin = User::factory()->create();
    $member = User::factory()->create(['status' => 'active']);

    $this->actingAs($admin)
        ->patch(route('users.status', $member))
        ->assertRedirect();

    expect($member->refresh()->status)->toBe('inactive');

    $this->actingAs($admin)
        ->patch(route('users.status', $member))
        ->assertRedirect();

    expect($member->refresh()->status)->toBe('active');
});

test('authenticated users can view member details', function () {
    $admin = User::factory()->create();
    $member = User::factory()->create(['name' => 'Member One']);

    $this->actingAs($admin)
        ->get(route('users.show', $member))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('users/show')
            ->where('member.id', $member->id)
            ->where('member.name', 'Member One')
            ->has('borrowingHistory', 0)
        );
});
