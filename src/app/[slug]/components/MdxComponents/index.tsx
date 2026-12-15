import Image from 'next/image';

import type { Components } from 'react-markdown';

/**
 * Images break out of the 640px text column by up to 120px on each side from `md` up.
 * The breakout shrinks with the viewport so that at least 24px stay free on each side
 * (100vw includes a classic scrollbar, which the 24px also cover), so it never causes
 * horizontal scrolling.
 */
const FIGURE_BREAKOUT = 'md:mx-[max(-120px,calc((40rem_-_100vw)_/_2_+_24px))]';

/** Matches a Vimeo video page such as https://vimeo.com/35758324 and captures the video id. */
const VIMEO_URL = /^https:\/\/vimeo\.com\/(\d+)/;

const FIGCAPTION_CLASSES = 'mt-3 text-center text-xs text-stone-500 dark:text-neutral-400';

export const mdxComponents: Components = {
    // A paragraph holding an image would put the <figure> inside a <p>, which is invalid HTML.
    p: ({ node, children }) => {
        const hasImage = node?.children.some(
            (child: { type: string; tagName?: string }) =>
                child.type === 'element' && child.tagName === 'img',
        );

        if (hasImage) {
            return <div className="mt-4 leading-relaxed">{children}</div>;
        }

        return <p className="mt-4 leading-relaxed">{children}</p>;
    },
    // The page has exactly one h1 (the company name), so content headings start at h2.
    h1: ({ children }) => <h2 className="mt-12 font-semibold">{children}</h2>,
    h2: ({ children }) => <h2 className="mt-12 font-semibold">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 font-semibold">{children}</h3>,
    ul: ({ children }) => (
        <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-stone-400 dark:marker:text-neutral-600">
            {children}
        </ul>
    ),
    ol: ({ children }) => (
        <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-stone-500 dark:marker:text-neutral-500">
            {children}
        </ol>
    ),
    li: ({ children }) => <li className="pl-1 leading-relaxed">{children}</li>,
    a: ({ href, children }) => {
        const isExternal = href?.startsWith('http');

        return (
            <a
                href={href}
                className="rounded-sm font-medium underline decoration-orange-500/50 underline-offset-4 outline-hidden transition hover:decoration-orange-500 focus-visible:ring-2 focus-visible:ring-blue-500"
                {...(isExternal && { target: '_blank', rel: 'noopener' })}
            >
                {children}
            </a>
        );
    },
    blockquote: ({ children }) => (
        <blockquote className="mt-6 border-l-2 border-orange-500 pl-4 text-stone-600 dark:text-neutral-400 [&>p:first-child]:mt-0">
            {children}
        </blockquote>
    ),
    img: ({ alt, src }) => {
        if (typeof src !== 'string' || !src) {
            return null;
        }

        // An image pointing to a Vimeo video, `![Caption](https://vimeo.com/123)`, embeds the player
        const vimeoId = VIMEO_URL.exec(src)?.[1];

        if (vimeoId) {
            return (
                <figure className={`my-10 ${FIGURE_BREAKOUT}`}>
                    <iframe
                        // dnt=1 stops Vimeo from tracking the visitor
                        src={`https://player.vimeo.com/video/${vimeoId}?dnt=1`}
                        title={alt || 'Vimeo video'}
                        loading="lazy"
                        allow="fullscreen; picture-in-picture"
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="aspect-video w-full rounded-xl bg-black drop-shadow-xl"
                    />
                    {alt && <figcaption className={FIGCAPTION_CLASSES}>{alt}</figcaption>}
                </figure>
            );
        }

        return (
            <figure className={`my-10 ${FIGURE_BREAKOUT}`}>
                <Image
                    src={src}
                    alt={alt || ''}
                    width={0}
                    height={0}
                    sizes="(min-width: 768px) 880px, 100vw"
                    className="h-auto w-full rounded-xl drop-shadow-xl"
                />
                {alt && <figcaption className={FIGCAPTION_CLASSES}>{alt}</figcaption>}
            </figure>
        );
    },
};
