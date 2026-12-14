import type { WorkStat } from '@/app/works';

interface Props {
    stats: WorkStat[];
}

/** Compact, secondary stats row for a work tile on the home page. */
export const TileStats = ({ stats }: Props) => (
    <ul className="grid grid-cols-3 gap-4 sm:flex sm:gap-6">
        {stats.slice(0, 3).map(({ value, label }) => (
            <li key={label} className="flex flex-col">
                <span className="text-sm font-semibold text-stone-800 dark:text-neutral-200">
                    {value}
                </span>
                <span className="text-[11px] leading-4 text-stone-600 sm:whitespace-nowrap dark:text-neutral-400">
                    {label}
                </span>
            </li>
        ))}
    </ul>
);
