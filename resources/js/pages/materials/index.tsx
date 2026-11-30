import { Link } from '@inertiajs/react';
import { create } from '@/routes/materials';

export default function MaterialsIndex() {
    return (
        <div>
            <Link
                href={create()}
                className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
                Add New Material
            </Link>
        </div>
    );
}
