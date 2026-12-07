import { Head } from '@inertiajs/react';
import { MaterialsPageHeader } from '@/components/materials/materials-page-header';
import { MaterialsPagination } from '@/components/materials/materials-pagination';
import { MaterialsTable } from '@/components/materials/materials-table';
import { MaterialsToolbar } from '@/components/materials/materials-toolbar';
import { index as materialsIndex } from '@/routes/materials';
import type { MaterialsIndexProps } from '@/types';

function pluralizeType(name: string): string {
    if (name.endsWith('s')) {
        return name;
    }

    return `${name}s`;
}

export default function MaterialsIndex({
    materials,
    types,
    statuses,
    filters,
    activeType,
}: MaterialsIndexProps) {
    const hasFilters =
        filters.search !== '' ||
        filters.type !== null ||
        filters.status !== null;
    const pageTitle = activeType ? pluralizeType(activeType.name) : 'Material';

    return (
        <>
            <Head title={pageTitle} />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                <MaterialsPageHeader
                    title={pageTitle}
                    activeType={activeType}
                />

                <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                    <div className="border-b border-border p-4 md:p-5">
                        <MaterialsToolbar
                            key={filters.search}
                            filters={filters}
                            types={types}
                            statuses={statuses}
                            activeType={activeType}
                        />
                    </div>

                    <MaterialsTable
                        materials={materials.data}
                        hasFilters={hasFilters}
                    />

                    <div className="border-t border-border px-4 py-4 md:px-5">
                        <MaterialsPagination materials={materials} />
                    </div>
                </div>
            </div>
        </>
    );
}

MaterialsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Material',
            href: materialsIndex(),
        },
    ],
};
