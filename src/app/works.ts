export type WorkSlug = 'perspective' | 'styla' | 'tapetv';

export interface WorkStat {
    value: string;
    label: string;
}

interface WorkMeta {
    /** Title shown on tiles linking to this work, e.g. on the home page */
    title: string;
    /** Role shown below the title on tiles linking to this work */
    role: string;
    period: string;
    current: boolean;
    stats?: WorkStat[];
    next: WorkSlug;
}

/**
 * Per-work data that is not part of the Hygraph schema.
 */
export const WORKS: Record<WorkSlug, WorkMeta> = {
    perspective: {
        title: 'perspective.co',
        role: 'Team Lead',
        period: '2017 — today',
        current: true,
        stats: [
            { value: '5,000+', label: 'paying customers' },
            { value: '40+', label: 'people in the team' },
            { value: '2017', label: 'joined as founding engineer' },
        ],
        next: 'styla',
    },
    styla: {
        title: 'styla.com',
        role: 'Fullstack Developer',
        period: '2014 — 2017',
        current: false,
        next: 'tapetv',
    },
    tapetv: {
        title: 'tape.tv',
        role: 'UI Designer & Frontend Developer',
        period: '2012 — 2014',
        current: false,
        next: 'perspective',
    },
};

export const isWorkSlug = (slug: string): slug is WorkSlug => Object.keys(WORKS).includes(slug);

/**
 * View transition name shared by the tiles linking to a work page and that
 * page's hero, so navigating between them morphs one into the other.
 */
export const getWorkTransitionName = (slug: WorkSlug) => `work-${slug}`;

/** Transition type set by work tiles that should morph into the page they open. */
export const WORK_TILE_TRANSITION_TYPE = 'work-tile';
