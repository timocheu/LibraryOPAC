import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { store } from '@/routes/users';

const roleLabels: Record<string, string> = {
    student: 'Student',
    teacher: 'Teacher',
    librarian: 'Librarian',
    admin: 'Admin',
};

export function UserRegisterCard({
    canManageRoles,
}: {
    canManageRoles: string[];
}) {
    const form = useForm({
        user_id: '',
        name: '',
        email: '',
        role: canManageRoles[0] ?? '',
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.post(store.url(), {
            preserveScroll: true,
            onSuccess: () => form.reset('user_id', 'name', 'email', 'role'),
        });
    }

    return (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div className="border-b border-border px-5 py-4">
                <h2 className="text-lg font-semibold text-navy">
                    Register Member
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    Register user ID, full name, email, and member type.
                </p>
            </div>

            <form onSubmit={submit} className="p-5">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                    <div className="space-y-2">
                        <Label htmlFor="member-user-id">User ID</Label>
                        <Input
                            id="member-user-id"
                            value={form.data.user_id}
                            onChange={(event) =>
                                form.setData('user_id', event.target.value)
                            }
                            placeholder="Student/Teacher ID"
                            required
                        />
                        {form.errors.user_id && (
                            <p className="text-xs text-destructive">
                                {form.errors.user_id}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="member-name">Full Name</Label>
                        <Input
                            id="member-name"
                            value={form.data.name}
                            onChange={(event) =>
                                form.setData('name', event.target.value)
                            }
                            placeholder="Enter full name"
                            required
                        />
                        {form.errors.name && (
                            <p className="text-xs text-destructive">
                                {form.errors.name}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="member-email">Email</Label>
                        <Input
                            id="member-email"
                            type="email"
                            value={form.data.email}
                            onChange={(event) =>
                                form.setData('email', event.target.value)
                            }
                            placeholder="name@example.com"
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
                            onValueChange={(value) =>
                                form.setData('role', value)
                            }
                        >
                            <SelectTrigger aria-label="Member type">
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                {canManageRoles.map((role) => (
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

                    <div className="flex items-end">
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={form.processing}
                        >
                            {form.processing ? 'Registering...' : 'Register'}
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
