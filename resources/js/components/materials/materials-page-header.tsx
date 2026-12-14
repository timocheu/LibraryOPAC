import { Link } from '@inertiajs/react';
import { BookOpen, FileText, Newspaper, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { create } from '@/routes/materials';
import type { MaterialFilterOption } from '@/types';

const materialTypeOptions = [
    {
        name: 'Book',
        description: 'Textbooks, manuals, and references.',
        icon: BookOpen,
    },
    {
        name: 'Periodical Reference',
        description: 'Magazines, journals, and periodicals (ISSN).',
        icon: Newspaper,
    },
    {
        name: 'Research',
        description: 'Research papers with abstract and accession details.',
        icon: FileText,
    },
] as const;

export function MaterialsPageHeader({
    title,
    activeType,
}: {
    title: string;
    activeType: MaterialFilterOption | null;
}) {
    const createHref = activeType
        ? create({ query: { type: activeType.name } })
        : create();
    const actionLabel = activeType ? `Add ${activeType.name}` : 'Add Material';

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-navy">
                    {title}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    {activeType
                        ? `Browse and manage ${title.toLowerCase()} in the catalog.`
                        : 'Browse and manage the library catalog.'}
                </p>
            </div>

            {activeType ? (
                <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link href={createHref}>
                        <Plus />
                        {actionLabel}
                    </Link>
                </Button>
            ) : (
                <Dialog>
                    <DialogTrigger asChild>
                        <Button size="lg" className="w-full sm:w-auto">
                            <Plus />
                            {actionLabel}
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-xl">
                        <DialogHeader>
                            <DialogTitle>Add new material</DialogTitle>
                            <DialogDescription>
                                Select the type of material to add to the
                                catalog.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="grid gap-3">
                            {materialTypeOptions.map((option) => {
                                const Icon = option.icon;

                                return (
                                    <Link
                                        key={option.name}
                                        href={create({
                                            query: { type: option.name },
                                        })}
                                        className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-brand-amber/60 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy">
                                            <Icon className="size-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="font-semibold text-navy">
                                                {option.name}
                                            </p>
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                {option.description}
                                            </p>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    );
}
