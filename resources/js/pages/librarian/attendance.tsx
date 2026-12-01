import { Head } from '@inertiajs/react';
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
    AttendanceCheckInForm,
    AttendanceTable,
} from '@/components/librarian/attendance';
import type { AttendanceEntry } from '@/components/librarian/attendance';
import { attendance } from '@/routes/librarian';

type KnownLearner = {
    firstName: string;
    lastName: string;
};

const KNOWN_LEARNERS: Record<string, KnownLearner> = {
    '23-2002991': { firstName: 'Andrea M.', lastName: 'Santos' },
    '23-2002992': { firstName: 'Jasmine R.', lastName: 'Flores' },
    '23-2002993': { firstName: 'Nicole P.', lastName: 'Lim' },
    '23-2002994': { firstName: 'Carlos D.', lastName: 'Reyes' },
};

const PURPOSE_OPTIONS = [
    'Research',
    'Study',
    'Computer use',
    'Borrow / Return',
    'Group work',
    'Other',
];

const INITIAL_ATTENDANCE: AttendanceEntry[] = [
    {
        id: 1,
        learner: 'Andrea M. Santos',
        studentId: '23-2002991',
        purpose: 'Research',
        timeIn: '1:42 PM',
    },
    {
        id: 2,
        learner: 'Jasmine R. Flores',
        studentId: '23-2002992',
        purpose: 'Borrow / Return',
        timeIn: '1:42 PM',
    },
    {
        id: 3,
        learner: 'Nicole P. Lim',
        studentId: '23-2002993',
        purpose: 'Study',
        timeIn: '1:42 PM',
    },
];

export default function Attendance() {
    const [studentId, setStudentId] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [selectedPurpose, setSelectedPurpose] = useState('Research');
    const [attendanceList, setAttendanceList] = useState(INITIAL_ATTENDANCE);
    const [totalVisits, setTotalVisits] = useState(164);
    const [currentlyInLibrary, setCurrentlyInLibrary] = useState(93);

    const handleIdChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setStudentId(value);

        const trimmed = value.trim();
        const knownLearner = KNOWN_LEARNERS[trimmed];

        if (knownLearner) {
            setFirstName(knownLearner.firstName);
            setLastName(knownLearner.lastName);
        }
    };

    const handleRecordAttendance = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!firstName.trim() || !lastName.trim()) {
            return;
        }

        const newEntry: AttendanceEntry = {
            id: Date.now(),
            learner: `${firstName.trim()} ${lastName.trim()}`,
            studentId: studentId.trim() || '23-2002994',
            purpose: selectedPurpose,
            timeIn: '6:24 PM',
        };

        setAttendanceList([newEntry, ...attendanceList]);
        setTotalVisits((previous) => previous + 1);
        setCurrentlyInLibrary((previous) => previous + 1);
        setStudentId('');
        setFirstName('');
        setLastName('');
    };

    return (
        <>
            <Head title="Attendance" />
            <div className="min-h-full bg-[#F3F5F8] font-sans text-[#0B2244] antialiased selection:bg-[#FBB02D]/30">
                <main className="mx-auto w-full max-w-[1440px] flex-1 p-7">
                    <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
                        <AttendanceCheckInForm
                            studentId={studentId}
                            firstName={firstName}
                            lastName={lastName}
                            selectedPurpose={selectedPurpose}
                            purposeOptions={PURPOSE_OPTIONS}
                            onStudentIdChange={handleIdChange}
                            onFirstNameChange={(event) =>
                                setFirstName(event.target.value)
                            }
                            onLastNameChange={(event) =>
                                setLastName(event.target.value)
                            }
                            onPurposeChange={setSelectedPurpose}
                            onSubmit={handleRecordAttendance}
                        />
                        <AttendanceTable
                            entries={attendanceList}
                            totalVisits={totalVisits}
                            currentlyInLibrary={currentlyInLibrary}
                        />
                    </div>
                </main>
            </div>
        </>
    );
}

Attendance.layout = {
    breadcrumbs: [
        {
            title: 'Attendance',
            href: attendance(),
        },
    ],
};
