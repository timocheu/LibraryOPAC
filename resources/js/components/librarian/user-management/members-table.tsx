import { Eye, Pencil, Search } from 'lucide-react';

export type MemberRecord = {
    id: number;
    fullName: string;
    subtext: string;
    idNumber: string;
    type: string;
};

type MembersTableProps = {
    members: MemberRecord[];
    searchQuery: string;
    onSearchChange: (value: string) => void;
    onView?: (member: MemberRecord) => void;
    onEdit?: (member: MemberRecord) => void;
};

export function MembersTable({
    members,
    searchQuery,
    onSearchChange,
    onView,
    onEdit,
}: MembersTableProps) {
    return (
        <section className="flex min-h-[480px] flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
            <div className="flex flex-col justify-between gap-3 px-6 pt-5 pb-3.5 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-[18px] leading-snug font-bold text-[#0B2244]">
                        Members
                    </h2>
                    <p className="mt-0.5 text-[11px] text-gray-500">
                        Sample records shown
                    </p>
                </div>

                <div className="flex w-[220px] items-center gap-2 rounded-md bg-[#F1F3F6] px-4 py-2 sm:w-[280px]">
                    <Search className="h-4 w-4 shrink-0 text-gray-500" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder="Search members..."
                        className="w-full cursor-text border-none bg-transparent text-[12px] text-[#0B2244] placeholder-gray-500 outline-none"
                    />
                </div>
            </div>

            <div className="w-full overflow-x-auto">
                <div className="min-w-[600px]">
                    <div className="flex items-center border-y border-gray-100 bg-[#F7F8FA] px-6 py-2.5 text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                        <div className="w-[38%]">Full name</div>
                        <div className="w-[22%]">ID number</div>
                        <div className="w-[28%]">Type</div>
                        <div className="w-[12%] text-right">Actions</div>
                    </div>

                    <div className="divide-y divide-gray-100 border-b border-gray-100">
                        {members.map((member) => (
                            <div
                                key={member.id}
                                className="flex items-center px-6 py-3 transition-colors hover:bg-[#F7F8FA]"
                            >
                                <div className="w-[38%] pr-4">
                                    <div className="text-[11.5px] leading-snug font-medium text-[#0B2244]">
                                        {member.fullName}
                                    </div>
                                    <div className="mt-0.5 text-[9.5px] text-gray-400">
                                        {member.subtext}
                                    </div>
                                </div>

                                <div className="w-[22%] text-[11px] font-medium text-[#1D3B6B]">
                                    {member.idNumber}
                                </div>

                                <div className="w-[28%] text-[11px] font-medium text-[#1D3B6B]">
                                    {member.type}
                                </div>

                                <div className="flex w-[12%] items-center justify-end gap-1">
                                    <button
                                        type="button"
                                        aria-label={`View ${member.fullName}`}
                                        title="View"
                                        onClick={() => onView?.(member)}
                                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[#1D3B6B] transition-colors hover:bg-[#092550]/10"
                                    >
                                        <Eye className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label={`Edit ${member.fullName}`}
                                        title="Edit"
                                        onClick={() => onEdit?.(member)}
                                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[#1D3B6B] transition-colors hover:bg-[#092550]/10"
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}

                        {members.length === 0 && (
                            <div className="px-6 py-10 text-center text-[11px] text-gray-400">
                                No members found.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex-1" />
        </section>
    );
}
