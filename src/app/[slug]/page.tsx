import { GraphQLClient } from 'graphql-request';
import { notFound } from 'next/navigation';
import { Suspense, ViewTransition } from 'react';
import Markdown from 'react-markdown';

import { Hero } from '@/app/[slug]/components/Hero';
import { mdxComponents } from '@/app/[slug]/components/MdxComponents';
import { Skeleton } from '@/app/[slug]/components/Skeleton';
import { Stats } from '@/app/[slug]/components/Stats';
import { TechStack } from '@/app/[slug]/components/TechStack';
import { CompanyLogo } from '@/app/components/Logos';
import { PeriodPill } from '@/app/components/PeriodPill';
import { WorkTile } from '@/app/components/Work/WorkTile';
import { LOCAL_WORK_CONTENT } from '@/app/workContent';
import { getWorkTransitionName, isWorkSlug, WORKS } from '@/app/works';

import { ALLOWED_PAGES } from '../constants';

const hygraph = new GraphQLClient(process.env.NEXT_PUBLIC_HYGRAPH_API as string);

interface Props {
    params: Promise<{ slug: string }>;
}

interface Work {
    headline: string;
    role: string;
    content: string;
    icon: {
        url: string;
    };
    stack: string[];
}

const fetchWork = async (slug: string) => {
    const { work } = await hygraph.request<{ work: Work }>(
        `query WorkPageQuery($slug: String!) {
          work(where: { slug: $slug }) {
            headline
            role
            content
            stack
            icon {
                url
            }
          }
        }`,
        {
            slug,
        },
    );

    return work;
};

/** Role and period for metadata. Falls back to Hygraph's `role`, which holds both in one string. */
const getDescription = (slug: string, fallback: string) =>
    isWorkSlug(slug) ? `${WORKS[slug].role}, ${WORKS[slug].period}` : fallback;

export const generateMetadata = async (props: Props) => {
    const params = await props.params;
    const work = await fetchWork(params.slug);

    const description = getDescription(params.slug, work.role);

    return {
        title: `${work.headline} | chko.org`,
        description,
        openGraph: {
            title: `${work.headline} | chko.org`,
            description,
            url: `https://chko.org/${params.slug}`,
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
    const params = await props.params;

    if (!ALLOWED_PAGES.includes(params.slug) || !isWorkSlug(params.slug)) {
        return notFound();
    }

    const slug = params.slug;
    const work = await fetchWork(slug);

    if (!work) {
        return notFound();
    }

    const meta = WORKS[slug];
    const next = WORKS[meta.next];

    return (
        // Keyed so that going from one work page to the next fades the content as well
        <ViewTransition key={slug} enter="page-in" exit="page-out" default="none">
            <Suspense fallback={<Skeleton />}>
                <Hero
                    slug={slug}
                    headline={work.headline}
                    role={meta.role}
                    period={meta.period}
                    current={meta.current}
                />

                <Stats stats={meta.stats} />

                <section>
                    <Markdown components={mdxComponents}>
                        {LOCAL_WORK_CONTENT[slug] ?? work.content}
                    </Markdown>
                </section>

                <section>
                    <h2 className="mt-12 font-semibold">Stack</h2>
                    <TechStack stack={work.stack} />
                </section>

                <section>
                    <h2 className="mt-12 font-semibold">Next</h2>
                    <ul className="mt-4">
                        <WorkTile
                            link={`/${meta.next}`}
                            title={next.title}
                            description={next.role}
                            badge={<PeriodPill period={next.period} current={next.current} />}
                            transitionName={getWorkTransitionName(meta.next)}
                            transitionFromClickOnly
                        >
                            <CompanyLogo slug={meta.next} />
                        </WorkTile>
                    </ul>
                </section>
            </Suspense>
        </ViewTransition>
    );
};

export default WorkPage;
