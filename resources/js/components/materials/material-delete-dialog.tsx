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
import { destroy } from '@/routes/materials';
type DeletableMaterial = {
    id: number;
    title: string;
};

export function MaterialDeleteDialog({
    material,
    triggerClassName,
}: {
    material: DeletableMaterial;
    triggerClassName?: string;
}) {
    const [open, setOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    function deleteMaterial() {
        router.delete(destroy.url(material.id), {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onFinish: () => setProcessing(false),
            onSuccess: () => setOpen(false),
        });
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className={triggerClassName ?? 'text-destructive hover:bg-destructive/10 hover:text-destructive'}
                >
                    Delete
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Delete material</DialogTitle>
                    <DialogDescription>
                        Are you sure you want to delete "{material.title}"? This
                        also removes its copies and author links. This action
                        cannot be undone.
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
                        variant="destructive"
                        onClick={deleteMaterial}
                        disabled={processing}
                    >
                        {processing ? 'Deleting...' : 'Delete material'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
