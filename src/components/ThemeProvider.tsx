'use client';

import { useProductStore } from '@/lib/store';
import { useEffect, useState } from 'react';

export const accentColorMap: Record<string, { light: string, dark: string }> = {
    green: { light: "0.6 0.15 160", dark: "0.65 0.12 160" },
    blue: { light: "0.55 0.15 240", dark: "0.6 0.12 240" },
    slate: { light: "0.5 0.05 250", dark: "0.6 0.05 250" },
    ruby: { light: "0.5 0.2 15", dark: "0.6 0.15 15" },
    amber: { light: "0.7 0.15 60", dark: "0.7 0.15 60" },
    zinc: { light: "0.2 0 0", dark: "0.9 0 0" }
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const settings = useProductStore((state) => state.settings);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!hydrated) return;
        const root = window.document.documentElement;

        // Theme logic
        root.classList.remove('light', 'dark');
        let activeTheme = settings.appearance.theme;
        if (activeTheme === 'system') {
            activeTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        root.classList.add(activeTheme);

        // Accent Color logic (Oklch primary override)
        const colorNodes = accentColorMap[settings.appearance.accentColor || 'blue'];
        const oklchValue = activeTheme === 'dark' ? colorNodes.dark : colorNodes.light;
        root.style.setProperty('--primary', `oklch(${oklchValue})`);
        root.style.setProperty('--ring', `oklch(${oklchValue})`);

    }, [settings.appearance.theme, settings.appearance.accentColor, hydrated]);

    return <>{children}</>;
}
