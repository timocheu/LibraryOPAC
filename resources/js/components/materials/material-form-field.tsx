import { cn } from '@/lib/utils';
import type { MaterialFormOption } from '@/types';

type MaterialFormFieldProps = {
    label: string;
    name: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
    required?: boolean;
    type?: string;
    options?: MaterialFormOption[];
    multiline?: boolean;
    className?: string;
};

export function MaterialFormField({
    label,
    name,
    value,
    onChange,
    placeholder,
    error,
    required = false,
    type = 'text',
    options,
    multiline = false,
    className,
}: MaterialFormFieldProps) {
    const errorId = error ? `${name}-error` : undefined;
    const controlProps = {
        id: name,
        name,
        required,
        'aria-invalid': Boolean(error),
        'aria-describedby': errorId,
    };

    return (
        <label className={cn('ils-field', className)} htmlFor={name}>
            <span>
                {label}
                {required && ' *'}
            </span>

            {options ? (
                <select
                    {...controlProps}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                >
                    <option value="" disabled>
                        {placeholder ?? 'Select an option'}
                    </option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            ) : multiline ? (
                <textarea
                    {...controlProps}
                    value={value}
                    placeholder={placeholder}
                    onChange={(event) => onChange(event.target.value)}
                />
            ) : (
                <input
                    {...controlProps}
                    type={type}
                    value={value}
                    placeholder={placeholder}
                    onChange={(event) => onChange(event.target.value)}
                />
            )}

            {error && (
                <small id={errorId} className="ils-field-error">
                    {error}
                </small>
            )}
        </label>
    );
}
