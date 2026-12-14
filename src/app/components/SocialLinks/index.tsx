import { SOCIAL_LINKS } from '@/app/constants';

export const SocialLinks = () => {
    return (
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SOCIAL_LINKS.map(({ title, link, icon: Icon }) => (
                <li key={title}>
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener"
                        className="flex items-center gap-1.5 rounded-sm text-stone-500 outline-hidden transition hover:text-stone-900 focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-neutral-400 dark:hover:text-neutral-100"
                    >
                        <Icon className="size-3.5" aria-hidden="true" />
                        {title}
                    </a>
                </li>
            ))}
        </ul>
    );
};
