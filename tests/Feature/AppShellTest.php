<?php

test('librarian pages use the persistent app layout', function () {
    $app = file_get_contents(resource_path('js/app.tsx'));

    expect($app)->not->toContain("case name === 'librarian/index'");

    foreach ([
        'js/pages/librarian/index.tsx',
        'js/pages/librarian/attendance.tsx',
        'js/pages/librarian/user-management.tsx',
    ] as $page) {
        $contents = file_get_contents(resource_path($page));

        expect($contents)
            ->not->toContain('LibrarianSidebar')
            ->not->toContain('LibrarianHeader');
    }
});

test('app sidebar uses the librarian design', function () {
    $sidebar = file_get_contents(resource_path('js/components/app-sidebar.tsx'));

    foreach ([
        'Home',
        'Material Tab',
        'Attendance Tab',
        'User Management',
        'Search Tab',
        'Transaction Tab',
        'Reservation Tab',
        'Library Usage Monitoring',
    ] as $label) {
        expect($sidebar)->toContain($label);
    }

    expect($sidebar)
        ->toContain('librarian()')
        ->toContain('attendance()')
        ->toContain('userManagement()');
});

test('default sidebar header uses the library header design', function () {
    $header = file_get_contents(
        resource_path('js/components/app-sidebar-header.tsx'),
    );
    $logo = file_get_contents(resource_path('js/components/app-logo.tsx'));

    expect($header)
        ->toContain('Mary Our Help Library')
        ->toContain('Search the library...')
        ->toContain('Mail')
        ->not->toContain('Library Admin')
        ->not->toContain('Dec 17, 2024')
        ->toContain('breadcrumbs.at(-1)?.title');

    expect($logo)->toContain('/images/maryourhelplogo.png');
});

test('sidebar uses white text and keeps logo when collapsed', function () {
    $sidebar = file_get_contents(resource_path('js/components/app-sidebar.tsx'));
    $logo = file_get_contents(resource_path('js/components/app-logo.tsx'));
    $css = file_get_contents(resource_path('css/app.css'));

    expect($sidebar)
        ->toContain('bg-[#09254B]')
        ->toContain('text-white!')
        ->toContain('group-data-[collapsible=icon]:px-0!');

    expect($logo)
        ->toContain('text-white')
        ->toContain('group-data-[collapsible=icon]:size-8!');

    expect($css)
        ->toContain('--sidebar: #09254b')
        ->toContain('--sidebar-foreground: #fff')
        ->toContain('--color-sidebar: #09254b')
        ->toContain('--color-sidebar-foreground: #fff');
});
