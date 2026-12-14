import type { MaterialShowData } from '@/types';

function displayValue(value: string | number | null): string | number {
    return value === null || value === '' ? '—' : value;
}

export function MaterialCatalogRecordTab({
    material,
}: {
    material: MaterialShowData;
}) {
    const authors = [
        ...material.authors.map((author) => `${author.name} (${author.type})`),
        ...(material.editor ? [`${material.editor} (Editor)`] : []),
    ].join(', ');

    const publisher = [
        material.publishing_company,
        material.place_of_publication,
    ]
        .filter(Boolean)
        .join(', ');

    const callNumbers = [
        ...new Set(
            material.copies
                .map((copy) => copy.call_no)
                .filter((callNo): callNo is string => Boolean(callNo)),
        ),
    ].join(', ');

    const rows = [
        { label: 'Title', value: material.title },
        {
            label: 'Type / Category',
            value: [material.type, material.category]
                .filter(Boolean)
                .join(' / '),
        },
        { label: 'Authors', value: authors },
        { label: 'Edition', value: material.edition },
        { label: 'Publisher', value: publisher },
        { label: 'Year', value: material.year_published },
        { label: 'Subjects', value: material.subject },
        { label: 'Source of fund', value: material.source_of_fund },
        { label: 'ISBN', value: material.isbn },
        { label: 'ISSN', value: material.issn },
        { label: 'Issue', value: material.issue_number },
        { label: 'Volume', value: material.volume_number },
        { label: 'Pages', value: material.page_count },
        {
            label: 'Accession No.',
            value: material.copies.map((copy) => copy.accession_no).join(', '),
        },
        { label: 'Call No.', value: callNumbers },
        { label: 'Abstract', value: material.summary },
    ].filter((row) => row.value !== null && row.value !== '');

    return (
        <section className="space-y-4">
            <h2 className="text-base font-bold text-navy">Catalog record</h2>

            <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[520px] text-left text-sm">
                    <tbody>
                        {rows.map((row) => (
                            <tr
                                key={row.label}
                                className="border-b border-border/70 last:border-0"
                            >
                                <th
                                    scope="row"
                                    className="w-1/3 px-4 py-3 align-top text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                                >
                                    {row.label}
                                </th>
                                <td className="px-4 py-3 align-top text-navy">
                                    {displayValue(row.value)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
