import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product, Stage, StackItem, AppSettings } from './types'
import { stages as initialStagesData } from './stages_data'

interface ProductState {
    products: Product[];
    addProduct: (name: string, description: string) => void;
    deleteProduct: (id: string) => void;
    updateProductStage: (productId: string, newStage: number) => void;
    renameProduct: (productId: string, newName: string) => void;

    // We also need to store the specific progress of each product's stage
    // e.g., which checklist items are done, which artifacts are uploaded
    // For simplicity in this local version, we'll store a big object map
    // productId -> stageNumber -> { checklist: {}, artifacts: {} }
    productProgress: Record<string, Record<number, StageProgress>>;

    toggleChecklistItem: (productId: string, stageNumber: number, itemId: string) => void;
    updateArtifact: (productId: string, stageNumber: number, artifactId: string, content: string) => void;
    completeStage: (productId: string, stageNumber: number) => void;

    // Product Stack
    stack: StackItem[];
    addStackItem: (item: Omit<StackItem, 'id'>) => void;
    deleteStackItem: (id: string) => void;

    // Settings
    settings: AppSettings;
    updateSettings: (settings: Partial<AppSettings>) => void;
    updateNotificationSetting: (key: keyof AppSettings['notifications'], value: boolean) => void;
    updateAppearanceSetting: (key: keyof AppSettings['appearance'], value: any) => void;

    // Auth
    isAuthenticated: boolean;
    login: () => void;
    logout: () => void;
    purgeData: () => void;
}

interface StageProgress {
    status: 'locked' | 'open' | 'completed';
    checklist: Record<string, boolean>; // itemId -> boolean
    artifacts: Record<string, string>; // artifactId -> content/url
}

export const useProductStore = create<ProductState>()(
    persist(
        (set) => ({
            products: [],
            productProgress: {},
            stack: [
                { id: '1', name: "Supabase", category: "Database & Auth", description: "Universal backend for all products.", status: "Active", iconName: "Database" },
                { id: '2', name: "Vercel", category: "Deployment", description: "Cloud hosting and edge functions.", status: "Active", iconName: "Cloud" },
                { id: '3', name: "PostHog", category: "Intelligence", description: "Product analytics and session replay.", status: "Active", iconName: "Globe" },
            ],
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

            login: () => set({ isAuthenticated: true }),
            logout: () => set({ isAuthenticated: false }),

            purgeData: () => {
                set({
                    products: [],
                    productProgress: {},
                    stack: [],
                });
                window.localStorage.removeItem('product-os-storage');
                window.location.reload();
            },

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

            addStackItem: (item) => set((state) => ({
                stack: [...state.stack, { ...item, id: crypto.randomUUID() }]
            })),

            deleteStackItem: (id) => set((state) => ({
                stack: state.stack.filter(s => s.id !== id)
            })),

            addProduct: (name, description) => set((state) => {
                const newProduct: Product = {
                    id: crypto.randomUUID(),
                    name,
                    description,
                    currentStage: 1, // Start at Stage 1
                };

                // Initialize progress for Stage 1
                const initialProgress: Record<number, StageProgress> = {
                    1: { status: 'open', checklist: {}, artifacts: {} }
                };

                // Lock other stages
                initialStagesData.forEach(stage => {
                    if (stage.id !== 1) {
                        initialProgress[stage.id] = { status: 'locked', checklist: {}, artifacts: {} };
                    }
                });

                return {
                    products: [...state.products, newProduct],
                    productProgress: {
                        ...state.productProgress,
                        [newProduct.id]: initialProgress
                    }
                };
            }),

            deleteProduct: (id) => set((state) => ({
                products: state.products.filter((p) => p.id !== id),
                // Clean up progress? Maybe not strictly necessary for local demo
            })),

            updateProductStage: (productId, newStage) => set((state) => ({
                products: state.products.map((p) => p.id === productId ? { ...p, currentStage: newStage } : p)
            })),

            renameProduct: (productId, newName) => set((state) => ({
                products: state.products.map((p) => p.id === productId ? { ...p, name: newName } : p)
            })),

            toggleChecklistItem: (productId, stageNumber, itemId) => set((state) => {
                const productProg = state.productProgress[productId] || {};
                const stageProg = productProg[stageNumber] || { status: 'locked', checklist: {}, artifacts: {} };

                return {
                    productProgress: {
                        ...state.productProgress,
                        [productId]: {
                            ...productProg,
                            [stageNumber]: {
                                ...stageProg,
                                checklist: {
                                    ...stageProg.checklist,
                                    [itemId]: !stageProg.checklist[itemId]
                                }
                            }
                        }
                    }
                };
            }),

            updateArtifact: (productId, stageNumber, artifactId, content) => set((state) => {
                const productProg = state.productProgress[productId] || {};
                const stageProg = productProg[stageNumber] || { status: 'locked', checklist: {}, artifacts: {} };

                return {
                    productProgress: {
                        ...state.productProgress,
                        [productId]: {
                            ...productProg,
                            [stageNumber]: {
                                ...stageProg,
                                artifacts: {
                                    ...stageProg.artifacts,
                                    [artifactId]: content
                                }
                            }
                        }
                    }
                };
            }),

            completeStage: (productId, stageNumber) => set((state) => {
                const productProg = state.productProgress[productId] || {};
                // Mark current stage completed
                const currentStageProg = productProg[stageNumber] || { status: 'open', checklist: {}, artifacts: {} };

                // Unlock next stage
                const nextStageNumber = stageNumber + 1;
                const nextStageProg = productProg[nextStageNumber] || { status: 'locked', checklist: {}, artifacts: {} };

                return {
                    products: state.products.map(p => p.id === productId ? { ...p, currentStage: nextStageNumber } : p),
                    productProgress: {
                        ...state.productProgress,
                        [productId]: {
                            ...productProg,
                            [stageNumber]: { ...currentStageProg, status: 'completed' },
                            [nextStageNumber]: { ...nextStageProg, status: 'open' }
                        }
                    }
                };
            })

        }),
        {
            name: 'product-os-storage', // unique name
        }
    )
)
