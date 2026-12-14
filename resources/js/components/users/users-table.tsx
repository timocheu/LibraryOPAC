import { SearchX } from 'lucide-react';
import type { UserListItem } from '@/types';
import { UserTableRow } from './user-table-row';

const columns = [
    { label: 'User ID', className: 'w-[12%]' },
    { label: 'Full Name', className: 'w-[18%]' },
    { label: 'Email', className: 'w-[22%]' },
    { label: 'Verified', className: 'w-[10%]' },
    { label: 'Role', className: 'w-[10%]' },
    { label: 'Status', className: 'w-[10%]' },
    { label: 'Action', className: 'w-[18%] text-right' },
];

export function UsersTable({
    users,
    hasSearch,
    canManageRoles,
}: {
    users: UserListItem[];
    hasSearch: boolean;
    canManageRoles: string[];
}) {
    if (users.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                    <SearchX className="size-5" />
                </div>
                <p className="mt-4 font-semibold text-navy">No members found</p>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    {hasSearch
                        ? 'Try changing the search term.'
                        : 'Register the first member to get started.'}
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
                <thead className="bg-secondary/60 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.label}
                                scope="col"
                                className={`px-5 py-3 ${column.className}`}
                            >
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <UserTableRow
                            key={user.id}
                            user={user}
                            canManageRoles={canManageRoles}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
