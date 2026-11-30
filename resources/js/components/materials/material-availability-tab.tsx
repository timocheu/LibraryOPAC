import type { MaterialShowData } from '@/types';
import { MaterialStatusBadge } from './material-status-badge';

const historyColumns = ['Borrower', 'Out', 'Due', 'Returned'];

function CopyDetail({ label, value }: { label: string; value: string | null }) {
    return (
        <div>
            <dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                {label}
            </dt>
            <dd className="mt-1 text-sm font-medium text-navy">
                {value || '—'}
            </dd>
        </div>
    );
}

export function MaterialAvailabilityTab({
    material,
}: {
    material: MaterialShowData;
}) {
    return (
        <section className="space-y-6">
            <div className="space-y-4">
                <h2 className="text-base font-bold text-navy">
                    Availability and listing
                </h2>

                {material.copies.length > 0 ? (
                    <div className="grid gap-3">
                        {material.copies.map((copy) => (
                            <div
                                key={copy.id}
                                className="rounded-lg border border-border bg-secondary/30 p-4"
                            >
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                    <p className="font-mono text-xs text-muted-foreground">
                                        Accession No. {copy.accession_no}
                                    </p>
                                    <MaterialStatusBadge status={copy.status} />
                                </div>

                                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                    <CopyDetail
                                        label="Location"
                                        value={copy.location}
                                    />
                                    <CopyDetail
                                        label="Shelf"
                                        value={copy.shelf_no}
                                    />
                                    <CopyDetail
                                        label="Call Number"
                                        value={copy.call_no}
                                    />
                                </dl>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
                        No copies recorded for this material.
                    </p>
                )}
            </div>

            <div className="border-t border-border pt-5">
                <h2 className="text-base font-bold text-navy">
                    Borrowing history{' '}
                    <span className="text-sm font-medium text-muted-foreground">
                        (0 total)
                    </span>
                </h2>

                <div className="mt-3 overflow-x-auto rounded-lg border border-border">
                    <table className="w-full min-w-[560px] text-left text-sm">
                        <thead className="bg-secondary/60 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                            <tr>
                                {historyColumns.map((column) => (
                                    <th
                                        key={column}
                                        scope="col"
                                        className="px-4 py-3"
                                    >
                                        {column}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-border/70">
                                <td
                                    colSpan={historyColumns.length}
                                    className="px-4 py-8 text-center text-sm text-muted-foreground"
                                >
                                    No borrowing records yet.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}
