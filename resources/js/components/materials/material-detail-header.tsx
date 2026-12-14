import { Link } from '@inertiajs/react';
import { BookmarkPlus, BookOpen, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { edit } from '@/routes/materials';
import type { MaterialShowData } from '@/types';

function MaterialAvailabilityBadge({
    available,
    borrowable,
}: {
    available: boolean;
    borrowable: boolean;
}) {
    return (
        <div className="flex flex-wrap items-center gap-2">
            <Badge
                variant="outline"
                className={cn(
                    'rounded-full px-2.5 py-1 font-medium',
                    available
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'border-destructive/20 bg-destructive/10 text-destructive',
                )}
            >
                {available ? 'Available' : 'Unavailable'}
            </Badge>

            {borrowable && (
                <Badge
                    variant="outline"
                    className="rounded-full border-brand-amber/40 bg-brand-amber/15 px-2.5 py-1 font-medium text-navy"
                >
                    Borrowable
                </Badge>
            )}
        </div>
    );
}

export function MaterialDetailHeader({
    material,
}: {
    material: MaterialShowData;
}) {
    const available = material.copies.some(
        (copy) => copy.status?.toLowerCase() === 'available',
    );
    const borrowable = material.copies.some((copy) => copy.is_borrowable);
    const extraCopies = material.copies.length - 1;
    const classification =
        [material.type, material.category].filter(Boolean).join(' • ') ||
        'Unclassified';
    const authorLine = material.authors.length
        ? material.authors.map((author) => author.name).join(', ')
        : (material.editor ?? 'Unknown author');

    return (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div className="flex flex-col gap-6 p-4 md:flex-row md:p-6">
                <div className="flex aspect-[3/4] w-full max-w-40 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-navy text-white/25 md:w-40">
                    {material.picture_url ? (
                        <img
                            src={material.picture_url}
                            alt={`Cover of ${material.title}`}
                            className="size-full object-cover"
                        />
                    ) : (
                        <BookOpen aria-hidden="true" className="size-10" />
                    )}
                </div>

                <div className="flex flex-1 flex-col gap-3">
                    <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        {classification}
                    </p>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-navy">
                            {material.title}
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {authorLine}
                        </p>
                    </div>

                    <MaterialAvailabilityBadge
                        available={available}
                        borrowable={borrowable}
                    />

                    <p className="text-sm text-muted-foreground">
                        Accession No.{' '}
                        <span className="font-mono text-xs font-medium text-navy">
                            {material.copies[0]?.accession_no ?? '—'}
                        </span>
                        {extraCopies > 0 && (
                            <span className="text-xs">
                                {' '}
                                +{extraCopies} more
                            </span>
                        )}
                    </p>

                    <div className="mt-1 flex flex-wrap gap-2">
                        <Button asChild>
                            <Link href={edit.url(material.id)}>
                                <Pencil />
                                Edit Material
                            </Link>
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() =>
                                toast('Reservations coming soon', {
                                    description:
                                        'Reserving a material is not available yet.',
                                })
                            }
                        >
                            <BookmarkPlus />
                            Reserve
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
