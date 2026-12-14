import { CompanyLogo } from '@/app/components/Logos';
import { PeriodPill } from '@/app/components/PeriodPill';
import { getWorkTransitionName, WORKS } from '@/app/works';

import { TileStats } from './TileStats';
import { WorkTile } from './WorkTile';

import type { WorkSlug } from '@/app/works';

const SLUGS: WorkSlug[] = ['perspective', 'styla', 'tapetv'];

export const Work = () => {
    return (
        <section className="mt-24">
            <h2 className="font-semibold">Work</h2>
            <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {SLUGS.map((slug, index) => {
                    const { title, role, period, current, stats } = WORKS[slug];
                    const isFeatured = index === 0;

                    return (
                        <WorkTile
                            key={slug}
                            link={`/${slug}`}
                            title={title}
                            description={role}
                            badge={<PeriodPill period={period} current={current} />}
                            aside={isFeatured && stats && <TileStats stats={stats} />}
                            transitionName={getWorkTransitionName(slug)}
                            className={isFeatured ? 'group col-span-1 sm:col-span-2' : 'group'}
                        >
                            <CompanyLogo slug={slug} />
                        </WorkTile>
                    );
                })}
            </ul>
        </section>
    );
};
