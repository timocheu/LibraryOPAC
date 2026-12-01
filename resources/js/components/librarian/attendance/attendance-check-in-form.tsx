import { Check, Search } from 'lucide-react';
import type { ChangeEventHandler, FormEventHandler } from 'react';

type AttendanceCheckInFormProps = {
    studentId: string;
    firstName: string;
    lastName: string;
    selectedPurpose: string;
    purposeOptions: string[];
    onStudentIdChange: ChangeEventHandler<HTMLInputElement>;
    onFirstNameChange: ChangeEventHandler<HTMLInputElement>;
    onLastNameChange: ChangeEventHandler<HTMLInputElement>;
    onPurposeChange: (purpose: string) => void;
    onSubmit: FormEventHandler<HTMLFormElement>;
};

export function AttendanceCheckInForm({
    studentId,
    firstName,
    lastName,
    selectedPurpose,
    purposeOptions,
    onStudentIdChange,
    onFirstNameChange,
    onLastNameChange,
    onPurposeChange,
    onSubmit,
}: AttendanceCheckInFormProps) {
    return (
        <section className="flex min-h-[460px] flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] lg:col-span-6">
            <div className="bg-[#092550] px-6 py-5 text-white">
                <p className="mb-1 text-[11px] text-[#DCE4F0]">
                    Real-time attendance
                </p>
                <div className="mb-2 text-[34px] leading-none font-bold tracking-tight">
                    6:24:09 PM
                </div>
                <p className="text-[12px] font-medium text-[#FBB02D]">
                    Tuesday, September 29, 2026
                </p>
            </div>

            <form
                onSubmit={onSubmit}
                className="flex flex-1 flex-col gap-5 p-6"
            >
                <div>
                    <label className="mb-2 block text-[10px] font-bold tracking-wider text-[#1D3B6B] uppercase">
                        Student or employee ID
                    </label>
                    <div className="relative">
                        <Search className="absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={studentId}
                            onChange={onStudentIdChange}
                            placeholder="Enter ID number"
                            className="w-full rounded-md border border-gray-300 bg-white py-2.5 pr-3.5 pl-11 text-[12px] text-[#0B2244] placeholder-gray-400 outline-none focus:border-[#092550]"
                        />
                    </div>
                    <p className="mt-1.5 text-[10px] text-gray-400">
                        Learner information appears automatically when a
                        registered ID is found.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="mb-1.5 block text-[10px] font-bold tracking-wider text-[#1D3B6B] uppercase">
                            First name
                            <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            required
                            value={firstName}
                            onChange={onFirstNameChange}
                            placeholder="First name"
                            className="w-full rounded-md border border-gray-300 bg-white px-3.5 py-2 text-[12px] text-[#0B2244] placeholder-gray-400 outline-none focus:border-[#092550]"
                        />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-[10px] font-bold tracking-wider text-[#1D3B6B] uppercase">
                            Last name<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            required
                            value={lastName}
                            onChange={onLastNameChange}
                            placeholder="Last name"
                            className="w-full rounded-md border border-gray-300 bg-white px-3.5 py-2 text-[12px] text-[#0B2244] placeholder-gray-400 outline-none focus:border-[#092550]"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-2.5 block text-[10px] font-bold tracking-wider text-[#1D3B6B] uppercase">
                        Purpose of visit
                    </label>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                        {purposeOptions.map((purpose) => {
                            const isSelected = selectedPurpose === purpose;

                            return (
                                <button
                                    key={purpose}
                                    type="button"
                                    onClick={() => onPurposeChange(purpose)}
                                    className={`flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2 text-left text-[11px] font-semibold transition-colors ${
                                        isSelected
                                            ? 'border-[#092550] bg-[#092550] text-white'
                                            : 'border-gray-300 bg-white text-[#1D3B6B] hover:bg-[#F3F5F8]'
                                    }`}
                                >
                                    <span
                                        className={`h-2 w-2 shrink-0 rounded-full ${
                                            isSelected
                                                ? 'bg-[#FBB02D]'
                                                : 'bg-gray-400'
                                        }`}
                                    />
                                    <span>{purpose}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="pt-1">
                    <button
                        type="submit"
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#FBB02D] px-5 py-3 text-[12px] font-bold text-[#092550] shadow-xs transition-colors hover:bg-[#f0a520]"
                    >
                        <Check className="h-4 w-4 stroke-[2.5]" />
                        <span>Record attendance</span>
                    </button>
                </div>
            </form>
        </section>
    );
}
