import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import Markdown from 'react-markdown';

import { Hero } from '@/app/[slug]/components/Hero';
import { mdxComponents } from '@/app/[slug]/components/MdxComponents';
import { Stats } from '@/app/[slug]/components/Stats';
import { TechStack } from '@/app/[slug]/components/TechStack';
import { CompanyLogo } from '@/app/components/Logos';
import { PeriodPill } from '@/app/components/PeriodPill';
import { WorkTile } from '@/app/components/Work/WorkTile';
import { WORK_CONTENT } from '@/app/workContent';
import { getWorkTransitionName, isWorkSlug, WORKS } from '@/app/works';

import type { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string }>;
}

// All work pages are built ahead of time, so links can load them completely before a click
export const generateStaticParams = () => Object.keys(WORKS).map((slug) => ({ slug }));

export const dynamicParams = false;

export const generateMetadata = async (props: Props): Promise<Metadata> => {
    const { slug } = await props.params;

    if (!isWorkSlug(slug)) {
        return {};
    }

    const { headline, role, period } = WORKS[slug];
    const title = `${headline} | chko.org`;
    const description = `${role}, ${period}`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            url: `https://chko.org/${slug}`,
            siteName: 'chko.org',
            images: [
                {
                    url: 'https://chko.org/ogimage.jpg',
                    width: 1200,
                    height: 600,
                },
            ],
            locale: 'en_US',
            type: 'website',
        },
    };
};

const WorkPage = async (props: Props) => {
    const { slug } = await props.params;

    if (!isWorkSlug(slug)) {
        return notFound();
    }

    const work = WORKS[slug];
    const next = WORKS[work.next];

    return (
        // Keyed so that going from one work page to the next fades the content as well
        <ViewTransition key={slug} enter="page-in" exit="page-out" default="none">
            <Hero
                slug={slug}
                headline={work.headline}
                role={work.role}
                period={work.period}
                current={work.current}
            />

            <Stats stats={work.stats} />

            <section>
                <Markdown components={mdxComponents}>{WORK_CONTENT[slug]}</Markdown>
            </section>

            <section>
                <h2 className="mt-12 font-semibold">Stack</h2>
                <TechStack stack={work.stack} />
            </section>

            <section>
                <h2 className="mt-12 font-semibold">Next</h2>
                <ul className="mt-4">
                    <WorkTile
                        link={`/${work.next}`}
                        title={next.title}
                        description={next.role}
                        badge={<PeriodPill period={next.period} current={next.current} />}
                        transitionName={getWorkTransitionName(work.next)}
                        transitionFromClickOnly
                    >
                        <CompanyLogo slug={work.next} />
                    </WorkTile>
                </ul>
            </section>
        </ViewTransition>
    );
};

export default WorkPage;
