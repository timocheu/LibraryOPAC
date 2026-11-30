import { Save } from 'lucide-react';

export function MaterialFormActions({
    processing,
    onCancel,
}: {
    processing: boolean;
    onCancel: () => void;
}) {
    return (
        <div className="ils-actions">
            <button
                className="ils-cancel"
                type="button"
                onClick={onCancel}
                disabled={processing}
            >
                Cancel
            </button>
            <button className="ils-save" type="submit" disabled={processing}>
                <Save aria-hidden="true" />
                {processing ? 'Saving...' : 'Save material'}
            </button>
        </div>
    );
}
