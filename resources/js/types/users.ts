export type UserListItem = {
    id: number;
    user_id: string | null;
    name: string;
    email: string;
    email_verified_at: string | null;
    role: string;
    status: string;
};

export type UserFilters = {
    search: string;
};

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type PaginatedUsers = {
    data: UserListItem[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
};

export type UsersIndexProps = {
    users: PaginatedUsers;
    filters: UserFilters;
    canManageRoles: string[];
};

export type MemberShowData = UserListItem;

export type BorrowingHistoryItem = {
    id: number;
    borrower: string;
    borrowed_at: string | null;
    due_at: string | null;
    returned_at: string | null;
};

export type MemberShowProps = {
    member: MemberShowData;
    borrowingHistory: BorrowingHistoryItem[];
};
