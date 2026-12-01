import { ChevronRight } from 'lucide-react';

export type LibrarianTransaction = {
    borrower: string;
    studentId: string;
    material: string;
    activity: 'Borrowed' | 'Returned';
    date: string;
};

type RecentTransactionsProps = {
    transactions: LibrarianTransaction[];
};

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
    return (
        <section className="flex min-h-[460px] flex-col rounded-xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.06)] lg:col-span-8">
            {/* Card Header */}
            <div className="mb-4 flex items-start justify-between">
                <div>
                    <h2 className="text-[17px] leading-snug font-bold text-[#0B2244]">
                        Recent transactions
                    </h2>
                    <p className="text-[11px] text-gray-400">
                        Latest borrowing and return activity
                    </p>
                </div>

                <button
                    type="button"
                    className="flex cursor-pointer items-center gap-1 pt-1 text-[11px] font-semibold text-[#1D3B6B] hover:text-[#092550]"
                >
                    <span>View all</span>
                    <ChevronRight className="h-4 w-4 stroke-[2]" />
                </button>
            </div>

            {/* Transactions Table */}
            <div className="w-full overflow-x-auto">
                <div className="min-w-[560px]">
                    {/* Table Header Bar */}
                    <div className="grid grid-cols-12 border-y border-gray-100 bg-[#F7F8FA] px-4 py-2.5 text-[9px] font-bold tracking-wider text-gray-400 uppercase">
                        <div className="col-span-3">BORROWER</div>
                        <div className="col-span-5">MATERIAL</div>
                        <div className="col-span-2 text-center">ACTIVITY</div>
                        <div className="col-span-2 text-right">DATE</div>
                    </div>

                    {/* Table Body Rows */}
                    <div className="divide-y divide-gray-100 border-b border-gray-100">
                        {transactions.map((tx, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-12 items-center px-4 py-3 transition-colors hover:bg-gray-50/60"
                            >
                                {/* Borrower Column */}
                                <div className="col-span-3 pr-2">
                                    <div className="text-[11px] leading-tight font-semibold text-[#1D3B6B]">
                                        {tx.borrower}
                                    </div>
                                    <div className="mt-0.5 text-[9px] text-gray-400">
                                        {tx.studentId}
                                    </div>
                                </div>

                                {/* Material Column */}
                                <div className="col-span-5 pr-2">
                                    <div className="text-[11px] leading-snug font-medium text-[#1D3B6B]">
                                        {tx.material}
                                    </div>
                                </div>

                                {/* Activity Badge Column */}
                                <div className="col-span-2 flex justify-center">
                                    {tx.activity === 'Borrowed' ? (
                                        <span className="rounded-full bg-[#E5E9F0] px-3 py-1 text-[9px] font-semibold text-[#3B4E6B]">
                                            Borrowed
                                        </span>
                                    ) : (
                                        <span className="rounded-full bg-[#DDF5E7] px-3 py-1 text-[9px] font-semibold text-[#177A46]">
                                            Returned
                                        </span>
                                    )}
                                </div>

                                {/* Date Column */}
                                <div className="col-span-2 text-right">
                                    <span className="text-[10px] font-medium text-[#1D3B6B]">
                                        {tx.date}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Clean white space filling the rest of the card height */}
            <div className="flex-1" />
        </section>
    );
}
