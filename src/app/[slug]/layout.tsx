import { ArrowLeftIcon } from '@radix-ui/react-icons';
import Link from 'next/link';
import { ViewTransition } from 'react';

import { Header } from '../components/Header';

import type { ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

const Layout = ({ children }: Props) => (
    // Fades in and out when navigating between the home page and a work page
    <ViewTransition enter="page-in" exit="page-out" default="none">
        <section className="mt-12">
            <Header>
                <Link
                    href="/"
                    className="group flex items-center py-2 pr-2 text-sm text-stone-500 transition hover:text-stone-900 dark:text-neutral-400 dark:hover:text-neutral-300"
                >
                    <ArrowLeftIcon className="size-5 transition-all group-hover:text-orange-500" />
                    <span className="ml-2 font-semibold transition-all duration-500 ease-out group-hover:ml-3">
                        Home
                    </span>
                </Link>
            </Header>

            <div className="mt-8">{children}</div>
        </section>
    </ViewTransition>
);

export default Layout;
