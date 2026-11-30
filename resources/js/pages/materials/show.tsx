import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { MaterialDetailHeader } from '@/components/materials/material-detail-header';
import { MaterialDetailTabs } from '@/components/materials/material-detail-tabs';
import { index as materialsIndex } from '@/routes/materials';
import type { MaterialShowProps } from '@/types';

export default function ShowMaterial({ material }: MaterialShowProps) {
    return (
        <>
            <Head title={material.title} />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                <Link
                    className="inline-flex w-fit items-center gap-2 text-xs font-semibold text-navy hover:underline"
                    href={materialsIndex()}
                >
                    <ArrowLeft aria-hidden="true" className="size-3.5" />
                    Back to materials
                </Link>

                <MaterialDetailHeader material={material} />

                <MaterialDetailTabs material={material} />
            </div>
        </>
    );
}

ShowMaterial.layout = {
    breadcrumbs: [
        {
            title: 'Material',
            href: materialsIndex(),
        },
        {
            title: 'View material',
            href: materialsIndex(),
        },
    ],
};
