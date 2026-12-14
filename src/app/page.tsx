import { SITE_DESCRIPTION, SITE_TITLE } from '@/app/constants';

import { ViewTransition } from 'react';

import { Avatar } from '@/app/components/Avatar';
import { Dock } from '@/app/components/Dock';
import { Projects } from '@/app/components/Projects';
import { SocialLinks } from '@/app/components/SocialLinks';
import { Work } from '@/app/components/Work';

import { Header } from './components/Header';

import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
};

export default function Home() {
    return (
        <ViewTransition enter="page-in" exit="page-out" default="none">
            <Header>
                <div className="flex items-center space-x-4">
                    <Avatar />
                    <div className="flex-col">
                        <h1 className="text-lg font-semibold">Christian Korndörfer</h1>
                        <h2 className="text-xs text-stone-500 dark:text-neutral-400">
                            Senior Software Engineer
                        </h2>
                    </div>
                </div>
            </Header>

            <section className="mt-12 text-lg leading-relaxed">
                <p>
                    I&apos;ve been designing, building and shipping web applications since 2008 and
                    enjoy helping enthusiastic people bring their ideas to life with less, but
                    better.
                </p>

                <p className="mt-2">
                    Currently at{' '}
                    <a
                        className="animate-gradient-x bg-linear-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text font-semibold text-transparent outline-hidden transition focus-within:ring-2 focus-within:ring-blue-500"
                        href="https://perspective.co"
                        target="_blank"
                        rel="noopener"
                    >
                        perspective.co
                    </a>
                </p>

                <SocialLinks />
            </section>

            <Work />

            <Projects />

            <Dock />
        </ViewTransition>
    );
}
