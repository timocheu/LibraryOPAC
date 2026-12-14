import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const statusStyles: Record<string, string> = {
    available: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    borrowed: 'border-brand-amber/40 bg-brand-amber/15 text-navy',
    reserved: 'border-navy/20 bg-navy/10 text-navy',
    damaged: 'border-destructive/20 bg-destructive/10 text-destructive',
    lost: 'border-destructive/20 bg-destructive/10 text-destructive',
    archived: 'border-border bg-secondary text-muted-foreground',
    unavailable: 'border-slate-300 bg-slate-100 text-slate-700',
    withdrawn: 'border-border bg-secondary text-muted-foreground',
};

export function MaterialStatusBadge({ status }: { status: string | null }) {
    const label = status ?? 'No copies';
    const style = status
        ? (statusStyles[status.toLowerCase()] ??
          'border-border bg-secondary text-muted-foreground')
        : 'border-border bg-secondary text-muted-foreground';

    return (
        <Badge
            variant="outline"
            className={cn('rounded-full px-2.5 py-1 font-medium', style)}
        >
            {label}
        </Badge>
    );
}
