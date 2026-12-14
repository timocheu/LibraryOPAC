import { Head } from '@inertiajs/react';
import { UserRegisterCard } from '@/components/users/user-register-card';
import { UsersPagination } from '@/components/users/users-pagination';
import { UsersTable } from '@/components/users/users-table';
import { UsersToolbar } from '@/components/users/users-toolbar';
import { index as usersIndex } from '@/routes/users';
import type { UsersIndexProps } from '@/types';

export default function UsersIndex({ users, filters, canManageRoles }: UsersIndexProps) {
    return (
        <>
            <Head title="User Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-navy">
                        Members
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Register, edit, deactivate, and review borrowing
                        history.
                    </p>
                </div>

                <UserRegisterCard canManageRoles={canManageRoles} />

                <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                    <div className="border-b border-border p-4 md:p-5">
                        <UsersToolbar key={filters.search} filters={filters} />
                    </div>

                    <UsersTable
                        users={users.data}
                        hasSearch={filters.search !== ''}
                        canManageRoles={canManageRoles}
                    />

                    <div className="border-t border-border px-4 py-4 md:px-5">
                        <UsersPagination users={users} />
                    </div>
                </div>
            </div>
        </>
    );
}

UsersIndex.layout = {
    breadcrumbs: [
        {
            title: 'User Management',
            href: usersIndex(),
        },
    ],
};
