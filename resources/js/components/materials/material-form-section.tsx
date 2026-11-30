import type { ReactNode } from 'react';

export function MaterialFormSection({
    number,
    title,
    description,
    children,
}: {
    number: string;
    title: string;
    description: string;
    children: ReactNode;
}) {
    return (
        <section className="ils-form-card">
            <div className="ils-section-header">
                <div className="ils-step" aria-hidden="true">
                    <strong>{number}</strong>
                </div>
                <div className="ils-section-heading">
                    <h2>{title}</h2>
                    <p>{description}</p>
                </div>
                <span className="ils-section-rule" aria-hidden="true" />
            </div>

            {children}
        </section>
    );
}
