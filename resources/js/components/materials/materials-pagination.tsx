import { router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { PaginatedMaterials, PaginationLink } from '@/types';

type PageItem = {
    key: string;
    label: string;
    url: string | null;
    active: boolean;
};

function buildPageItems(materials: PaginatedMaterials): PageItem[] {
    const links = materials.links.filter((link) => /^\d+$/.test(link.label));

    if (links.length <= 7) {
        return links.map((link) => ({
            key: link.label,
            label: link.label,
            url: link.url,
            active: link.active,
        }));
    }

    const pages = new Set([
        1,
        materials.current_page - 1,
        materials.current_page,
        materials.current_page + 1,
        materials.last_page,
    ]);
    const visiblePages = [...pages]
        .filter((page) => page >= 1 && page <= materials.last_page)
        .sort((a, b) => a - b);
    const items: PageItem[] = [];

    visiblePages.forEach((page, index) => {
        const previousPage = visiblePages[index - 1];

        if (previousPage && page - previousPage > 1) {
            items.push({
                key: `ellipsis-${page}`,
                label: '…',
                url: null,
                active: false,
            });
        }

        const link = links.find((item) => item.label === String(page));

        if (link) {
            items.push({
                key: link.label,
                label: link.label,
                url: link.url,
                active: link.active,
            });
        }
    });

    return items;
}

function goToPage(url: string | null) {
    if (!url) {
        return;
    }

    router.get(url, {}, { preserveState: true, preserveScroll: true });
}

function previousLink(materials: PaginatedMaterials): PaginationLink | null {
    return materials.links[0] ?? null;
}

function nextLink(materials: PaginatedMaterials): PaginationLink | null {
    return materials.links[materials.links.length - 1] ?? null;
}

export function MaterialsPagination({
    materials,
}: {
    materials: PaginatedMaterials;
}) {
    const previous = previousLink(materials);
    const next = nextLink(materials);
    const pageItems = buildPageItems(materials);

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
                Showing{' '}
                <span className="font-semibold text-navy">
                    {materials.from ?? 0}
                </span>{' '}
                to{' '}
                <span className="font-semibold text-navy">
                    {materials.to ?? 0}
                </span>{' '}
                of{' '}
                <span className="font-semibold text-navy">
                    {materials.total}
                </span>{' '}
                records
            </p>

            <div className="flex items-center gap-1.5">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!previous?.url}
                    onClick={() => goToPage(previous?.url ?? null)}
                >
                    Previous
                </Button>

                {pageItems.map((item) =>
                    item.url ? (
                        <Button
                            key={item.key}
                            type="button"
                            variant="outline"
                            size="sm"
                            aria-current={item.active ? 'page' : undefined}
                            onClick={() => goToPage(item.url)}
                            className={cn(
                                'min-w-8 px-2',
                                item.active &&
                                    'border-navy bg-navy text-white hover:bg-navy-dark hover:text-white',
                            )}
                        >
                            {item.label}
                        </Button>
                    ) : (
                        <span
                            key={item.key}
                            className="px-1 text-xs text-muted-foreground"
                        >
                            {item.label}
                        </span>
                    ),
                )}

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!next?.url}
                    onClick={() => goToPage(next?.url ?? null)}
                >
                    Next
                </Button>
            </div>
        </div>
    );
}
