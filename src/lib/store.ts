import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product, Stage, StackItem, AppSettings } from './types'
import { stages as initialStagesData } from './stages_data'

export interface ProductState {
    activeProductId: string | null;
    setActiveProduct: (id: string | null) => void;

    // Settings (Can keep in Zustand with persist, or move to Supabase)
    settings: AppSettings;
    updateSettings: (settings: Partial<AppSettings>) => void;
    updateNotificationSetting: (key: keyof AppSettings['notifications'], value: boolean) => void;
    updateAppearanceSetting: (key: keyof AppSettings['appearance'], value: string) => void;

    // Auth (Now handled by Supabase, but UI might want to know if loading)
    isAuthenticated: boolean;
    setAuthenticated: (value: boolean) => void;
}

interface StageProgress {
    status: 'locked' | 'open' | 'completed';
    checklist: Record<string, boolean>; // itemId -> boolean
    artifacts: Record<string, string>; // artifactId -> content/url
}

export const useProductStore = create<ProductState>()(
    persist(
        (set) => ({
            activeProductId: null,
            setActiveProduct: (id) => set({ activeProductId: id }),

            settings: {
                displayName: "Product Manager",
                organization: "Indie Dev Studio",
                email: "admin@product-os.local",
                notifications: {
                    stageTransitions: true,
                    criteriaBreach: true,
                    dataSync: false,
                },
                appearance: {
                    theme: 'light',
                    accentColor: 'green',
                }
            },
            isAuthenticated: false,
            setAuthenticated: (value) => set({ isAuthenticated: value }),

            updateSettings: (newSettings) => set((state) => ({
                settings: { ...state.settings, ...newSettings }
            })),

            updateNotificationSetting: (key, value) => set((state) => ({
                settings: {
                    ...state.settings,
                    notifications: {
                        ...state.settings.notifications,
                        [key]: value
                    }
                }
            })),

            updateAppearanceSetting: (key, value) => set((state) => ({
                settings: {
                    ...state.settings,
                    appearance: {
                        ...state.settings.appearance,
                        [key]: value
                    }
                }
            })),
        }),
        {
            name: 'product-os-ui-storage',
            partialize: (state) => ({ settings: state.settings }), // Only persist settings
        }
    )
)
