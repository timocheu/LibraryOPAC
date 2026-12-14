import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { show } from '@/routes/users';
import type { UserListItem } from '@/types';
import { UserEditDialog } from './user-edit-dialog';
import { UserStatusBadge } from './user-status-badge';
import { UserStatusDialog } from './user-status-dialog';
import { UserVerifiedBadge } from './user-verified-badge';

const roleLabels: Record<string, string> = {
    student: 'Student',
    teacher: 'Teacher',
    librarian: 'Librarian',
    admin: 'Admin',
};

export function UserTableRow({
    user,
    canManageRoles,
}: {
    user: UserListItem;
    canManageRoles: string[];
}) {
    return (
        <tr className="border-t border-border/70 transition-colors hover:bg-secondary/40">
            <td className="px-5 py-4">
                <span className="font-mono text-xs text-support">
                    {user.user_id ?? `#${user.id}`}
                </span>
            </td>
            <td className="px-5 py-4 font-semibold text-navy">{user.name}</td>
            <td className="px-5 py-4 text-muted-foreground">{user.email}</td>
            <td className="px-5 py-4">
                <UserVerifiedBadge verifiedAt={user.email_verified_at} />
            </td>
            <td className="px-5 py-4">
                <span className="inline-flex rounded-full border border-navy/15 bg-navy/5 px-2.5 py-1 text-xs font-medium text-navy">
                    {roleLabels[user.role] ?? user.role}
                </span>
            </td>
            <td className="px-5 py-4">
                <UserStatusBadge status={user.status} />
            </td>
            <td className="px-5 py-4">
                <div className="flex items-center justify-end gap-1">
                    <Button
                        asChild
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-navy"
                    >
                        <Link href={show.url(user.id)}>View</Link>
                    </Button>
                    <UserEditDialog user={user} canManageRoles={canManageRoles} />
                    <UserStatusDialog user={user} />
                </div>
            </td>
        </tr>
    );
}
