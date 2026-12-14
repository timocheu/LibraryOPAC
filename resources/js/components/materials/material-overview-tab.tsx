import { Badge } from '@/components/ui/badge';
import type { MaterialShowData } from '@/types';

export function MaterialOverviewTab({
    material,
}: {
    material: MaterialShowData;
}) {
    const subjects = (material.subject ?? '')
        .split(',')
        .map((subject) => subject.trim())
        .filter(Boolean);

    const description = material.description || material.summary;

    return (
        <section className="space-y-6">
            <h2 className="text-base font-bold text-navy">
                About this material
            </h2>

            <div>
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {material.type === 'Research' ? 'Abstract' : 'Description'}
                </p>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-navy">
                    {description || 'No description provided.'}
                </p>
            </div>

            <div>
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    Subject
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                    {subjects.length > 0 ? (
                        subjects.map((subject) => (
                            <Badge
                                key={subject}
                                variant="secondary"
                                className="rounded-full px-3 py-1 text-xs font-medium text-navy"
                            >
                                {subject}
                            </Badge>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            No subjects assigned.
                        </p>
                    )}
                </div>
            </div>

            <div>
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    Source of fund
                </p>
                <p className="mt-1 text-sm text-navy">
                    {material.source_of_fund || '—'}
                </p>
            </div>
        </section>
    );
}
