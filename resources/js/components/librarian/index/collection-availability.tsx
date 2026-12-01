type CollectionAvailabilityItem = {
    label: string;
    count: string;
    color: string;
    widthPercent: string;
};

type CollectionAvailabilityProps = {
    items: CollectionAvailabilityItem[];
};

export function CollectionAvailability({ items }: CollectionAvailabilityProps) {
    return (
        <section className="flex min-h-[460px] flex-col rounded-xl bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.06)] lg:col-span-4">
            {/* Card Header */}
            <div className="mb-6">
                <h2 className="text-[17px] leading-snug font-bold text-[#0B2244]">
                    Collection availability
                </h2>
                <p className="text-[11px] text-gray-400">
                    Current catalog status
                </p>
            </div>

            {/* Progress Bars Stack */}
            <div className="space-y-5">
                {items.map((item) => (
                    <div key={item.label}>
                        <div className="mb-2 flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-[#1D3B6B]">
                                {item.label}
                            </span>
                            <span className="text-[12px] font-bold text-[#0B2244]">
                                {item.count}
                            </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#E6E9EF]">
                            <div
                                className={`${item.color} h-full rounded-full transition-all duration-300`}
                                style={{ width: item.widthPercent }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
