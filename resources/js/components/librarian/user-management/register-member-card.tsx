import { ChevronDown } from 'lucide-react';
import type { ChangeEventHandler, FormEventHandler } from 'react';

type RegisterMemberCardProps = {
    idNumber: string;
    fullName: string;
    memberType: string;
    memberTypeOptions: string[];
    onIdNumberChange: ChangeEventHandler<HTMLInputElement>;
    onFullNameChange: ChangeEventHandler<HTMLInputElement>;
    onMemberTypeChange: ChangeEventHandler<HTMLSelectElement>;
    onSubmit: FormEventHandler<HTMLFormElement>;
};

export function RegisterMemberCard({
    idNumber,
    fullName,
    memberType,
    memberTypeOptions,
    onIdNumberChange,
    onFullNameChange,
    onMemberTypeChange,
    onSubmit,
}: RegisterMemberCardProps) {
    return (
        <section className="mb-5 rounded-xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
            <div className="mb-4">
                <h2 className="text-[14px] leading-snug font-bold text-[#0B2244]">
                    Register member
                </h2>
                <p className="mt-0.5 text-[11px] text-gray-500">
                    Required: ID, full name, and member type
                </p>
            </div>

            <form
                onSubmit={onSubmit}
                className="flex flex-wrap items-end gap-4 sm:gap-6"
            >
                <div className="w-full sm:min-w-0 sm:flex-1">
                    <label
                        htmlFor="member-id-input"
                        className="mb-1.5 block text-[11.5px] font-semibold text-[#1D3B6B]"
                    >
                        ID number
                    </label>
                    <input
                        id="member-id-input"
                        type="text"
                        value={idNumber}
                        onChange={onIdNumberChange}
                        className="h-[36px] w-full rounded-md border border-gray-300 bg-[#F8F9FA] px-3 text-[12px] text-[#0B2244] shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] transition-colors outline-none focus:border-[#092550] focus:bg-white"
                    />
                </div>

                <div className="w-full sm:min-w-0 sm:flex-1">
                    <label
                        htmlFor="member-fullname-input"
                        className="mb-1.5 block text-[11.5px] font-semibold text-[#1D3B6B]"
                    >
                        Full Name
                    </label>
                    <input
                        id="member-fullname-input"
                        type="text"
                        value={fullName}
                        onChange={onFullNameChange}
                        className="h-[36px] w-full rounded-md border border-gray-300 bg-[#F8F9FA] px-3 text-[12px] text-[#0B2244] shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] transition-colors outline-none focus:border-[#092550] focus:bg-white"
                    />
                </div>

                <div className="w-full sm:w-[230px]">
                    <label
                        htmlFor="member-type-select"
                        className="mb-1.5 block text-[11.5px] font-semibold text-[#1D3B6B]"
                    >
                        Type
                    </label>
                    <div className="relative">
                        <select
                            id="member-type-select"
                            value={memberType}
                            onChange={onMemberTypeChange}
                            className="h-[36px] w-full cursor-pointer appearance-none rounded-md border border-gray-300 bg-white pr-9 pl-3 text-[13px] font-medium text-[#0B2244] outline-none focus:border-[#092550]"
                        >
                            {memberTypeOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 stroke-[2] text-[#092550]" />
                    </div>
                </div>

                <div>
                    <button
                        type="submit"
                        className="h-[36px] cursor-pointer rounded-md bg-[#FBB02D] px-6 text-[13px] font-bold text-[#092550] shadow-xs transition-colors hover:bg-[#f0a520]"
                    >
                        Register
                    </button>
                </div>
            </form>
        </section>
    );
}
