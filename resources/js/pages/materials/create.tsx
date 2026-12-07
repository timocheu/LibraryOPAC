import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { MaterialAuthorFields } from '@/components/materials/material-author-fields';
import { MaterialBorrowableToggle } from '@/components/materials/material-borrowable-toggle';
import { MaterialFormActions } from '@/components/materials/material-form-actions';
import { MaterialFormField } from '@/components/materials/material-form-field';
import { MaterialFormSection } from '@/components/materials/material-form-section';
import { MaterialPictureUpload } from '@/components/materials/material-picture-upload';
import {
    create as createMaterial,
    index as materialsIndex,
    store,
} from '@/routes/materials';
import type {
    MaterialCreateProps,
    MaterialFilterOption,
    MaterialFormData,
    MaterialFormOption,
} from '@/types';

const toOptions = (values: string[]): MaterialFormOption[] =>
    values.map((value) => ({ value, label: value }));

const lookupOptions = (lookups: MaterialFilterOption[]): MaterialFormOption[] =>
    lookups.map((lookup) => ({
        value: String(lookup.id),
        label: lookup.name,
    }));

const authorTypeOptions = toOptions(['Personal', 'Corporate']);

function singularTypeLabel(name: string): string {
    if (name.endsWith('s')) {
        return name.slice(0, -1);
    }

    return name;
}

function pluralizeTypeName(name: string): string {
    if (name.endsWith('s')) {
        return name;
    }

    return `${name}s`;
}

