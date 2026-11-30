import { Button } from '@/components/ui/button';
import type { MaterialListItem } from '@/types';
import { MaterialStatusBadge } from './material-status-badge';

export function MaterialTableRow({ material }: { material: MaterialListItem }) {
    const authors = material.authors.length
        ? material.authors.join(', ')
        : 'Unknown author';
    const authorLine = material.year_published
        ? `${authors} - ${material.year_published}`
        : authors;

    return (
        <tr className="border-t border-border/70 transition-colors hover:bg-secondary/40">
            <td className="px-5 py-4">
                <p className="font-semibold text-navy">{material.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                    {authorLine}
                </p>
            </td>
            <td className="px-5 py-4">
                <span className="inline-flex rounded-full border border-navy/15 bg-navy/5 px-2.5 py-1 text-xs font-medium text-navy">
                    {material.type ?? 'Unclassified'}
                </span>
            </td>
            <td className="px-5 py-4">
                <span className="font-mono text-xs text-support">
                    {material.call_no ?? '—'}
                </span>
            </td>
            <td className="px-5 py-4">
                <MaterialStatusBadge status={material.status} />
            </td>
            <td className="px-5 py-4">
                <div className="flex items-center justify-end gap-1">
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-navy"
                    >
                        View
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-navy"
                    >
                        Edit
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                        Delete
                    </Button>
                </div>
            </td>
        </tr>
    );
}
