import { PanelLeft, Search, UserCheck } from 'lucide-react';

type LibrarianHeaderProps = {
    title?: string;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    sidebarOpen: boolean;
    onToggleSidebar: () => void;
};

export function LibrarianHeader({
    title = 'Home',
    searchQuery,
    onSearchChange,
    sidebarOpen,
    onToggleSidebar,
}: LibrarianHeaderProps) {
    return (
        <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
            {/* Left Side: Sidebar Toggle + Stacked Title */}
            <div className="flex items-center gap-4">
                <button
                    type="button"
                    aria-label="Toggle Sidebar"
                    aria-expanded={sidebarOpen}
                    onClick={onToggleSidebar}
                    className="flex cursor-pointer items-center justify-center rounded-md p-2 text-[#092550] transition-colors hover:bg-[#092550]/5 hover:opacity-80"
                >
                    <PanelLeft
                        className={`h-5 w-5 fill-[#092550]/10 stroke-[2.2] transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
                            sidebarOpen ? '' : '-rotate-180'
                        }`}
                    />
                </button>
                <div className="flex flex-col">
                    <span className="text-[11px] leading-tight font-semibold text-[#1D3B6B]">
                        Mary Our Help Library
                    </span>
                    <span className="text-[17px] leading-tight font-bold text-[#092550]">
                        {title}
                    </span>
                </div>
            </div>

            {/* Center-Right Search & User Profile */}
            <div className="flex items-center gap-4 sm:gap-8">
                {/* Search Input Box */}
                <div className="flex w-[220px] items-center gap-2 rounded-md bg-[#F1F3F6] px-4 py-2 sm:w-[300px]">
                    <Search className="h-4 w-4 shrink-0 text-gray-500" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search the library..."
                        className="w-full cursor-text border-none bg-transparent text-[12px] text-[#0B2244] placeholder-gray-500 outline-none"
                    />
                </div>

                {/* Right User Profile */}
                <div className="flex items-center">
                    <div className="flex items-center justify-center text-[#092550]">
                        <UserCheck className="h-5 w-5 stroke-[2.2]" />
                    </div>
                    <div className="mx-3 h-6 w-[1px] bg-gray-200" />
                    <div className="flex flex-col text-right sm:text-left">
                        <span className="text-[11px] leading-tight font-semibold text-[#1D3B6B]">
                            Library Admin
                        </span>
                        <span className="text-[9px] leading-tight text-gray-400">
                            Dec 17, 2024
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
}
