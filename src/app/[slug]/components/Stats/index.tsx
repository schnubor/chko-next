import { Tile } from '@/app/components/Tile';
import { cn } from '@/utils/cn';

interface Props {
    stats?: { value: string; label: string }[];
}

export const Stats = ({ stats }: Props) => {
    if (!stats?.length) {
        return null;
    }

    return (
        <ul
            className={cn(
                'mt-4 grid gap-2 sm:gap-4',
                // Fill the row, whether there are two or three stats
                stats.length === 2 ? 'grid-cols-2' : 'grid-cols-3',
            )}
        >
            {stats.slice(0, 3).map(({ value, label }) => (
                <Tile key={label} as="li" className="p-3 sm:p-4">
                    <span className="block text-xl font-semibold tracking-tight text-stone-900 sm:text-[28px] sm:leading-9 dark:text-neutral-100">
                        {value}
                    </span>
                    <span className="mt-0.5 block text-xs text-stone-600 dark:text-neutral-400">
                        {label}
                    </span>
                </Tile>
            ))}
        </ul>
    );
};