export default function CreateMaterial({
    types,
    categories,
    locations,
    statuses,
    selectedType,
}: MaterialCreateProps) {
    const { data, setData, post, processing, errors, reset } =
        useForm<MaterialFormData>({
            material_type_id: selectedType ? String(selectedType.id) : '',
            category_id: '',
            title: '',
            description: '',
            authors: [{ type: '', name: '' }],
            editor: '',
            edition: '',
            year_published: '',
            publishing_company: '',
            place_of_publication: '',
            series: '',
            subject: '',
            isbn: '',
            page_count: '',
            picture: null,
            accession_no: '',
            call_no: '',
            location_id: '',
            shelf_no: '',
            status_id: '',
            is_borrowable: true,
        });

    const backHref = selectedType
        ? materialsIndex({ query: { type: selectedType.name } })
        : materialsIndex();
    const pageTitle = selectedType
        ? `Add ${singularTypeLabel(selectedType.name)}`
        : 'Add new material';
    const intro = selectedType
        ? `Create a complete catalog and copy record for ${selectedType.name.toLowerCase()}.`
        : 'Create a complete catalog and copy record.';

    function saveMaterial(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        post(store.url(), {
            forceFormData: true,
            preserveScroll: true,
        });
    }

    function resetForm() {
        reset();
        toast('Changes cleared');
    }

    return (
        <div className="ils-app-shell">
            <Head title={pageTitle} />

            <div className="ils-page">
                <main className="ils-main">
                    <Link className="ils-back-link" href={backHref}>
                        <ArrowLeft aria-hidden="true" />
                        Back to materials
                    </Link>
                    <h1>{pageTitle}</h1>
                    <p className="ils-intro">{intro}</p>

                    <form className="ils-form" onSubmit={saveMaterial}>
                        <MaterialFormSection
                            number="1"
                            title="Material classification"
                            description={
                                selectedType
                                    ? 'Material type is preselected for this tab. Choose a catalog category.'
                                    : 'Select the material type and catalog category.'
                            }
                        >
                            <div className="ils-form-grid ils-classification-grid">
                                {selectedType ? (
                                    <div className="ils-field">
                                        <span>Material Type *</span>
                                        <input
                                            type="hidden"
                                            name="material_type_id"
                                            value={data.material_type_id}
                                        />
                                        <input
                                            id="material_type_id"
                                            value={selectedType.name}
                                            readOnly
                                            aria-readonly="true"
                                            className="cursor-not-allowed"
                                        />
                                        {errors.material_type_id && (
                                            <small className="ils-field-error">
                                                {errors.material_type_id}
                                            </small>
                                        )}
                                    </div>
                                ) : (
                                    <MaterialFormField
                                        label="Material Type"
                                        placeholder="Select material type"
                                        required
                                        name="material_type_id"
                                        value={data.material_type_id}
                                        onChange={(value) =>
                                            setData('material_type_id', value)
                                        }
                                        options={lookupOptions(types)}
                                        error={errors.material_type_id}
                                    />
                                )}
                                <MaterialFormField
                                    label="Category"
                                    placeholder="Select category"
                                    required
                                    name="category_id"
                                    value={data.category_id}
                                    onChange={(value) =>
                                        setData('category_id', value)
                                    }
                                    options={lookupOptions(categories)}
                                    error={errors.category_id}
                                />
                            </div>
                        </MaterialFormSection>

                        <MaterialFormSection
                            number="2"
                            title="Material details"
                            description="Descriptive information about the material."
                        >
                            <div className="ils-form-grid ils-details-grid">
                                <MaterialFormField
                                    className="ils-wide"
                                    label="Title"
                                    placeholder="Enter material title"
                                    required
                                    name="title"
                                    value={data.title}
                                    onChange={(value) =>
                                        setData('title', value)
                                    }
                                    error={errors.title}
                                />
                                <MaterialFormField
                                    className="ils-wide"
                                    label="Description"
                                    placeholder="Physical or resource description"
                                    multiline
                                    name="description"
                                    value={data.description}
                                    onChange={(value) =>
                                        setData('description', value)
                                    }
                                    error={errors.description}
                                />
                                <MaterialAuthorFields
                                    authors={data.authors}
                                    options={authorTypeOptions}
                                    onChange={(authors) =>
                                        setData('authors', authors)
                                    }
                                    errors={errors}
                                />
                                <MaterialFormField
                                    label="Editor"
                                    placeholder="Editor name, if no author"
                                    name="editor"
                                    value={data.editor}
                                    onChange={(value) =>
                                        setData('editor', value)
                                    }
                                    error={errors.editor}
                                />
                                <MaterialFormField
                                    label="Edition"
                                    placeholder="e.g 3rd edition"
                                    name="edition"
                                    value={data.edition}
                                    onChange={(value) =>
                                        setData('edition', value)
                                    }
                                    error={errors.edition}
                                />
                                <MaterialFormField
                                    label="Publication year"
                                    type="number"
                                    placeholder="2026"
                                    name="year_published"
                                    value={data.year_published}
                                    onChange={(value) =>
                                        setData('year_published', value)
                                    }
                                    error={errors.year_published}
                                />
                                <MaterialFormField
                                    label="Publication company"
                                    placeholder="Publisher name"
                                    name="publishing_company"
                                    value={data.publishing_company}
                                    onChange={(value) =>
                                        setData('publishing_company', value)
                                    }
                                    error={errors.publishing_company}
                                />
                                <MaterialFormField
                                    label="Place of publication"
                                    placeholder="e.g. Cebu City"
                                    name="place_of_publication"
                                    value={data.place_of_publication}
                                    onChange={(value) =>
                                        setData('place_of_publication', value)
                                    }
                                    error={errors.place_of_publication}
                                />
                                <MaterialFormField
                                    label="Series"
                                    placeholder="Series title"
                                    name="series"
                                    value={data.series}
                                    onChange={(value) =>
                                        setData('series', value)
                                    }
                                    error={errors.series}
                                />
                                <MaterialFormField
                                    className="ils-wide"
                                    label="Subject"
                                    placeholder="Separate multiple subjects with commas"
                                    name="subject"
                                    value={data.subject}
                                    onChange={(value) =>
                                        setData('subject', value)
                                    }
                                    error={errors.subject}
                                />
                                <MaterialFormField
                                    label="ISBN"
                                    placeholder="978-971-0000-00-0"
                                    name="isbn"
                                    value={data.isbn}
                                    onChange={(value) => setData('isbn', value)}
                                    error={errors.isbn}
                                />
                                <MaterialFormField
                                    label="Number of Pages"
                                    placeholder="0"
                                    type="number"
                                    name="page_count"
                                    value={data.page_count}
                                    onChange={(value) =>
                                        setData('page_count', value)
                                    }
                                    error={errors.page_count}
                                />
                                <MaterialPictureUpload
                                    className="ils-wide"
                                    onChange={(file) =>
                                        setData('picture', file)
                                    }
                                    error={errors.picture}
                                />
                            </div>
                        </MaterialFormSection>

                        <MaterialFormSection
                            number="3"
                            title="Material Status"
                            description="Where the item is kept and how it may be used."
                        >
                            <div className="ils-form-grid ils-status-grid">
                                <MaterialFormField
                                    label="Accession number"
                                    placeholder="MOH-2026-0001"
                                    required
                                    name="accession_no"
                                    value={data.accession_no}
                                    onChange={(value) =>
                                        setData('accession_no', value)
                                    }
                                    error={errors.accession_no}
                                />
                                <MaterialFormField
                                    label="Call number"
                                    placeholder="e.g. TX652 .R49 2026"
                                    required
                                    name="call_no"
                                    value={data.call_no}
                                    onChange={(value) =>
                                        setData('call_no', value)
                                    }
                                    error={errors.call_no}
                                />
                                <MaterialFormField
                                    label="Location"
                                    placeholder="Select location"
                                    required
                                    name="location_id"
                                    value={data.location_id}
                                    onChange={(value) =>
                                        setData('location_id', value)
                                    }
                                    options={lookupOptions(locations)}
                                    error={errors.location_id}
                                />
                                <MaterialFormField
                                    label="Shelf number"
                                    placeholder="e.g. C-04"
                                    name="shelf_no"
                                    value={data.shelf_no}
                                    onChange={(value) =>
                                        setData('shelf_no', value)
                                    }
                                    error={errors.shelf_no}
                                />
                                <MaterialFormField
                                    label="Status"
                                    placeholder="Select status"
                                    required
                                    name="status_id"
                                    value={data.status_id}
                                    onChange={(value) =>
                                        setData('status_id', value)
                                    }
                                    options={lookupOptions(statuses)}
                                    error={errors.status_id}
                                />
                            </div>
                            <MaterialBorrowableToggle
                                checked={data.is_borrowable}
                                onChange={(checked) =>
                                    setData('is_borrowable', checked)
                                }
                            />
                        </MaterialFormSection>

                        <MaterialFormActions
                            processing={processing}
                            onCancel={resetForm}
                        />
                    </form>
                </main>
            </div>
        </div>
    );
}

CreateMaterial.layout = {
    breadcrumbs: [
        {
            title: 'Material',
            href: materialsIndex(),
        },
        {
            title: 'Add material',
            href: createMaterial(),
        },
    ],
};
