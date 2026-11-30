import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { PaginatedMaterials } from '@/types';

type PageItem = {
    key: string;
    label: string;
    url: string | null;
    active: boolean;
};

/**
 * Keep pagination requests on the current origin so Inertia always handles
 * them as client-side visits, even if APP_URL differs from the browser host.
 */
function pageUrl(url: string | null): string | null {
    if (!url) {
        return null;
    }

    const parsed = new URL(url, 'http://localhost');

    return `${parsed.pathname}${parsed.search}`;
}

function buildPageItems(materials: PaginatedMaterials): PageItem[] {
    const pageLinks = materials.links.filter((link) =>
        /^\d+$/.test(link.label),
    );

    if (materials.last_page <= 7) {
        return pageLinks.map((link) => ({
            key: link.label,
            label: link.label,
            url: pageUrl(link.url),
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

        const link = pageLinks.find((item) => item.label === String(page));

        if (link) {
            items.push({
                key: link.label,
                label: link.label,
                url: pageUrl(link.url),
                active: link.active,
            });
        }
    });

    return items;
}

export function MaterialsPagination({
    materials,
}: {
    materials: PaginatedMaterials;
}) {
    const previousUrl = pageUrl(materials.links[0]?.url ?? null);
    const nextUrl = pageUrl(
        materials.links[materials.links.length - 1]?.url ?? null,
    );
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
                    asChild={Boolean(previousUrl)}
                    type={previousUrl ? undefined : 'button'}
                    variant="outline"
                    size="sm"
                    disabled={!previousUrl}
                >
                    {previousUrl ? (
                        <Link href={previousUrl} preserveScroll preserveState>
                            Previous
                        </Link>
                    ) : (
                        'Previous'
                    )}
                </Button>

                {pageItems.map((item) =>
                    item.url ? (
                        <Button
                            key={item.key}
                            asChild
                            variant="outline"
                            size="sm"
                            className={cn(
                                'min-w-8 px-2',
                                item.active &&
                                    'border-navy bg-navy text-white hover:bg-navy-dark hover:text-white',
                            )}
                        >
                            <Link
                                href={item.url}
                                preserveScroll
                                preserveState
                                aria-current={item.active ? 'page' : undefined}
                            >
                                {item.label}
                            </Link>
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
                    asChild={Boolean(nextUrl)}
                    type={nextUrl ? undefined : 'button'}
                    variant="outline"
                    size="sm"
                    disabled={!nextUrl}
                >
                    {nextUrl ? (
                        <Link href={nextUrl} preserveScroll preserveState>
                            Next
                        </Link>
                    ) : (
                        'Next'
                    )}
                </Button>
            </div>
        </div>
    );
}
