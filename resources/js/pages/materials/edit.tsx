import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { MaterialAuthorFields } from '@/components/materials/material-author-fields';
import { MaterialDeleteDialog } from '@/components/materials/material-delete-dialog';
import { MaterialFormActions } from '@/components/materials/material-form-actions';
import { MaterialFormField } from '@/components/materials/material-form-field';
import { MaterialFormSection } from '@/components/materials/material-form-section';
import { MaterialPictureUpload } from '@/components/materials/material-picture-upload';
import {
    index as materialsIndex,
    update as updateMaterial,
} from '@/routes/materials';
import type {
    MaterialEditData,
    MaterialEditProps,
    MaterialFilterOption,
    MaterialFormData,
    MaterialFormOption,
} from '@/types';

const lookupOptions = (lookups: MaterialFilterOption[]): MaterialFormOption[] =>
    lookups.map((lookup) => ({
        value: String(lookup.id),
        label: lookup.name,
    }));

function formDataFromMaterial(material: MaterialEditData): MaterialFormData {
    const copy = material.copy;

    return {
        material_type_id: String(material.material_type_id),
        category_id: String(material.category_id),
        title: material.title,
        description: material.description ?? '',
        authors: material.authors,
        editor: material.editor ?? '',
        edition: material.edition ?? '',
        year_published: material.year_published ? String(material.year_published) : '',
        publishing_company: material.publishing_company ?? '',
        place_of_publication: material.place_of_publication ?? '',
        series: material.series ?? '',
        subject: material.subject ?? '',
        source_of_fund: material.source_of_fund ?? '',
        isbn: material.isbn ?? '',
        issn: material.issn ?? '',
        issue_number: material.issue_number ?? '',
        volume_number: material.volume_number ?? '',
        summary: material.summary ?? '',
        page_count: material.page_count ? String(material.page_count) : '',
        picture: null,
        accession_no: copy?.accession_no ?? '',
        call_no: copy?.call_no ?? '',
        location_id: copy ? String(copy.location_id) : '',
        status_id: copy ? String(copy.status_id) : '',
    };
}

export default function EditMaterial({
    material,
    types,
    categories,
    locations,
    statuses,
}: MaterialEditProps) {
    const { data, setData, errors } = useForm<MaterialFormData>(
        formDataFromMaterial(material),
    );
    const [processing, setProcessing] = useState(false);

    const selectedTypeName =
        types.find((type) => String(type.id) === data.material_type_id)?.name ?? '';
    const isBook = selectedTypeName.toLowerCase() === 'book';
    const isPeriodical = selectedTypeName.toLowerCase() === 'periodical reference';
    const isResearch = selectedTypeName.toLowerCase() === 'research';

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        router.post(
            updateMaterial.url(material.id),
            { ...data, _method: 'put' } as unknown as FormData,
            {
                forceFormData: true,
                preserveScroll: true,
                onStart: () => setProcessing(true),
                onFinish: () => setProcessing(false),
            },
        );
    }

    return (
        <div className="ils-app-shell">
            <Head title="Edit Material" />

            <div className="ils-page">
                <main className="ils-main">
                    <Link className="ils-back-link" href={materialsIndex()}>
                        <ArrowLeft aria-hidden="true" />
                        Back to materials
                    </Link>
                    <h1>Edit material</h1>
                    <p className="ils-intro">
                        Update the catalog record, copy details, and authors.
                    </p>

                    <form className="ils-form" onSubmit={submit}>
                        <MaterialFormSection
                            number="1"
                            title="Material classification"
                            description="Select the material type and catalog category."
                        >
                            <div className="ils-form-grid ils-classification-grid">
                                <MaterialFormField
                                    label="Material Type"
                                    placeholder="Select material type"
                                    required
                                    name="material_type_id"
                                    value={data.material_type_id}
                                    onChange={(value) => setData('material_type_id', value)}
                                    options={lookupOptions(types)}
                                    error={errors.material_type_id}
                                />
                                <MaterialFormField
                                    label="Category"
                                    placeholder="Select category"
                                    required
                                    name="category_id"
                                    value={data.category_id}
                                    onChange={(value) => setData('category_id', value)}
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
                                    onChange={(value) => setData(isResearch ? 'summary' : 'description', value)}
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
                                    key={material.picture_url ?? 'no-picture'}
                                    className="ils-wide"
                                    currentUrl={material.picture_url}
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
                            onCancel={() => router.visit(materialsIndex.url())}
                        />
                    </form>

                    <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-destructive/20 bg-destructive/5 p-4">
                        <div>
                            <p className="text-sm font-semibold text-navy">
                                Delete material
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Permanently removes this material and its copies.
                            </p>
                        </div>
                        <MaterialDeleteDialog
                            material={{ id: material.id, title: material.title }}
                            triggerClassName="border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}

EditMaterial.layout = {
    breadcrumbs: [
        {
            title: 'Material',
            href: materialsIndex(),
        },
        {
            title: 'Edit material',
            href: materialsIndex(),
        },
    ],
};
