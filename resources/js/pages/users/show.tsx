import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { UserStatusBadge } from '@/components/users/user-status-badge';
import { UserVerifiedBadge } from '@/components/users/user-verified-badge';
import { index as usersIndex } from '@/routes/users';
import type { MemberShowProps } from '@/types';

const roleLabels: Record<string, string> = {
    student: 'Student',
    teacher: 'Teacher',
    librarian: 'Librarian',
};

export default function ShowUser({
    member,
    borrowingHistory,
}: MemberShowProps) {
    return (
        <>
            <Head title={member.name} />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                <Link
                    className="inline-flex w-fit items-center gap-2 text-xs font-semibold text-navy hover:underline"
                    href={usersIndex()}
                >
                    <ArrowLeft aria-hidden="true" className="size-3.5" />
                    Back to members
                </Link>

                <div className="overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                                Member
                            </p>
                            <h1 className="mt-1 text-2xl font-bold tracking-tight text-navy">
                                {member.name}
                            </h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {member.email}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <UserVerifiedBadge
                                verifiedAt={member.email_verified_at}
                            />
                            <UserStatusBadge status={member.status} />
                        </div>
                    </div>

                    <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                        <div>
                            <dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                                User ID
                            </dt>
                            <dd className="mt-1 font-mono text-sm text-navy">
                                #{member.id}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                                Role
                            </dt>
                            <dd className="mt-1 text-sm text-navy">
                                {roleLabels[member.role] ?? member.role}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                                Status
                            </dt>
                            <dd className="mt-1 text-sm text-navy">
                                {member.status === 'active'
                                    ? 'Active'
                                    : 'Inactive'}
                            </dd>
                        </div>
                    </dl>
                </div>

                <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                    <div className="border-b border-border px-5 py-4">
                        <h2 className="text-base font-bold text-navy">
                            Borrowing history{' '}
                            <span className="text-sm font-medium text-muted-foreground">
                                ({borrowingHistory.length} total)
                            </span>
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[560px] text-left text-sm">
                            <thead className="bg-secondary/60 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                                <tr>
                                    <th className="px-5 py-3">Borrower</th>
                                    <th className="px-5 py-3">Out</th>
                                    <th className="px-5 py-3">Due</th>
                                    <th className="px-5 py-3">Returned</th>
                                </tr>
                            </thead>
                            <tbody>
                                {borrowingHistory.length === 0 ? (
                                    <tr className="border-t border-border/70">
                                        <td
                                            colSpan={4}
                                            className="px-5 py-8 text-center text-sm text-muted-foreground"
                                        >
                                            No borrowing records yet.
                                        </td>
                                    </tr>
                                ) : (
                                    borrowingHistory.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="border-t border-border/70"
                                        >
                                            <td className="px-5 py-4 text-navy">
                                                {item.borrower}
                                            </td>
                                            <td className="px-5 py-4 text-muted-foreground">
                                                {item.borrowed_at ?? '—'}
                                            </td>
                                            <td className="px-5 py-4 text-muted-foreground">
                                                {item.due_at ?? '—'}
                                            </td>
                                            <td className="px-5 py-4 text-muted-foreground">
                                                {item.returned_at ?? '—'}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}

ShowUser.layout = {
    breadcrumbs: [
        {
            title: 'User Management',
            href: usersIndex(),
        },
        {
            title: 'Member details',
            href: usersIndex(),
        },
    ],
};
