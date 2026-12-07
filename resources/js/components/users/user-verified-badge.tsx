import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function UserVerifiedBadge({
    verifiedAt,
}: {
    verifiedAt: string | null;
}) {
    const verified = verifiedAt !== null;

    return (
        <Badge
            variant="outline"
            className={cn(
                'rounded-full px-2.5 py-1 font-medium',
                verified
                    ? 'border-navy/15 bg-navy/5 text-navy'
                    : 'border-brand-amber/40 bg-brand-amber/15 text-navy',
            )}
        >
            {verified ? 'Verified' : 'Unverified'}
        </Badge>
    );
}
