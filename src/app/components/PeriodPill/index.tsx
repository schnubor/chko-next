import { cn } from '@/utils/cn';

interface Props {
    period: string;
    /** Shows a green dot in front of the period. */
    current?: boolean;
    className?: string;
}

/** Small pill showing the period of a job, e.g. "2017 — today". */
export const PeriodPill = ({ period, current = false, className }: Props) => (
    <span
        className={cn(
            'flex items-center rounded-full bg-stone-100/70 px-3 py-1.5 text-xs text-stone-600 ring-1 ring-stone-900/5 ring-inset dark:bg-neutral-900/60 dark:text-neutral-400 dark:ring-white/5',
            className,
        )}
    >
        {current && (
            <span
                aria-hidden="true"
                className="mr-2 size-[7px] rounded-full bg-green-500 shadow-[0_0_0_3px_rgb(34_197_94/0.18)] dark:bg-green-400 dark:shadow-[0_0_0_3px_rgb(74_222_128/0.18)]"
            />
        )}
        {period}
    </span>
);
