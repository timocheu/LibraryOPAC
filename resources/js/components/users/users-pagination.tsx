import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PaginatedUsers } from '@/types';

export function UsersPagination({ users }: { users: PaginatedUsers }) {
    if (users.last_page <= 1) {
        return null;
    }

    const previous = users.links[0];
    const next = users.links[users.links.length - 1];
    const pages = users.links.slice(1, -1);

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
                Showing {users.from ?? 0} to {users.to ?? 0} of {users.total}{' '}
                members
            </p>

            <div className="flex items-center gap-1">
                <Button
                    asChild={!!previous?.url}
                    variant="outline"
                    size="sm"
                    disabled={!previous?.url}
                >
                    {previous?.url ? (
                        <Link href={previous.url} preserveScroll>
                            <ChevronLeft />
                            Prev
                        </Link>
                    ) : (
                        <span>
                            <ChevronLeft />
                            Prev
                        </span>
                    )}
                </Button>

                {pages.map((link, index) => (
                    <Button
                        key={`${link.label}-${index}`}
                        asChild={!!link.url}
                        variant={link.active ? 'default' : 'ghost'}
                        size="sm"
                        className="min-w-9"
                        disabled={!link.url}
                    >
                        {link.url ? (
                            <Link href={link.url} preserveScroll>
                                {link.label}
                            </Link>
                        ) : (
                            <span>{link.label}</span>
                        )}
                    </Button>
                ))}

                <Button
                    asChild={!!next?.url}
                    variant="outline"
                    size="sm"
                    disabled={!next?.url}
                >
                    {next?.url ? (
                        <Link href={next.url} preserveScroll>
                            Next
                            <ChevronRight />
                        </Link>
                    ) : (
                        <span>
                            Next
                            <ChevronRight />
                        </span>
                    )}
                </Button>
            </div>
        </div>
    );
}
