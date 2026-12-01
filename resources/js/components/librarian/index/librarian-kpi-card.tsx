import type { LucideIcon } from 'lucide-react';

type LibrarianKpiCardProps = {
    label: string;
    value: string;
    subtext: string;
    icon: LucideIcon;
    elevated?: boolean;
};

export function LibrarianKpiCard({
    label,
    value,
    subtext,
    icon,
    elevated = false,
}: LibrarianKpiCardProps) {
    const CardIcon = icon;

    return (
        <div
            className={`relative overflow-hidden rounded-xl border-l-[5px] border-[#092550] bg-white p-5 ${
                elevated
                    ? '-translate-y-[2px] shadow-[0_4px_12px_rgba(0,0,0,0.07)]'
                    : 'shadow-[0_2px_8px_rgba(0,0,0,0.06)]'
            }`}
        >
            <div className="flex items-start justify-between">
                <span className="pt-1 text-[10px] font-bold tracking-wider text-gray-500 uppercase">
                    {label}
                </span>
                <CardIcon className="h-6 w-6 shrink-0 stroke-[1.9] text-[#092550]" />
            </div>

            <div className="my-2 text-[26px] leading-none font-extrabold tracking-tight text-[#0B2244]">
                {value}
            </div>

            <p className="text-[10px] text-gray-400">{subtext}</p>
        </div>
    );
}
