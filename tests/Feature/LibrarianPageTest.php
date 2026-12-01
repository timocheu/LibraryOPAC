<?php

use Inertia\Testing\AssertableInertia as Assert;

test('guests can visit the librarian dashboard', function () {
    $response = $this->get(route('librarian'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page->component('librarian/index'));
});
