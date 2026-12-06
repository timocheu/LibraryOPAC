import { Mail, Search } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    const title = breadcrumbs.at(-1)?.title ?? 'Home';

    return (
        <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-4">
                <SidebarTrigger className="-ml-1 text-[#092550] hover:bg-[#092550]/5" />

                <div className="flex flex-col">
                    <span className="text-[11px] leading-tight font-semibold text-[#1D3B6B]">
                        Mary Our Help Library
                    </span>
                    <span className="text-[17px] leading-tight font-bold text-[#092550]">
                        {title}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-8">
                <div className="flex w-[220px] items-center gap-2 rounded-md bg-[#F1F3F6] px-4 py-2 sm:w-[300px]">
                    <Search className="h-4 w-4 shrink-0 text-gray-500" />
                    <input
                        type="text"
                        aria-label="Search the library"
                        placeholder="Search the library..."
                        className="w-full cursor-text border-none bg-transparent text-[12px] text-[#0B2244] placeholder-gray-500 outline-none"
                    />
                </div>

                <div className="flex items-center">
                    <button
                        type="button"
                        aria-label="Notifications"
                        className="flex cursor-pointer items-center justify-center text-[#092550] transition-opacity hover:opacity-80"
                    >
                        <Mail className="h-5 w-5 stroke-[2.2]" />
                    </button>
                </div>
            </div>
        </header>
    );
}
