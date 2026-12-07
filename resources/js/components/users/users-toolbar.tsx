import { router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Input } from '@/components/ui/input';
import { index as usersIndex } from '@/routes/users';
import type { UserFilters } from '@/types';

export function UsersToolbar({ filters }: { filters: UserFilters }) {
    const [search, setSearch] = useState(filters.search);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        router.get(
            usersIndex.url({ query: { search: search || null } }),
            {},
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    return (
        <form
            onSubmit={submit}
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
            <p className="text-sm text-muted-foreground">
                Search by ID, name, email, role, or status.
            </p>
            <div className="relative w-full sm:max-w-sm">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    type="search"
                    name="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search members..."
                    aria-label="Search members"
                    className="h-10 bg-card pl-9"
                />
            </div>
        </form>
    );
}
