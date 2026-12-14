import { ViewTransition } from 'react';

import { CompanyLogo } from '@/app/components/Logos';
import { PeriodPill } from '@/app/components/PeriodPill';
import { Tile } from '@/app/components/Tile';
import { getWorkTransitionName } from '@/app/works';

import type { WorkSlug } from '@/app/works';

interface Props {
    slug: WorkSlug;
    headline: string;
    role: string;
    period: string;
    current: boolean;
}

export const Hero = ({ slug, headline, role, period, current }: Props) => {
    return (
        // Shared element with the work tiles linking here (see `WorkTile`)
        <ViewTransition name={getWorkTransitionName(slug)} share="morph" default="none">
            <Tile className="p-6">
                <CompanyLogo slug={slug} variant="hero" />

                <PeriodPill period={period} current={current} className="absolute top-6 right-6" />

                <h1 className="mt-14 text-3xl leading-[1.1] font-semibold tracking-tight break-words sm:text-4xl">
                    {headline}
                </h1>
                <p className="mt-1.5 text-sm text-stone-500 dark:text-neutral-400">{role}</p>
            </Tile>
        </ViewTransition>
    );
};
