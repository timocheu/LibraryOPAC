import { Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { create } from '@/routes/materials';
import type { MaterialFilterOption } from '@/types';

export function MaterialsPageHeader({
    title,
    activeType,
}: {
    title: string;
    activeType: MaterialFilterOption | null;
}) {
    const createHref = activeType
        ? create({ query: { type: activeType.name } })
        : create();
    const actionLabel = activeType ? `Add ${activeType.name}` : 'Add Material';

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-navy">
                    {title}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    {activeType
                        ? `Browse and manage ${title.toLowerCase()} in the catalog.`
                        : 'Browse and manage the library catalog.'}
                </p>
            </div>

            <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={createHref}>
                    <Plus />
                    {actionLabel}
                </Link>
            </Button>
        </div>
    );
}
