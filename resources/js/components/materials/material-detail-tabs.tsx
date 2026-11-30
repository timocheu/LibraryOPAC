import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import type { MaterialShowData } from '@/types';
import { MaterialAvailabilityTab } from './material-availability-tab';
import { MaterialCatalogRecordTab } from './material-catalog-record-tab';
import { MaterialOverviewTab } from './material-overview-tab';

const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'catalog', label: 'Catalog Record' },
    { id: 'availability', label: 'Availability and History' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export function MaterialDetailTabs({
    material,
}: {
    material: MaterialShowData;
}) {
    const [activeTab, setActiveTab] = useState<TabId>('overview');
    const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>(
        {},
    );

    function selectTabByOffset(offset: number) {
        const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);
        const nextIndex = (currentIndex + offset + tabs.length) % tabs.length;
        const nextTab = tabs[nextIndex];

        setActiveTab(nextTab.id);
        tabRefs.current[nextTab.id]?.focus();
    }

    return (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div
                role="tablist"
                aria-label="Material details"
                className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-border px-2 md:px-4"
            >
                {tabs.map((tab) => {
                    const isActive = tab.id === activeTab;

                    return (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            id={`material-tab-${tab.id}`}
                            aria-selected={isActive}
                            aria-controls={`material-panel-${tab.id}`}
                            tabIndex={isActive ? 0 : -1}
                            ref={(element) => {
                                tabRefs.current[tab.id] = element;
                            }}
                            onClick={() => setActiveTab(tab.id)}
                            onKeyDown={(event) => {
                                if (event.key === 'ArrowRight') {
                                    event.preventDefault();
                                    selectTabByOffset(1);
                                }

                                if (event.key === 'ArrowLeft') {
                                    event.preventDefault();
                                    selectTabByOffset(-1);
                                }
                            }}
                            className={cn(
                                '-mb-px border-b-2 px-4 py-3 text-sm font-semibold whitespace-nowrap transition-colors',
                                isActive
                                    ? 'border-brand-amber text-navy'
                                    : 'border-transparent text-muted-foreground hover:text-navy',
                            )}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            <div
                role="tabpanel"
                id={`material-panel-${activeTab}`}
                aria-labelledby={`material-tab-${activeTab}`}
                className="scrollbar-hide p-4 md:p-6"
            >
                {activeTab === 'overview' && (
                    <MaterialOverviewTab material={material} />
                )}
                {activeTab === 'catalog' && (
                    <MaterialCatalogRecordTab material={material} />
                )}
                {activeTab === 'availability' && (
                    <MaterialAvailabilityTab material={material} />
                )}
            </div>
        </div>
    );
}
