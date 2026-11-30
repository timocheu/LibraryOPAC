import { Plus, X } from 'lucide-react';
import { MaterialFormField } from '@/components/materials/material-form-field';
import type { MaterialAuthorEntry, MaterialFormOption } from '@/types';

export function MaterialAuthorFields({
    authors,
    options,
    onChange,
    errors = {},
}: {
    authors: MaterialAuthorEntry[];
    options: MaterialFormOption[];
    onChange: (authors: MaterialAuthorEntry[]) => void;
    errors?: Partial<Record<string, string>>;
}) {
    function updateAuthor(index: number, patch: Partial<MaterialAuthorEntry>) {
        onChange(
            authors.map((author, authorIndex) =>
                authorIndex === index ? { ...author, ...patch } : author,
            ),
        );
    }

    function addAuthor() {
        onChange([...authors, { type: '', name: '' }]);
    }

    function removeAuthor(index: number) {
        onChange(authors.filter((_, authorIndex) => authorIndex !== index));
    }

    return (
        <div className="ils-author-list ils-wide">
            {authors.map((author, index) => (
                <div className="ils-author-row" key={index}>
                    <MaterialFormField
                        label={index === 0 ? 'Author type' : 'Type'}
                        placeholder="Select author type"
                        required
                        name={`authors.${index}.type`}
                        value={author.type}
                        onChange={(value) =>
                            updateAuthor(index, { type: value })
                        }
                        options={options}
                        error={errors[`authors.${index}.type`]}
                    />
                    <MaterialFormField
                        label={index === 0 ? 'Author name' : 'Name'}
                        placeholder="Surname, first name or organization"
                        required
                        name={`authors.${index}.name`}
                        value={author.name}
                        onChange={(value) =>
                            updateAuthor(index, { name: value })
                        }
                        error={errors[`authors.${index}.name`]}
                    />
                    {authors.length > 1 && (
                        <button
                            className="ils-author-remove"
                            type="button"
                            onClick={() => removeAuthor(index)}
                            aria-label={`Remove author ${index + 1}`}
                            title="Remove author"
                        >
                            <X aria-hidden="true" />
                        </button>
                    )}
                </div>
            ))}

            <button
                className="ils-author-add"
                type="button"
                onClick={addAuthor}
            >
                <Plus aria-hidden="true" />
                Add another author
            </button>
        </div>
    );
}
