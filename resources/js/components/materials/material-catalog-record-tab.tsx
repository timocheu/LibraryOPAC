import type { MaterialShowData } from '@/types';

function displayValue(value: string | number | null): string | number {
    return value === null || value === '' ? '—' : value;
}

const months = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function MaterialCatalogRecordTab({ material }: { material: MaterialShowData }) {
    const authors = [
        ...material.authors.map((author) => `${author.name} (${author.type})`),
        ...(material.editor ? [`${material.editor} (Editor)`] : []),
    ].join(', ');

    const publisher = [material.publishing_company, material.place_of_publication].filter(Boolean).join(', ');
    const publication = material.publication_month
        ? `${months[material.publication_month] ?? material.publication_month} ${material.year_published ?? ''}`.trim()
        : material.year_published;

    const callNumbers = [...new Set(material.copies.map((copy) => copy.call_no).filter((v): v is string => Boolean(v)))].join(', ');
    const sourceOfFund = [...new Set(material.copies.map((copy) => copy.source_of_fund).filter((v): v is string => Boolean(v)))].join(', ');

    const rows = [
        { label: 'Title', value: material.title },
        { label: 'Type / Category', value: [material.type, material.category].filter(Boolean).join(' / ') },
        { label: 'Authors / Researchers', value: authors },
        { label: 'Edition', value: material.edition },
        { label: material.type === 'Research' ? 'Institution / Company' : 'Publisher', value: material.type === 'Research' ? material.publishing_company : publisher },
        { label: material.type === 'Periodical Reference' ? 'Publication month/year' : material.type === 'Research' ? 'Year completed' : 'Year', value: publication },
        { label: 'Subjects / Keywords', value: material.subject },
        { label: 'Source of fund', value: sourceOfFund },
        { label: 'ISBN', value: material.isbn },
        { label: 'ISSN', value: material.issn },
        { label: 'Issue', value: material.issue_number },
        { label: 'Volume', value: material.volume_number },
        { label: 'Pages', value: material.page_count },
        { label: 'Dimensions', value: material.dimensions },
        { label: 'Accession No.', value: material.copies.map((copy) => copy.accession_no).join(', ') },
        { label: 'Call No.', value: callNumbers },
        { label: material.type === 'Research' ? 'Abstract' : 'Summary', value: material.summary },
        { label: 'Notes', value: material.notes },
    ].filter((row) => row.value !== null && row.value !== '');

    return (
        <section className="space-y-4">
            <h2 className="text-base font-bold text-navy">Catalog record</h2>
            <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[520px] text-left text-sm">
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.label} className="border-b border-border/70 last:border-0">
                                <th scope="row" className="w-1/3 px-4 py-3 align-top text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                                    {row.label}
                                </th>
                                <td className="px-4 py-3 align-top text-navy">{displayValue(row.value)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
