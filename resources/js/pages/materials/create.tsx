import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { MaterialAuthorFields } from '@/components/materials/material-author-fields';
import { MaterialBorrowableToggle } from '@/components/materials/material-borrowable-toggle';
import { MaterialFileUpload } from '@/components/materials/material-file-upload';
import { MaterialFormActions } from '@/components/materials/material-form-actions';
import { MaterialFormField } from '@/components/materials/material-form-field';
import { MaterialFormSection } from '@/components/materials/material-form-section';
import {
    create as createMaterial,
    index as materialsIndex,
    store,
} from '@/routes/materials';
import type { MaterialFormData, MaterialFormOption } from '@/types';

const toOptions = (values: string[]): MaterialFormOption[] =>
    values.map((value) => ({ value, label: value }));

const materialTypeOptions = toOptions([
    'Book',
    'Course Material',
    'Audio Visual Collection',
    'Journal',
    'E-Journal',
    'E-Resource',
    'Thesis',
    'Periodicals',
]);

const authorTypeOptions = toOptions(['Personal', 'Corporate']);

const locationOptions = toOptions([
    'Main Library',
    'Reserve Section',
    'Archives',
    'Periodicals Section',
]);

const statusOptions = toOptions([
    'Available',
    'Borrowed',
    'Reserved',
    'Damaged',
    'Lost',
    'Reference',
]);

export default function CreateMaterial() {
    const [fileInputKey, setFileInputKey] = useState(0);
    const { data, setData, post, processing, errors, reset } =
        useForm<MaterialFormData>({
            material_type: '',
            category: '',
            title: '',
            description: '',
            authors: [{ type: '', name: '' }],
            editor: '',
            edition: '',
            year: '',
            publisher: '',
            place: '',
            series: '',
            subject: '',
            isbn: '',
            program: '',
            pages: '',
            file: null,
            accession: '',
            call_number: '',
            location: '',
            shelf_number: '',
            status: '',
            is_borrowable: true,
        });

    function saveMaterial(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        post(store.url(), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => toast.success('Material saved successfully'),
        });
    }

    function resetForm() {
        reset();
        setFileInputKey((key) => key + 1);
        toast('Changes cleared');
    }

    return (
        <div className="ils-app-shell">
            <Head title="Add New Material" />

            <div className="ils-page">
                <main className="ils-main">
                    <Link className="ils-back-link" href={materialsIndex()}>
                        <ArrowLeft aria-hidden="true" />
                        Back to materials
                    </Link>
                    <h1>Add new material</h1>
                    <p className="ils-intro">
                        Create a complete catalog and copy record.
                    </p>

                    <form className="ils-form" onSubmit={saveMaterial}>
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
                                    name="material_type"
                                    value={data.material_type}
                                    onChange={(value) =>
                                        setData('material_type', value)
                                    }
                                    options={materialTypeOptions}
                                    error={errors.material_type}
                                />
                                <MaterialFormField
                                    label="Category"
                                    placeholder="e.g. College, Journal, Reference"
                                    required
                                    name="category"
                                    value={data.category}
                                    onChange={(value) =>
                                        setData('category', value)
                                    }
                                    error={errors.category}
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
                                    name="year"
                                    value={data.year}
                                    onChange={(value) => setData('year', value)}
                                    error={errors.year}
                                />
                                <MaterialFormField
                                    label="Publication company"
                                    placeholder="Publisher name"
                                    name="publisher"
                                    value={data.publisher}
                                    onChange={(value) =>
                                        setData('publisher', value)
                                    }
                                    error={errors.publisher}
                                />
                                <MaterialFormField
                                    label="Place of publication"
                                    placeholder="e.g. Cebu City"
                                    name="place"
                                    value={data.place}
                                    onChange={(value) =>
                                        setData('place', value)
                                    }
                                    error={errors.place}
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
                                    label="Program"
                                    placeholder="e.g. BS Computer Science"
                                    name="program"
                                    value={data.program}
                                    onChange={(value) =>
                                        setData('program', value)
                                    }
                                    error={errors.program}
                                />
                                <MaterialFormField
                                    label="Number of Pages"
                                    placeholder="0"
                                    type="number"
                                    name="pages"
                                    value={data.pages}
                                    onChange={(value) =>
                                        setData('pages', value)
                                    }
                                    error={errors.pages}
                                />
                                <MaterialFileUpload
                                    key={fileInputKey}
                                    onChange={(file) => setData('file', file)}
                                    error={errors.file}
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
                                    name="accession"
                                    value={data.accession}
                                    onChange={(value) =>
                                        setData('accession', value)
                                    }
                                    error={errors.accession}
                                />
                                <MaterialFormField
                                    label="Call number"
                                    placeholder="e.g. TX652 .R49 2026"
                                    required
                                    name="call_number"
                                    value={data.call_number}
                                    onChange={(value) =>
                                        setData('call_number', value)
                                    }
                                    error={errors.call_number}
                                />
                                <MaterialFormField
                                    label="Location"
                                    placeholder="Select location"
                                    required
                                    name="location"
                                    value={data.location}
                                    onChange={(value) =>
                                        setData('location', value)
                                    }
                                    options={locationOptions}
                                    error={errors.location}
                                />
                                <MaterialFormField
                                    label="Shelf number"
                                    placeholder="e.g. C-04"
                                    required
                                    name="shelf_number"
                                    value={data.shelf_number}
                                    onChange={(value) =>
                                        setData('shelf_number', value)
                                    }
                                    error={errors.shelf_number}
                                />
                                <MaterialFormField
                                    label="Status"
                                    placeholder="Select status"
                                    required
                                    name="status"
                                    value={data.status}
                                    onChange={(value) =>
                                        setData('status', value)
                                    }
                                    options={statusOptions}
                                    error={errors.status}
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
