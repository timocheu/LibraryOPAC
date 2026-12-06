<?php

use Inertia\Testing\AssertableInertia as Assert;

test('guests can visit the user management page', function () {
    $response = $this->get(route('librarian.user-management'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('librarian/user-management'));
});
