'use client';

import { useServerInsertedHTML } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import { useState } from 'react';
import { ServerStyleSheet, StyleSheetManager } from 'styled-components';

import type { ReactNode } from 'react';

/** Collects the styled-components styles of a server render and puts them into the HTML. */
const StyledComponentsRegistry = ({ children }: { children: ReactNode }) => {
    const [styleSheet] = useState(() => new ServerStyleSheet());

    useServerInsertedHTML(() => {
        const styles = styleSheet.getStyleElement();
        styleSheet.instance.clearTag();

        return <>{styles}</>;
    });

    if (typeof window !== 'undefined') {
        return <>{children}</>;
    }

    return <StyleSheetManager sheet={styleSheet.instance}>{children}</StyleSheetManager>;
};

export const Providers = ({ children }: { children: ReactNode }) => {
    return (
        <StyledComponentsRegistry>
            <ThemeProvider attribute="class">{children}</ThemeProvider>
        </StyledComponentsRegistry>
    );
};
