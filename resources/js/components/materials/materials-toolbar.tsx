import { router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { index as materialsIndex } from '@/routes/materials';
import type { MaterialFilterOption, MaterialFilters } from '@/types';

type MaterialsToolbarProps = {
    filters: MaterialFilters;
    types: MaterialFilterOption[];
    statuses: MaterialFilterOption[];
    activeType: MaterialFilterOption | null;
};

export function MaterialsToolbar({
    filters,
    types,
    statuses,
    activeType,
}: MaterialsToolbarProps) {
    const [search, setSearch] = useState(filters.search);

    function applyFilters(next: Partial<MaterialFilters>) {
        const nextFilters = {
            search: next.search !== undefined ? next.search : search,
            type: next.type !== undefined ? next.type : filters.type,
            status: next.status !== undefined ? next.status : filters.status,
        };
        const typeQuery = activeType ? activeType.name : nextFilters.type;

        router.get(
            materialsIndex.url({
                query: {
                    search: nextFilters.search || null,
                    type: typeQuery,
                    status: nextFilters.status,
                },
            }),
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    }

    function submitSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        applyFilters({ search });
    }

    return (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="grid gap-3 sm:grid-cols-2 lg:flex">
                {!activeType && (
                    <Select
                        value={filters.type ? String(filters.type) : 'all'}
                        onValueChange={(value) =>
                            applyFilters({
                                type: value === 'all' ? null : Number(value),
                            })
                        }
                    >
                        <SelectTrigger
                            aria-label="Filter by material type"
                            className="h-10 w-full bg-card sm:min-w-44"
                        >
                            <SelectValue placeholder="All types" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All types</SelectItem>
                            {types.map((type) => (
                                <SelectItem
                                    key={type.id}
                                    value={String(type.id)}
                                >
                                    {type.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}

                <Select
                    value={filters.status ? String(filters.status) : 'all'}
                    onValueChange={(value) =>
                        applyFilters({
                            status: value === 'all' ? null : Number(value),
                        })
                    }
                >
                    <SelectTrigger
                        aria-label="Filter by status"
                        className="h-10 w-full bg-card sm:min-w-44"
                    >
                        <SelectValue placeholder="All status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All status</SelectItem>
                        {statuses.map((status) => (
                            <SelectItem
                                key={status.id}
                                value={String(status.id)}
                            >
                                {status.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <form
                onSubmit={submitSearch}
                className="relative w-full lg:max-w-sm"
            >
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    type="search"
                    name="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search title, author, or ISBN"
                    aria-label="Search materials"
                    className="h-10 bg-card pl-9"
                />
            </form>
        </div>
    );
}
