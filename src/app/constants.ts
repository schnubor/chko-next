import { GitHubLogoIcon, LinkedInLogoIcon } from '@radix-ui/react-icons';

import { BlueskyLogo } from '@/app/components/CommandMenu/BlueskyLogo';

export const SITE_TITLE = 'Christian Korndörfer — Senior Software Engineer';

export const SITE_DESCRIPTION =
    'Personal portfolio of Christian Korndörfer, Senior Software Engineer designing, building and shipping web applications since 2008.';

export const SOCIAL_LINKS = [
    {
        title: 'GitHub',
        link: 'https://github.com/schnubor',
        icon: GitHubLogoIcon,
    },
    {
        title: 'LinkedIn',
        link: 'https://www.linkedin.com/in/christian-kornd%C3%B6rfer-8802045b/',
        icon: LinkedInLogoIcon,
    },
    {
        title: 'Bluesky',
        link: 'https://bsky.app/profile/chko.org',
        icon: BlueskyLogo,
    },
];

export const ALLOWED_PAGES = ['perspective', 'tapetv', 'styla'];

export const DOCK_ITEMS = [
    {
        title: 'T3 Code',
        src: '/dock/t3code.webp',
        link: 'https://t3.codes/',
    },
    {
        title: 'Zed',
        src: '/dock/zed.webp',
        link: 'https://www.zed.dev/',
    },
    {
        title: 'Linear',
        src: '/dock/linear.webp',
        link: 'https://www.linear.app',
    },
    {
        title: 'Dia',
        src: '/dock/dia.webp',
        link: 'https://www.diabrowser.com/',
    },
    {
        title: 'Warp',
        src: '/dock/warp3.webp',
        link: 'https://warp.dev/',
    },
    {
        title: 'Claude',
        src: '/dock/claude.webp',
        link: 'https://claude.ai',
    },
    {
        title: 'Notion',
        src: '/dock/notion.webp',
        link: 'https://www.notion.so',
    },
    {
        title: 'Steam',
        src: '/dock/steam.webp',
        link: 'https://steampowered.com/',
    },
];
