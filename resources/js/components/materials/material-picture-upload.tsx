import { ImagePlus, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const acceptedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const acceptedFormats = 'JPG, PNG, WEBP, or GIF';

export function MaterialPictureUpload({
    onChange,
    error,
    currentUrl = null,
    className,
    label = 'Material picture',
}: {
    onChange: (file: File | null) => void;
    error?: string;
    currentUrl?: string | null;
    className?: string;
    label?: string;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const blobUrlRef = useRef<string | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(currentUrl);
    const [typeError, setTypeError] = useState<string | null>(null);
    const message = typeError ?? error;
    const errorId = message ? 'picture-error' : undefined;

    useEffect(() => {
        return () => revokeBlobUrl();
    }, []);

    function revokeBlobUrl() {
        if (blobUrlRef.current) {
            URL.revokeObjectURL(blobUrlRef.current);
            blobUrlRef.current = null;
        }
    }

    function resetSelection() {
        revokeBlobUrl();
        setFileName(null);
        setPreviewUrl(currentUrl);
        setTypeError(null);

        if (inputRef.current) {
            inputRef.current.value = '';
        }

        onChange(null);
    }

    function selectFile(file: File | null) {
        if (!file) {
            resetSelection();

            return;
        }

        if (!acceptedTypes.includes(file.type)) {
            resetSelection();
            setTypeError(`Please choose a ${acceptedFormats} image.`);

            return;
        }

        revokeBlobUrl();

        const objectUrl = URL.createObjectURL(file);
        blobUrlRef.current = objectUrl;

        setTypeError(null);
        setFileName(file.name);
        setPreviewUrl(objectUrl);
        onChange(file);
    }

    return (
        <div className={cn('ils-field', className)}>
            <span>{label}</span>
            <input
                ref={inputRef}
                id="picture"
                className="ils-visually-hidden"
                type="file"
                name="picture"
                accept="image/jpeg,image/png,image/webp,image/gif"
                aria-describedby={errorId}
                onChange={(event) =>
                    selectFile(event.target.files?.[0] ?? null)
                }
            />

            {previewUrl ? (
                <div className="flex flex-col gap-2">
                    <img
                        src={previewUrl}
                        alt="Material picture preview"
                        className="h-40 w-full max-w-xs rounded-md border border-border object-cover"
                    />
                    <div className="flex items-center gap-2">
                        <button
                            className="ils-file-button"
                            type="button"
                            onClick={() => inputRef.current?.click()}
                        >
                            <ImagePlus aria-hidden="true" />
                            <span>{fileName ?? 'Change picture'}</span>
                        </button>
                        <button
                            className="ils-author-remove"
                            type="button"
                            aria-label="Remove selected picture"
                            onClick={resetSelection}
                        >
                            <X aria-hidden="true" />
                        </button>
                    </div>
                </div>
            ) : (
                <button
                    className="ils-file-button"
                    type="button"
                    onClick={() => inputRef.current?.click()}
                >
                    <ImagePlus aria-hidden="true" />
                    <span>{fileName ?? 'Choose a picture'}</span>
                </button>
            )}

            <small className="text-muted-foreground">
                {acceptedFormats} only. Max 5 MB.
            </small>

            {message && (
                <small id={errorId} className="ils-field-error">
                    {message}
                </small>
            )}
        </div>
    );
}
