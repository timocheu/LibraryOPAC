<?php

use Inertia\Testing\AssertableInertia as Assert;

test('guests can visit the attendance page', function () {
    $response = $this->get(route('librarian.attendance'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('librarian/attendance'));
});
