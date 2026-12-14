import { cn } from '@/utils/cn';

import type { ReactNode } from 'react';

/** Base look shared by all tiles (home page work/project tiles and work page tiles). */
export const TILE_BASE_CLASSES = 'relative rounded-xl bg-stone-200/40 dark:bg-neutral-800/40';

interface Props {
    children: ReactNode;
    className?: string;
    as?: 'div' | 'li';
}

/** Static, non-interactive tile. Use `as="li"` only inside a `ul`/`ol`. */
export const Tile = ({ children, className, as: Component = 'div' }: Props) => (
    <Component className={cn(TILE_BASE_CLASSES, 'p-4', className)}>{children}</Component>
);
