import Image from 'next/image';

import { Tile } from '@/app/components/Tile';

interface Props {
    stack: string[];
}

const techMap: Record<string, string> = {
    react: 'React',
    next: 'Next.js',
    tailwind: 'Tailwind',
    svelte: 'Svelte',
    node: 'Node.js',
    mongodb: 'MongoDB',
    ts: 'TypeScript',
    backbone: 'Backbone.js',
    php: 'PHP',
    jquery: 'jQuery',
    rubyonrails: 'Ruby on Rails',
    sql: 'SQL',
};

export const TechStack = ({ stack }: Props) => {
    return (
        <Tile className="mt-4">
            <ul className="grid grid-cols-2 gap-x-2 gap-y-3.5 sm:grid-cols-4">
                {stack.map((tech) => {
                    return (
                        <li key={tech} className="flex items-center gap-2 text-sm">
                            <Image
                                src={`/icons/${tech}.svg`}
                                width={16}
                                height={16}
                                alt=""
                                className="size-4 shrink-0"
                            />
                            <span>{techMap[tech] ?? tech}</span>
                        </li>
                    );
                })}
            </ul>
        </Tile>
    );
};
