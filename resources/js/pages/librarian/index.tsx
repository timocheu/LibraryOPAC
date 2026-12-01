import { Head } from '@inertiajs/react';
import {
    BookOpen,
    CalendarCheck,
    CalendarClock,
    FileCheck2,
    FilePlus2,
} from 'lucide-react';
import {
    CollectionAvailability,
    LibrarianKpiCard,
    RecentTransactions,
} from '@/components/librarian';
import type { LibrarianTransaction } from '@/components/librarian';
import { librarian } from '@/routes';

const kpiCards = [
    {
        label: 'TOTAL MATERIALS',
        value: '12, 486',
        subtext: '+14 this month',
        icon: BookOpen,
    },
    {
        label: 'VISITS TODAY',
        value: '164',
        subtext: 'Peak hour: 1:00 PM',
        icon: CalendarCheck,
    },
    {
        label: 'ACTIVE LOANS',
        value: '318',
        subtext: '24 due today',
        icon: CalendarClock,
        elevated: true,
    },
    {
        label: 'RESERVATION',
        value: '27',
        subtext: '8 ready for pickup',
        icon: FileCheck2,
    },
];

const transactions: LibrarianTransaction[] = [
    {
        borrower: 'Andrea M. Santos',
        studentId: '24-103481',
        material: 'Professional Cooking for the Filipino Kitchen',
        activity: 'Borrowed',
        date: 'Sep 19, 2026',
    },
    {
        borrower: 'Jasmine R. Flores',
        studentId: '23-102945',
        material: 'Fundamentals of Bookkeeping',
        activity: 'Returned',
        date: 'Sep 19, 2026',
    },
];

const collectionAvailability = [
    {
        label: 'Available',
        count: '9,842',
        color: 'bg-[#10A352]',
        widthPercent: '78.8%',
    },
    {
        label: 'On loan',
        count: '2,203',
        color: 'bg-[#F5A623]',
        widthPercent: '22%',
    },
    {
        label: 'Reserved',
        count: '314',
        color: 'bg-[#1D3B6B]',
        widthPercent: '3.5%',
    },
    {
        label: 'Reference only',
        count: '127',
        color: 'bg-[#1D3B6B]',
        widthPercent: '2%',
    },
];

export default function Librarian() {
    return (
        <>
            <Head title="Librarian Dashboard" />
            <div className="min-h-full bg-[#F3F5F8] font-sans text-[#0B2244] antialiased selection:bg-[#FBB02D]/30">
                <main className="mx-auto w-full max-w-[1440px] flex-1 p-7">
                    <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <p className="text-[10px] font-bold tracking-wider text-[#1D3B6B] uppercase">
                                DASHBOARD OVERVIEW
                            </p>
                            <h1 className="text-[26px] leading-snug font-bold text-[#0B2244]">
                                Good Morning, Librarian
                            </h1>
                            <p className="mt-1 text-[11px] text-gray-500">
                                Here is today's library activity at a glance.
                            </p>
                        </div>

                        <div>
                            <button
                                type="button"
                                className="flex cursor-pointer items-center gap-2 rounded-md bg-[#FBB02D] px-5 py-3 text-[12px] font-bold text-[#092550] shadow-xs transition-colors hover:bg-[#f0a520]"
                            >
                                <FilePlus2 className="h-5 w-5 stroke-[2.2]" />
                                <span>Add new material</span>
                            </button>
                        </div>
                    </div>

                    <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {kpiCards.map((card) => (
                            <LibrarianKpiCard
                                key={card.label}
                                label={card.label}
                                value={card.value}
                                subtext={card.subtext}
                                icon={card.icon}
                                elevated={card.elevated}
                            />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
                        <RecentTransactions transactions={transactions} />
                        <CollectionAvailability
                            items={collectionAvailability}
                        />
                    </div>
                </main>
            </div>
        </>
    );
}

Librarian.layout = {
    breadcrumbs: [
        {
            title: 'Home',
            href: librarian(),
        },
    ],
};
