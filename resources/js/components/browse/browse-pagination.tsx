import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

const pageItems: (number | '…')[] = [1, 2, 3, '…', 10];

export function BrowsePagination() {
    const [currentPage, setCurrentPage] = useState(1);

    return (
        <div className="flex flex-col items-center justify-center gap-4 pt-6 text-xs text-muted-foreground sm:flex-row">
            <div className="flex items-center gap-1.5">
                <span className="mr-1 font-medium text-muted-foreground">Prev</span>

                {pageItems.map((item) =>
                    item === '…' ? (
                        <span key={item} className="px-1 text-muted-foreground">
                            {item}
                        </span>
                    ) : (
                        <Button
                            key={item}
                            onClick={() => setCurrentPage(item)}
                            className={cn(
                                'flex h-7 w-7 items-center justify-center rounded-md p-0 cursor-pointer',
                                item === currentPage
                                    ? 'bg-navy text-white hover:bg-navy-dark'
                                    : 'border border-border bg-card font-medium text-muted-foreground hover:bg-search',
                            )}
                        >
                            {item}
                        </Button>
                    ),
                )}

                <span className="ml-1 cursor-pointer font-medium text-support hover:underline">
                    Next
                </span>
            </div>

            <div className="flex items-center gap-1.5 sm:ml-4">
                <span className="text-muted-foreground">Page</span>
                <Select
                    value={String(currentPage)}
                    onValueChange={(value) => setCurrentPage(Number(value))}
                >
                    <SelectTrigger className="h-auto gap-1 rounded border border-border bg-card px-2 py-0.5 text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {Array.from(
                            { length: 10 },
                            (_, index) => index + 1,
                        ).map((page) => (
                            <SelectItem key={page} value={String(page)}>
                                {page}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <span className="text-muted-foreground">of 10</span>
            </div>
        </div>
    );
}
