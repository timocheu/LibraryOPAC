import { router } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { status as toggleUserStatus } from '@/routes/users';
import type { UserListItem } from '@/types';

export function UserStatusDialog({ user }: { user: UserListItem }) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);
    const isActive = user.status === 'active';

    function confirm() {
        router.patch(
            toggleUserStatus.url(user.id),
            {},
            {
                preserveScroll: true,
                onStart: () => setProcessing(true),
                onFinish: () => setProcessing(false),
                onSuccess: () => setOpen(false),
            },
        );
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className={
                        isActive
                            ? 'text-destructive hover:bg-destructive/10 hover:text-destructive'
                            : 'text-emerald-700 hover:bg-emerald-50 hover:text-emerald-700'
                    }
                >
                    {isActive ? 'Deactivate' : 'Reactivate'}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {isActive ? 'Deactivate member' : 'Reactivate member'}
                    </DialogTitle>
                    <DialogDescription>
                        {isActive
                            ? `Are you sure you want to deactivate ${user.name}? They will be marked inactive.`
                            : `Reactivate ${user.name}? They will be marked active again.`}
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setOpen(false)}
                        disabled={processing}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        variant={isActive ? 'destructive' : 'default'}
                        onClick={confirm}
                        disabled={processing}
                    >
                        {processing
                            ? 'Saving...'
                            : isActive
                              ? 'Deactivate member'
                              : 'Reactivate member'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
