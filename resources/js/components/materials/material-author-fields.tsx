import { Plus, X } from 'lucide-react';
import { MaterialFormField } from '@/components/materials/material-form-field';
import type { MaterialAuthorEntry } from '@/types';

export function MaterialAuthorFields({
    authors,
    onChange,
    errors = {},
}: {
    authors: MaterialAuthorEntry[];
    onChange: (authors: MaterialAuthorEntry[]) => void;
    errors?: Partial<Record<string, string>>;
}) {
    function updateAuthor(index: number, name: string) {
        onChange(
            authors.map((author, authorIndex) =>
                authorIndex === index ? { ...author, name } : author,
            ),
        );
    }

    function addAuthor() {
        onChange([...authors, { name: '' }]);
    }

    function removeAuthor(index: number) {
        onChange(authors.filter((_, authorIndex) => authorIndex !== index));
    }

    return (
        <div className="ils-author-list ils-wide">
            {authors.length === 0 ? (
                <div className="rounded-md border border-dashed border-border/80 px-4 py-3 text-sm text-muted-foreground">
                    No authors added.{' '}
                    <button
                        type="button"
                        className="font-medium text-navy underline-offset-2 hover:underline"
                        onClick={addAuthor}
                    >
                        Add author
                    </button>
                </div>
            ) : (
                authors.map((author, index) => (
                    <div className="ils-author-row" key={index}>
                        <MaterialFormField
                            label={index === 0 ? 'Author' : `Author ${index + 1}`}
                            name={`authors.${index}.name`}
                            placeholder="Surname, Firstname"
                            value={author.name}
                            onChange={(value) => updateAuthor(index, value)}
                            error={errors[`authors.${index}.name`]}
                            className="mb-0 min-w-0 flex-1"
                        />

                        <button
                            type="button"
                            className="ils-icon-action"
                            onClick={() => removeAuthor(index)}
                            aria-label={`Remove author ${index + 1}`}
                        >
                            <X className="size-3.5" />
                        </button>
                    </div>
                ))
            )}

            <button
                type="button"
                className="ils-add-author"
                onClick={addAuthor}
            >
                <Plus className="size-3.5" />
                Add another author
            </button>
        </div>
    );
}
