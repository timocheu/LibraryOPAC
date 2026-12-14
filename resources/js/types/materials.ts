import type { PaginationLink } from './users';

export type MaterialListItem = {
    id: number;
    title: string;
    authors: string[];
    year_published: number | null;
    type: string | null;
    call_no: string | null;
    status: string | null;
    copies_count: number;
};

export type MaterialFilterOption = {
    id: number;
    name: string;
    material_type_id?: number | null;
};

export type MaterialFormOption = {
    value: string;
    label: string;
};

export type MaterialAuthorEntry = {
    type: 'Personal' | 'Corporate' | '';
    name: string;
};

export type MaterialFormData = {
    material_type_id: string;
    category_id: string;
    title: string;
    description: string;
    authors: MaterialAuthorEntry[];
    editor: string;
    edition: string;
    year_published: string;
    publication_month: string;
    publishing_company: string;
    place_of_publication: string;
    series: string;
    subject: string;
    isbn: string;
    issn: string;
    issue_number: string;
    volume_number: string;
    summary: string;
    notes: string;
    page_count: string;
    dimensions: string;
    picture: File | null;
    accession_no: string;
    call_no: string;
    location_id: string;
    status_id: string;
    source_of_fund: string;
};

export type MaterialCreateProps = {
    types: MaterialFilterOption[];
    categories: MaterialFilterOption[];
    locations: MaterialFilterOption[];
    statuses: MaterialFilterOption[];
    selectedType: MaterialFilterOption | null;
};

export type MaterialEditAuthor = {
    type: 'Personal' | 'Corporate';
    name: string;
};

export type MaterialEditCopy = {
    id: number;
    accession_no: string;
    call_no: string;
    location_id: number;
    status_id: number;
    source_of_fund: string | null;
    is_borrowable: boolean;
};

export type MaterialEditData = {
    id: number;
    material_type_id: number;
    category_id: number;
    title: string;
    description: string | null;
    authors: MaterialEditAuthor[];
    editor: string | null;
    edition: string | null;
    year_published: number | null;
    publication_month: number | null;
    publishing_company: string | null;
    place_of_publication: string | null;
    series: string | null;
    subject: string | null;
    isbn: string | null;
    issn: string | null;
    issue_number: string | null;
    volume_number: string | null;
    summary: string | null;
    notes: string | null;
    page_count: number | null;
    dimensions: string | null;
    picture_url: string | null;
    copy: MaterialEditCopy | null;
};

export type MaterialEditProps = MaterialCreateProps & {
    material: MaterialEditData;
};

export type MaterialShowCopy = {
    id: number;
    accession_no: string;
    call_no: string;
    location: string | null;
    status: string | null;
    source_of_fund: string | null;
    is_borrowable: boolean;
};

export type MaterialShowData = {
    id: number;
    title: string;
    description: string | null;
    subject: string | null;
    type: string | null;
    category: string | null;
    authors: MaterialEditAuthor[];
    editor: string | null;
    edition: string | null;
    year_published: number | null;
    publication_month: number | null;
    publishing_company: string | null;
    place_of_publication: string | null;
    series: string | null;
    isbn: string | null;
    issn: string | null;
    issue_number: string | null;
    volume_number: string | null;
    summary: string | null;
    notes: string | null;
    page_count: number | null;
    dimensions: string | null;
    picture_url: string | null;
    programs: string[];
    copies: MaterialShowCopy[];
};

export type MaterialShowProps = {
    material: MaterialShowData;
};

export type MaterialFilters = {
    search: string;
    type: number | null;
    status: number | null;
};

export type PaginatedMaterials = {
    data: MaterialListItem[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
};

export type MaterialsIndexProps = {
    materials: PaginatedMaterials;
    types: MaterialFilterOption[];
    statuses: MaterialFilterOption[];
    filters: MaterialFilters;
    activeType: MaterialFilterOption | null;
};
