import { SearchX } from 'lucide-react';
import type { MaterialListItem } from '@/types';
import { MaterialTableRow } from './material-table-row';

const columns = [
    { label: 'Title / Authors', className: 'w-[42%]' },
    { label: 'Type', className: 'w-[15%]' },
    { label: 'Call No.', className: 'w-[16%]' },
    { label: 'Status', className: 'w-[14%]' },
    { label: 'Action', className: 'w-[13%] text-right' },
];

export function MaterialsTable({
    materials,
    hasFilters,
}: {
    materials: MaterialListItem[];
    hasFilters: boolean;
}) {
    if (materials.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                    <SearchX className="size-5" />
                </div>
                <p className="mt-4 font-semibold text-navy">
                    No materials found
                </p>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    {hasFilters
                        ? 'Try changing the type, status, or search term.'
                        : 'Add your first material to start building the catalog.'}
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-secondary/60 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.label}
                                scope="col"
                                className={`px-5 py-3 ${column.className}`}
                            >
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {materials.map((material) => (
                        <MaterialTableRow
                            key={material.id}
                            material={material}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
