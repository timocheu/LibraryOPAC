import { Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function BrowseHeroBanner() {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <section className="w-full border-t-4 border-brand-amber bg-navy px-6 py-10 text-white">
            <div className="mx-auto max-w-6xl">
                <p className="mb-1 text-xs font-bold tracking-wider text-brand-amber uppercase">
                    Online Public Access Catalog
                </p>
                <h2 className="mb-2 text-3xl font-extrabold tracking-tight md:text-4xl">
                    Search the Library collection
                </h2>
                <p className="mb-6 text-xs text-white/80 md:text-sm">
                    Find books, periodicals, thesis, e-resources and
                    instructional media available at the Mary Our Help library.
                </p>

                <div className="flex max-w-4xl items-center gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Title, author, category, ISBN or call number..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-auto rounded-full border-0 bg-card py-3 pr-20 pl-11 text-xs text-navy shadow-md placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-brand-amber md:text-sm"
                        />
                        <span className="absolute top-1/2 right-4 hidden -translate-y-1/2 rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground sm:inline-block">
                            Ctrl + K
                        </span>
                    </div>
                    <Button className="h-auto rounded-full bg-brand-amber px-8 py-3 text-xs font-bold text-navy shadow-md hover:bg-brand-amber-dark md:text-sm">
                        Search
                    </Button>
                </div>
            </div>
        </section>
    );
}
