import { Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { create } from '@/routes/materials';

export function MaterialsPageHeader() {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-navy">
                    Material
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Browse and manage the library catalog.
                </p>
            </div>

            <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={create()}>
                    <Plus />
                    Add Material
                </Link>
            </Button>
        </div>
    );
}
