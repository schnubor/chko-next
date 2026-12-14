const BAR = 'rounded-lg bg-stone-300 dark:bg-neutral-800';
const TILE = 'rounded-xl bg-stone-200/40 dark:bg-neutral-800/40';

export const Skeleton = () => {
    return (
        <div className="w-full animate-pulse">
            {/* Hero */}
            <div className={`relative p-6 ${TILE}`}>
                <div className={`size-12 ${BAR}`} />
                <div className="absolute top-6 right-6 h-7 w-24 rounded-full bg-stone-300 dark:bg-neutral-800" />
                <div className={`mt-14 h-9 w-48 ${BAR}`} />
                <div className={`mt-3 h-3 w-40 ${BAR}`} />
            </div>

            {/* Stats */}
            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
                {[0, 1, 2].map((key) => (
                    <div key={key} className={`p-3 sm:p-4 ${TILE}`}>
                        <div className={`h-6 w-14 sm:h-8 sm:w-20 ${BAR}`} />
                        <div className={`mt-2 h-2 w-full max-w-24 ${BAR}`} />
                    </div>
                ))}
            </div>

            {/* Body */}
            <div className={`mt-12 h-4 w-40 ${BAR}`} />
            <div className="mt-5 w-full space-y-2.5">
                <div className={`h-4 w-full ${BAR}`} />
                <div className={`h-4 w-full ${BAR}`} />
                <div className={`h-4 w-full ${BAR}`} />
                <div className={`h-4 w-48 ${BAR}`} />
            </div>

            <div className="mt-6 w-full space-y-2.5">
                <div className={`h-4 w-full ${BAR}`} />
                <div className={`h-4 w-full ${BAR}`} />
                <div className={`h-4 w-48 ${BAR}`} />
            </div>

            <div className={`mt-10 aspect-video w-full rounded-xl ${TILE}`} />

            {/* Stack */}
            <div className={`mt-12 h-4 w-16 ${BAR}`} />
            <div className={`mt-4 grid grid-cols-2 gap-x-2 gap-y-3.5 p-4 sm:grid-cols-4 ${TILE}`}>
                {[0, 1, 2, 3, 4, 5, 6].map((key) => (
                    <div key={key} className={`h-4 w-20 ${BAR}`} />
                ))}
            </div>
        </div>
    );
};
