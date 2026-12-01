import { Link, usePage } from '@inertiajs/react';
import { ChevronsUpDown, UserRound } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { UserMenuContent } from '@/components/user-menu-content';
import { login } from '@/routes';

export function LibrarianUserProfile() {
    const { auth } = usePage().props;
    const user = auth.user;

    if (!user) {
        return (
            <Link
                href={login()}
                className="flex w-full cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-white/10"
            >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#DCE4F0]">
                    <UserRound className="h-4 w-4" />
                </span>
                <span className="grid flex-1 leading-tight">
                    <span className="truncate text-[12px] font-medium text-[#DCE4F0]">
                        Guest
                    </span>
                    <span className="text-[10px] text-white/60">Sign in</span>
                </span>
            </Link>
        );
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    className="flex w-full cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-left text-[#DCE4F0] transition-colors hover:bg-white/10 data-[state=open]:bg-white/10"
                >
                    <UserInfo user={user} />
                    <ChevronsUpDown className="ml-auto h-4 w-4 shrink-0 text-[#DCE4F0]" />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                align="end"
                side="top"
            >
                <UserMenuContent user={user} />
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
