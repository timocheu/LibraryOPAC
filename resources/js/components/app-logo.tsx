export default function AppLogo() {
    return (
        <>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#3C76BA] bg-white shadow-sm group-data-[collapsible=icon]:size-8!">
                <img
                    src="/images/maryourhelplogo.png"
                    alt="Mary Our Help Library"
                    className="h-10 w-10 object-contain group-data-[collapsible=icon]:size-7!"
                />
            </div>
            <div className="ml-3 grid flex-1 text-left text-[13px] leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate font-semibold text-white">
                    Mary Our Help Library
                </span>
            </div>
        </>
    );
}
