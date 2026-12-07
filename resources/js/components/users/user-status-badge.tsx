import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function UserStatusBadge({ status }: { status: string }) {
    const active = status.toLowerCase() === 'active';

    return (
        <Badge
            variant="outline"
            className={cn(
                'rounded-full px-2.5 py-1 font-medium',
                active
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-border bg-secondary text-muted-foreground',
            )}
        >
            {active ? 'Active' : 'Inactive'}
        </Badge>
    );
}
