import { WorkTile } from '../Work/WorkTile';

export const Projects = () => {
    return (
        <section className="mt-24">
            <h2 className="font-semibold">Projects</h2>
            <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                <WorkTile
                    link="https://www.foerderkreis-braunsammlung.de"
                    external
                    title="Förderkreis Braunsammlung e.V."
                    description="Redesign, relaunch and maintenance of the website for the association preserving the Braun Design heritage."
                    className="group col-span-1 sm:col-span-2"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="40"
                        height="40"
                        viewBox="0 0 32 32"
                        aria-hidden="true"
                    >
                        <rect
                            className="text-stone-900 dark:text-neutral-300"
                            width="32"
                            height="32"
                            rx="6"
                            fill="currentColor"
                        />
                        <circle cx="16" cy="16" r="8" fill="#DD4814" />
                    </svg>
                </WorkTile>
                <WorkTile
                    link="https://606.chko.org"
                    external
                    title="606 wall planner"
                    description="Unofficial planning app for my Vitsoe 606 shelving system. For personal use only, not affiliated with, endorsed or supported by Vitsoe."
                    className="group col-span-1 sm:col-span-2"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="40"
                        height="40"
                        viewBox="0 0 32 32"
                        aria-hidden="true"
                    >
                        <rect
                            className="text-stone-900 dark:text-neutral-300"
                            width="32"
                            height="32"
                            rx="6"
                            fill="currentColor"
                        />
                        {/* Two bays: E-Tracks, shelves at different heights, a cabinet and books */}
                        <g className="text-stone-100 dark:text-neutral-900" fill="currentColor">
                            <path d="M5 5h1v22H5zM15.5 5h1v22h-1zM26 5h1v22h-1z" />
                            <path d="M6 11h9.5v1.5H6zM16.5 9h9.5v1.5h-9.5zM16.5 16h9.5v1.5h-9.5zM16.5 23h9.5v1.5h-9.5z" />
                            <path d="M7 18h7.5v6.5H7z" />
                        </g>
                        <path d="M18 12h1.5v4H18zM20 11.5h1.5V16H20z" fill="#DD4814" />
                    </svg>
                </WorkTile>
            </ul>
        </section>
    );
};
