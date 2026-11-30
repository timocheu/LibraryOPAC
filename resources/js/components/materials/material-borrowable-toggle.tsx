import { cn } from '@/lib/utils';

export function MaterialBorrowableToggle({
    checked,
    onChange,
}: {
    checked: boolean;
    onChange: (checked: boolean) => void;
}) {
    return (
        <div className="ils-borrow-row">
            <div>
                <strong>Is borrowable</strong>
                <span>Allow this item to leave the library.</span>
            </div>
            <button
                className={cn('ils-toggle', checked && 'on')}
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label="Is borrowable"
                onClick={() => onChange(!checked)}
            >
                <span aria-hidden="true" />
            </button>
        </div>
    );
}
