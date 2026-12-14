import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { update } from '@/routes/users';
import type { UserListItem } from '@/types';

const roleLabels: Record<string, string> = {
    student: 'Student',
    teacher: 'Teacher',
    librarian: 'Librarian',
    admin: 'Admin',
};

export function UserEditDialog({
    user,
    canManageRoles,
}: {
    user: UserListItem;
    canManageRoles: string[];
}) {
    const [open, setOpen] = useState(false);
    const form = useForm({
        user_id: user.user_id ?? '',
        name: user.name,
        email: user.email,
        role: user.role,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.patch(update.url(user.id), {
            preserveScroll: true,
            onSuccess: () => setOpen(false),
        });
    }

    const roleOptions = canManageRoles.includes(user.role)
        ? canManageRoles
        : [...canManageRoles, user.role];

    return (
        <Dialog
            open={open}
            onOpenChange={(value) => {
                setOpen(value);

                if (value) {
                    form.setData({
                        user_id: user.user_id ?? '',
                        name: user.name,
                        email: user.email,
                        role: user.role,
                    });

                    form.clearErrors();
                }
            }}
        >
            <DialogTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-navy"
                >
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit member</DialogTitle>
                    <DialogDescription>
                        Update member details for ID #{user.id}.
                    </DialogDescription>
                </DialogHeader>

                <form className="space-y-4" onSubmit={submit}>
                    <div className="space-y-2">
                        <Label htmlFor={`user-user-id-${user.id}`}>User ID</Label>
                        <Input
                            id={`user-user-id-${user.id}`}
                            value={form.data.user_id}
                            onChange={(event) =>
                                form.setData('user_id', event.target.value)
                            }
                            required
                        />
                        {form.errors.user_id && (
                            <p className="text-xs text-destructive">
                                {form.errors.user_id}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor={`user-name-${user.id}`}>Full name</Label>
                        <Input
                            id={`user-name-${user.id}`}
                            value={form.data.name}
                            onChange={(event) =>
                                form.setData('name', event.target.value)
                            }
                            required
                        />
                        {form.errors.name && (
                            <p className="text-xs text-destructive">
                                {form.errors.name}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor={`user-email-${user.id}`}>Email</Label>
                        <Input
                            id={`user-email-${user.id}`}
                            type="email"
                            value={form.data.email}
                            onChange={(event) =>
                                form.setData('email', event.target.value)
                            }
                            required
                        />
                        {form.errors.email && (
                            <p className="text-xs text-destructive">
                                {form.errors.email}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label>Type</Label>
                        <Select
                            value={form.data.role}
                            onValueChange={(value) => form.setData('role', value)}
                        >
                            <SelectTrigger aria-label="Member type">
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                {roleOptions.map((role) => (
                                    <SelectItem key={role} value={role}>
                                        {roleLabels[role] ?? role}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {form.errors.role && (
                            <p className="text-xs text-destructive">
                                {form.errors.role}
                            </p>
                        )}
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            disabled={form.processing}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={form.processing}>
                            {form.processing ? 'Saving...' : 'Save changes'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
