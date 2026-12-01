import { router } from '@inertiajs/react';
import {
    ArrowLeftRight,
    BarChart2,
    Bookmark,
    CalendarCheck,
    FileText,
    Home,
    Search,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { LibrarianUserProfile } from '@/components/librarian/librarian-user-profile';
import { LibraryCrestLogo } from '@/components/librarian/library-crest-logo';
import { librarian } from '@/routes';
import { attendance } from '@/routes/librarian';

export type LibrarianNavId =
    | 'Home'
    | 'Material Tab'
    | 'Attendance Tab'
    | 'Search Tab'
    | 'Transaction Tab'
    | 'Reservation Tab'
    | 'Library Usage Monitoring';

type LibrarianNavItem = {
    id: LibrarianNavId;
    label: string;
    icon: LucideIcon;
};

const primaryNavItems: LibrarianNavItem[] = [
    { id: 'Home', label: 'Home', icon: Home },
    { id: 'Material Tab', label: 'Material Tab', icon: FileText },
    { id: 'Attendance Tab', label: 'Attendance Tab', icon: CalendarCheck },
    { id: 'Search Tab', label: 'Search Tab', icon: Search },
    { id: 'Transaction Tab', label: 'Transaction Tab', icon: ArrowLeftRight },
    { id: 'Reservation Tab', label: 'Reservation Tab', icon: Bookmark },
];

type LibrarianSidebarProps = {
    activeNav: LibrarianNavId;
    onNavigate: (id: LibrarianNavId) => void;
    open: boolean;
};

export function LibrarianSidebar({
    activeNav,
    onNavigate,
    open,
}: LibrarianSidebarProps) {
    const handleNavigate = (id: LibrarianNavId) => {
        if (id === activeNav) {
            return;
        }

        onNavigate(id);

        if (id === 'Home') {
            router.visit(librarian().url);

            return;
        }

        if (id === 'Attendance Tab') {
            router.visit(attendance().url);
        }
    };

    return (
        <aside
            aria-hidden={!open}
            inert={!open}
            className={`flex shrink-0 flex-col overflow-hidden bg-[#092550] transition-all duration-300 ease-in-out select-none motion-reduce:transition-none ${
                open
                    ? 'w-[200px] translate-x-0 border-r-[3px] border-[#2E6BB2] opacity-100 sm:w-[225px]'
                    : 'pointer-events-none w-0 -translate-x-4 border-r-0 border-transparent opacity-0 sm:w-0'
            }`}
        >
            {/* Top Circular School/Library Crest */}
            <div className="flex items-center px-4 pt-4 pb-5">
                <LibraryCrestLogo />
            </div>

            {/* Navigation Links Stack */}
            <nav className="flex flex-1 flex-col px-3">
                <div className="space-y-1">
                    {primaryNavItems.map((item) => {
                        const IconComponent = item.icon;
                        const isActive = activeNav === item.id;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleNavigate(item.id)}
                                className={`flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-left text-[13px] transition-colors ${
                                    isActive
                                        ? 'bg-[#FBB02D] font-bold text-[#092550] shadow-xs'
                                        : 'font-normal text-[#DCE4F0] hover:bg-white/10'
                                }`}
                            >
                                <IconComponent
                                    className={`h-[18px] w-[18px] shrink-0 ${
                                        isActive
                                            ? 'stroke-[2.2] text-[#092550]'
                                            : 'stroke-[1.75] text-[#DCE4F0]'
                                    }`}
                                />
                                <span className="truncate">{item.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Separated Lower Monitoring Link */}
                <div className="mt-5 pt-2">
                    <button
                        type="button"
                        onClick={() =>
                            handleNavigate('Library Usage Monitoring')
                        }
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-left text-[13px] transition-colors ${
                            activeNav === 'Library Usage Monitoring'
                                ? 'bg-[#FBB02D] font-bold text-[#092550] shadow-xs'
                                : 'font-normal text-[#DCE4F0] hover:bg-white/10'
                        }`}
                    >
                        <BarChart2
                            className={`h-[18px] w-[18px] shrink-0 ${
                                activeNav === 'Library Usage Monitoring'
                                    ? 'stroke-[2.2] text-[#092550]'
                                    : 'stroke-[1.75] text-[#DCE4F0]'
                            }`}
                        />
                        <span className="truncate">
                            Library Usage Monitoring
                        </span>
                    </button>
                </div>
            </nav>

            <div className="mt-auto border-t border-white/10 px-3 py-3">
                <LibrarianUserProfile />
            </div>
        </aside>
    );
}
