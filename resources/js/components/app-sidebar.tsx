import { Link } from '@inertiajs/react';
import {
    ArrowLeftRight,
    BarChart2,
    Bookmark,
    CalendarCheck,
    FileText,
    Home,
    Search,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { LibrarianUserProfile } from '@/components/librarian/librarian-user-profile';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { librarian } from '@/routes';
import { attendance, userManagement } from '@/routes/librarian';
import type { NavItem } from '@/types';

const primaryNavItems: NavItem[] = [
    {
        title: 'Home',
        href: librarian(),
        icon: Home,
    },
    {
        title: 'Material Tab',
        href: '#',
        icon: FileText,
    },
    {
        title: 'Attendance Tab',
        href: attendance(),
        icon: CalendarCheck,
    },
    {
        title: 'User Management',
        href: userManagement(),
        icon: Users,
    },
    {
        title: 'Search Tab',
        href: '#',
        icon: Search,
    },
    {
        title: 'Transaction Tab',
        href: '#',
        icon: ArrowLeftRight,
    },
    {
        title: 'Reservation Tab',
        href: '#',
        icon: Bookmark,
    },
];

const secondaryNavItems: NavItem[] = [
    {
        title: 'Library Usage Monitoring',
        href: '#',
        icon: BarChart2,
    },
];

const navButtonClassName =
    'h-[38px]! w-full cursor-pointer gap-3 rounded-md px-3 py-2.5 text-left text-[13px] transition-colors [&>svg]:size-[18px]! group-data-[collapsible=icon]:size-8!';

const activeNavButtonClassName =
    'bg-[#FBB02D]! font-bold text-white! shadow-xs hover:bg-[#FBB02D]! hover:text-white!';

const inactiveNavButtonClassName =
    'font-normal text-white! hover:bg-white/10! hover:text-white!';

export function AppSidebar() {
    const { isCurrentUrl } = useCurrentUrl();

    const renderNavItems = (items: NavItem[]) =>
        items.map((item) => {
            const Icon = item.icon;
            const isActive = isCurrentUrl(item.href);

            return (
                <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={{ children: item.title }}
                        className={`${navButtonClassName} ${
                            isActive
                                ? activeNavButtonClassName
                                : inactiveNavButtonClassName
                        }`}
                    >
                        <Link href={item.href} prefetch>
                            {Icon && <Icon />}
                            <span className="truncate">{item.title}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            );
        });

    return (
        <Sidebar
            collapsible="icon"
            variant="sidebar"
            className="border-r-[3px] border-[#2E6BB2] bg-[#09254B] text-white"
        >
            <SidebarHeader className="px-4 pt-4 pb-5 group-data-[collapsible=icon]:px-0! group-data-[collapsible=icon]:pt-2! group-data-[collapsible=icon]:pb-2!">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={librarian()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="px-3">
                <SidebarGroup className="p-0">
                    <SidebarMenu className="space-y-1">
                        {renderNavItems(primaryNavItems)}
                    </SidebarMenu>
                </SidebarGroup>

                <SidebarGroup className="p-0 pt-5">
                    <SidebarMenu>
                        {renderNavItems(secondaryNavItems)}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="mt-auto border-t border-white/10 px-3 py-3">
                <LibrarianUserProfile />
            </SidebarFooter>
        </Sidebar>
    );
}
