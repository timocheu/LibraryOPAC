<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected from user management', function () {
    $this->get(route('users.index'))->assertRedirect(route('login'));
});

test('authenticated users can view the members page', function () {
    $user = User::factory()->create(['name' => 'Jane Doe', 'role' => 'student', 'user_id' => 'STU-001']);

    $this->actingAs($user)
        ->get(route('users.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('users/index')
            ->has('users.data', 1)
            ->where('users.data.0.name', 'Jane Doe')
            ->where('users.data.0.user_id', 'STU-001')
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

test('admin can register a member', function () {
    $admin = User::factory()->create(['role' => 'admin']);

    $this->actingAs($admin)
        ->post(route('users.store'), [
            'user_id' => 'STU-100',
            'name' => 'New Member',
            'email' => 'new.member@example.com',
            'role' => 'student',
        ])
        ->assertRedirect(route('users.index'));

    $member = User::query()->where('email', 'new.member@example.com')->firstOrFail();

    expect($member->user_id)->toBe('STU-100')
        ->and($member->name)->toBe('New Member')
        ->and($member->role)->toBe('student')
        ->and($member->status)->toBe('active');
});

test('member registration requires valid data', function () {
    $admin = User::factory()->create(['role' => 'admin']);
    User::factory()->create(['email' => 'taken@example.com', 'user_id' => 'TAKEN-1']);

    $this->actingAs($admin)
        ->post(route('users.store'), [
            'user_id' => 'TAKEN-1',
            'name' => '',
            'email' => 'taken@example.com',
            'role' => 'invalid',
        ])
        ->assertSessionHasErrors(['user_id', 'name', 'email', 'role']);
});

test('admin can update a member', function () {
    $admin = User::factory()->create(['role' => 'admin']);
    $member = User::factory()->create(['role' => 'student', 'user_id' => 'STU-200']);

    $this->actingAs($admin)
        ->patch(route('users.update', $member), [
            'user_id' => 'STU-201',
            'name' => 'Updated Name',
            'email' => 'updated@example.com',
            'role' => 'teacher',
        ])
        ->assertRedirect();

    $member->refresh();

    expect($member->user_id)->toBe('STU-201')
        ->and($member->name)->toBe('Updated Name')
        ->and($member->email)->toBe('updated@example.com')
        ->and($member->role)->toBe('teacher');
});

test('authenticated users can deactivate and reactivate a member', function () {
    $admin = User::factory()->create(['role' => 'admin']);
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
    $admin = User::factory()->create(['role' => 'admin']);
    $member = User::factory()->create(['name' => 'Member One', 'user_id' => 'STU-999']);

    $this->actingAs($admin)
        ->get(route('users.show', $member))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('users/show')
            ->where('member.id', $member->id)
            ->where('member.user_id', 'STU-999')
            ->where('member.name', 'Member One')
            ->has('borrowingHistory', 0)
        );
});

test('librarian can register student but cannot register admin', function () {
    $librarian = User::factory()->create(['role' => 'librarian']);

    $this->actingAs($librarian)
        ->post(route('users.store'), [
            'user_id' => 'STU-300',
            'name' => 'Student User',
            'email' => 'student.user@example.com',
            'role' => 'student',
        ])
        ->assertRedirect(route('users.index'));

    $this->actingAs($librarian)
        ->post(route('users.store'), [
            'user_id' => 'ADM-300',
            'name' => 'Admin User',
            'email' => 'admin.user@example.com',
            'role' => 'admin',
        ])
        ->assertForbidden();
});
