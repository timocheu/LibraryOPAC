import { Upload } from 'lucide-react';
import { useRef, useState } from 'react';

export function MaterialFileUpload({
    onChange,
    error,
}: {
    onChange: (file: File | null) => void;
    error?: string;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [fileName, setFileName] = useState('Choose a file');
    const errorId = error ? 'file-error' : undefined;

    function selectFile(file: File | null) {
        setFileName(file?.name ?? 'Choose a file');
        onChange(file);
    }

    return (
        <label className="ils-field">
            <span>File upload</span>
            <input
                ref={inputRef}
                id="file"
                className="ils-visually-hidden"
                type="file"
                name="file"
                aria-describedby={errorId}
                onChange={(event) =>
                    selectFile(event.target.files?.[0] ?? null)
                }
            />
            <button
                className="ils-file-button"
                type="button"
                onClick={() => inputRef.current?.click()}
            >
                <Upload aria-hidden="true" />
                <span>{fileName}</span>
            </button>
            {error && (
                <small id={errorId} className="ils-field-error">
                    {error}
                </small>
            )}
        </label>
    );
}
