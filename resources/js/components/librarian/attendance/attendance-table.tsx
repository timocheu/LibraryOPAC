export type AttendanceEntry = {
    id: number;
    learner: string;
    studentId: string;
    purpose: string;
    timeIn: string;
};

type AttendanceTableProps = {
    entries: AttendanceEntry[];
    totalVisits: number;
    currentlyInLibrary: number;
};

export function AttendanceTable({
    entries,
    totalVisits,
    currentlyInLibrary,
}: AttendanceTableProps) {
    return (
        <section className="flex min-h-[460px] flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] lg:col-span-6">
            <div className="h-[5px] w-full bg-[#092550]" />

            <div className="px-6 pt-5 pb-4">
                <h2 className="text-[17px] leading-snug font-bold text-[#0B2244]">
                    Today's attendance
                </h2>
                <p className="mt-1 text-[11px] text-gray-500">
                    {totalVisits} total visits · {currentlyInLibrary} students
                    currently in the library
                </p>
            </div>

            <div className="w-full overflow-x-auto">
                <div className="min-w-[560px]">
                    <div className="grid grid-cols-12 border-y border-gray-100 bg-[#F7F8FA] px-6 py-2.5 text-[9px] font-bold tracking-wider text-gray-400 uppercase">
                        <div className="col-span-4">LEARNER</div>
                        <div className="col-span-3">ID</div>
                        <div className="col-span-3">PURPOSE</div>
                        <div className="col-span-2 text-right">TIME-IN</div>
                    </div>

                    <div className="divide-y divide-gray-100 border-b border-gray-100">
                        {entries.map((entry) => (
                            <div
                                key={entry.id}
                                className="grid grid-cols-12 items-center px-6 py-3 text-[11px]"
                            >
                                <div className="col-span-4 truncate pr-2 font-semibold text-[#1D3B6B]">
                                    {entry.learner}
                                </div>
                                <div className="col-span-3 text-gray-500">
                                    {entry.studentId}
                                </div>
                                <div className="col-span-3 font-medium text-[#1D3B6B]">
                                    {entry.purpose}
                                </div>
                                <div className="col-span-2 text-right text-gray-400">
                                    {entry.timeIn}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex-1" />
        </section>
    );
}
