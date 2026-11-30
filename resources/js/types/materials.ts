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
};

export type MaterialFormOption = {
    value: string;
    label: string;
};

export type MaterialAuthorEntry = {
    type: string;
    name: string;
};

export type MaterialFormData = {
    material_type: string;
    category: string;
    title: string;
    description: string;
    authors: MaterialAuthorEntry[];
    editor: string;
    edition: string;
    year: string;
    publisher: string;
    place: string;
    series: string;
    subject: string;
    isbn: string;
    program: string;
    pages: string;
    file: File | null;
    accession: string;
    call_number: string;
    location: string;
    shelf_number: string;
    status: string;
    is_borrowable: boolean;
};

export type MaterialFilters = {
    search: string;
    type: number | null;
    status: number | null;
};

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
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
};
