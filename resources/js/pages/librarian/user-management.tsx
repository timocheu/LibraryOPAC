import { Head } from '@inertiajs/react';
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
    MembersTable,
    RegisterMemberCard,
} from '@/components/librarian/user-management';
import type { MemberRecord } from '@/components/librarian/user-management';
import { userManagement } from '@/routes/librarian';

const MEMBER_TYPE_OPTIONS = ['Student', 'Faculty', 'Staff'];

const INITIAL_MEMBERS: MemberRecord[] = [
    {
        id: 1,
        fullName: 'Professional Cooking for the Filipino Kitchen',
        subtext: 'Book · 2021',
        idNumber: 'MOH-2021-0451',
        type: 'TX652 .R49 2021',
    },
    {
        id: 2,
        fullName: 'Pattern Drafting and Garment Construction',
        subtext: 'Book · 2022',
        idNumber: 'MOH-2019-0188',
        type: '',
    },
    {
        id: 3,
        fullName: 'Computer Systems Servicing NC II Competency Manual',
        subtext: 'Book · 2022',
        idNumber: 'MOH-2022-0703',
        type: 'TK7885 .T47 2022',
    },
];

export default function UserManagement() {
    const [searchQuery, setSearchQuery] = useState('');
    const [idNumber, setIdNumber] = useState('');
    const [fullName, setFullName] = useState('');
    const [memberType, setMemberType] = useState('Student');
    const [members, setMembers] = useState<MemberRecord[]>(INITIAL_MEMBERS);

    const handleRegister = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedId = idNumber.trim();
        const trimmedName = fullName.trim();

        if (!trimmedId || !trimmedName) {
            return;
        }

        const newRecord: MemberRecord = {
            id: Date.now(),
            fullName: trimmedName,
            subtext: `${memberType} · 2026`,
            idNumber: trimmedId,
            type: memberType,
        };

        setMembers((previous) => [newRecord, ...previous]);
        setIdNumber('');
        setFullName('');
        setMemberType('Student');
    };

    const handleMemberTypeChange = (event: ChangeEvent<HTMLSelectElement>) => {
        setMemberType(event.target.value);
    };

    const filteredMembers = members.filter((member) => {
        if (!searchQuery.trim()) {
            return true;
        }

        const query = searchQuery.toLowerCase();

        return (
            member.fullName.toLowerCase().includes(query) ||
            member.idNumber.toLowerCase().includes(query) ||
            member.type.toLowerCase().includes(query) ||
            member.subtext.toLowerCase().includes(query)
        );
    });

    return (
        <>
            <Head title="Members" />
            <div className="min-h-full bg-[#F3F5F8] font-sans text-[#0B2244] antialiased selection:bg-[#FBB02D]/30">
                <main className="mx-auto w-full max-w-[1440px] flex-1 p-7">
                    <div className="mb-5">
                        <h1 className="text-[18px] leading-snug font-bold text-[#0B2244]">
                            Members
                        </h1>
                        <p className="mt-0.5 text-[12px] text-gray-500">
                            Register, edit, deactivate, and review borrowing
                            history.
                        </p>
                    </div>

                    <RegisterMemberCard
                        idNumber={idNumber}
                        fullName={fullName}
                        memberType={memberType}
                        memberTypeOptions={MEMBER_TYPE_OPTIONS}
                        onIdNumberChange={(event) =>
                            setIdNumber(event.target.value)
                        }
                        onFullNameChange={(event) =>
                            setFullName(event.target.value)
                        }
                        onMemberTypeChange={handleMemberTypeChange}
                        onSubmit={handleRegister}
                    />

                    <MembersTable
                        members={filteredMembers}
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                    />
                </main>
            </div>
        </>
    );
}

UserManagement.layout = {
    breadcrumbs: [
        {
            title: 'Members',
            href: userManagement(),
        },
    ],
};
