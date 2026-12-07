import { Link } from '@inertiajs/react';
import {
    LibraryBig,
    Book,
    BookUser,
    BookOpen,
    LayoutGrid,
    Search,
    School,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { index as materialsIndex } from '@/routes/materials';
import { index as usersIndex } from '@/routes/users';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Search',
        href: '#',
        icon: Search,
    },
    {
        title: 'Attendance',
        href: '#',
        icon: BookUser,
    },
    {
        title: 'Material',
        href: materialsIndex(),
        icon: LibraryBig,
        items: [
            { title: 'All materials', href: materialsIndex() },
            {
                title: 'Books',
                href: materialsIndex({ query: { type: 'Book' } }),
            },
            {
                title: 'Journals',
                href: materialsIndex({ query: { type: 'Journal' } }),
            },
            {
                title: 'Magazines',
                href: materialsIndex({ query: { type: 'Magazine' } }),
            },
        ],
    },
    {
        title: 'Course Material',
        href: '#',
        icon: Book,
    },
    {
        title: 'User Management',
        href: usersIndex(),
        icon: Users,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Mary Our Help',
        href: 'https://maryourhelp-cebu.edu.ph/',
        icon: School,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
