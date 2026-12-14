import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { MaterialAuthorFields } from '@/components/materials/material-author-fields';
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

const lookupOptions = (lookups: MaterialFilterOption[]): MaterialFormOption[] =>
    lookups.map((lookup) => ({
        value: String(lookup.id),
        label: lookup.name,
    }));

function singularTypeLabel(name: string): string {
    if (name.endsWith('s')) {
        return name.slice(0, -1);
    }

    return name;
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
            authors: [{ type: 'Personal', name: '' }],
            editor: '',
            edition: '',
            year_published: '',
            publishing_company: '',
            place_of_publication: '',
            series: '',
            subject: '',
            source_of_fund: '',
            isbn: '',
            issn: '',
            issue_number: '',
            volume_number: '',
            summary: '',
            page_count: '',
            picture: null,
            accession_no: '',
            call_no: '',
            location_id: '',
            status_id: '',
        });

    const selectedTypeName =
        selectedType?.name ??
        types.find((type) => String(type.id) === data.material_type_id)?.name ??
        '';
    const isBook = selectedTypeName.toLowerCase() === 'book';
    const isPeriodical =
        selectedTypeName.toLowerCase() === 'periodical reference';
    const isResearch = selectedTypeName.toLowerCase() === 'research';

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
                                    onChange={(value) => setData('title', value)}
                                    error={errors.title}
                                />
                                <MaterialFormField
                                    className="ils-wide"
                                    label={isResearch ? 'Abstract' : 'Description'}
                                    placeholder={isResearch ? 'Research abstract' : 'Physical or resource description'}
                                    multiline
                                    name={isResearch ? 'summary' : 'description'}
                                    value={isResearch ? data.summary : data.description}
                                    onChange={(value) =>
                                        setData(isResearch ? 'summary' : 'description', value)
                                    }
                                    error={isResearch ? errors.summary : errors.description}
                                />
                                <MaterialAuthorFields
                                    authors={data.authors}
                                    onChange={(authors) => setData('authors', authors)}
                                    errors={errors}
                                />

                                {!isResearch && (
                                    <>
                                        <MaterialFormField
                                            label="Editor"
                                            placeholder="Editor name, if no author"
                                            name="editor"
                                            value={data.editor}
                                            onChange={(value) => setData('editor', value)}
                                            error={errors.editor}
                                        />
                                        <MaterialFormField
                                            label="Edition"
                                            placeholder="e.g 3rd edition"
                                            name="edition"
                                            value={data.edition}
                                            onChange={(value) => setData('edition', value)}
                                            error={errors.edition}
                                        />
                                    </>
                                )}

                                <MaterialFormField
                                    label="Publication year"
                                    type="number"
                                    placeholder="2026"
                                    name="year_published"
                                    value={data.year_published}
                                    onChange={(value) => setData('year_published', value)}
                                    error={errors.year_published}
                                />

                                {!isResearch && (
                                    <>
                                        <MaterialFormField
                                            label="Publication company"
                                            placeholder="Publisher name"
                                            name="publishing_company"
                                            value={data.publishing_company}
                                            onChange={(value) => setData('publishing_company', value)}
                                            error={errors.publishing_company}
                                        />
                                        <MaterialFormField
                                            label="Place of publication"
                                            placeholder="e.g. Cebu City"
                                            name="place_of_publication"
                                            value={data.place_of_publication}
                                            onChange={(value) => setData('place_of_publication', value)}
                                            error={errors.place_of_publication}
                                        />
                                        <MaterialFormField
                                            label="Series"
                                            placeholder="Series title"
                                            name="series"
                                            value={data.series}
                                            onChange={(value) => setData('series', value)}
                                            error={errors.series}
                                        />
                                        <MaterialFormField
                                            className="ils-wide"
                                            label="Subject"
                                            placeholder="Separate multiple subjects with commas"
                                            name="subject"
                                            value={data.subject}
                                            onChange={(value) => setData('subject', value)}
                                            error={errors.subject}
                                        />
                                    </>
                                )}

                                <MaterialFormField
                                    label="Source of fund"
                                    placeholder="e.g. Donation, School fund"
                                    name="source_of_fund"
                                    value={data.source_of_fund}
                                    onChange={(value) => setData('source_of_fund', value)}
                                    error={errors.source_of_fund}
                                />

                                {isBook && (
                                    <MaterialFormField
                                        label="ISBN"
                                        placeholder="978-971-0000-00-0"
                                        name="isbn"
                                        value={data.isbn}
                                        onChange={(value) => setData('isbn', value)}
                                        error={errors.isbn}
                                    />
                                )}

                                {isPeriodical && (
                                    <>
                                        <MaterialFormField
                                            label="ISSN"
                                            placeholder="0000-0000"
                                            name="issn"
                                            value={data.issn}
                                            onChange={(value) => setData('issn', value)}
                                            error={errors.issn}
                                        />
                                        <MaterialFormField
                                            label="Issue"
                                            placeholder="Issue number"
                                            name="issue_number"
                                            value={data.issue_number}
                                            onChange={(value) => setData('issue_number', value)}
                                            error={errors.issue_number}
                                        />
                                        <MaterialFormField
                                            label="Volume"
                                            placeholder="Volume number"
                                            name="volume_number"
                                            value={data.volume_number}
                                            onChange={(value) => setData('volume_number', value)}
                                            error={errors.volume_number}
                                        />
                                    </>
                                )}

                                {!isResearch && (
                                    <MaterialFormField
                                        label="Number of Pages"
                                        placeholder="0"
                                        type="number"
                                        name="page_count"
                                        value={data.page_count}
                                        onChange={(value) => setData('page_count', value)}
                                        error={errors.page_count}
                                    />
                                )}

                                <MaterialPictureUpload
                                    className="ils-wide"
                                    onChange={(file) => setData('picture', file)}
                                    error={errors.picture}
                                />
                            </div>
                        </MaterialFormSection>

                        <MaterialFormSection
                            number="3"
                            title="Inventory details"
                            description="Copy and location information for circulation."
                        >
                            <div className="ils-form-grid">
                                <MaterialFormField
                                    label="Accession number"
                                    placeholder="e.g. B-2026-0001"
                                    required
                                    name="accession_no"
                                    value={data.accession_no}
                                    onChange={(value) => setData('accession_no', value)}
                                    error={errors.accession_no}
                                />
                                <MaterialFormField
                                    label="Call number"
                                    placeholder="e.g. 370.15 L94 2024"
                                    required
                                    name="call_no"
                                    value={data.call_no}
                                    onChange={(value) => setData('call_no', value)}
                                    error={errors.call_no}
                                />
                                <MaterialFormField
                                    label="Location"
                                    placeholder="Select location"
                                    required
                                    name="location_id"
                                    value={data.location_id}
                                    onChange={(value) => setData('location_id', value)}
                                    options={lookupOptions(locations)}
                                    error={errors.location_id}
                                />
                                <MaterialFormField
                                    label="Status"
                                    placeholder="Select status"
                                    required
                                    name="status_id"
                                    value={data.status_id}
                                    onChange={(value) => setData('status_id', value)}
                                    options={lookupOptions(statuses)}
                                    error={errors.status_id}
                                />
                            </div>
                            <p className="mt-3 text-xs text-muted-foreground">
                                Borrowable is automatic: status <span className="font-medium">Available</span> means borrowable.
                            </p>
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
