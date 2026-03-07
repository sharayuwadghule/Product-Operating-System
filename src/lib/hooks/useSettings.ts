import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createBrowserClient } from '@supabase/ssr'
import { AppSettings } from '../types'
import { useState } from 'react'

const DEFAULT_SETTINGS: AppSettings = {
    displayName: 'Product Manager',
    organization: 'Indie Dev Studio',
    email: '',
    notifications: {
        stageTransitions: true,
        criteriaBreach: true,
        dataSync: false,
    },
    appearance: {
        theme: 'light',
        accentColor: 'green',
    }
}

export function useSettings() {
    const queryClient = useQueryClient()
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const { data: settings, isLoading, error } = useQuery({
        queryKey: ['settings'],
        queryFn: async () => {
            try {
                // Get session for basic auth info
                const { data: { session }, error: sessionError } = await supabase.auth.getSession()
                if (sessionError) {
                    console.error('Session check error:', sessionError)
                    return DEFAULT_SETTINGS
                }

                if (!session?.user) {
                    return DEFAULT_SETTINGS
                }

                const user = session.user

                // Fetch database settings
                const { data, error: fetchError } = await supabase
                    .from('user_settings')
                    .select('*')
                    .eq('user_id', user.id)
                    .maybeSingle() // Use maybeSingle to avoid 406/PGRST116 errors

                if (fetchError) {
                    // Log but don't throw to avoid crashing the UI
                    if (fetchError.code !== '42P01') {
                        console.error('Settings fetch error:', fetchError.message || fetchError)
                    }
                    return { ...DEFAULT_SETTINGS, email: user.email || '' }
                }

                if (!data) {
                    return { ...DEFAULT_SETTINGS, email: user.email || '' }
                }

                return {
                    displayName: data.display_name || DEFAULT_SETTINGS.displayName,
                    organization: data.organization || DEFAULT_SETTINGS.organization,
                    email: data.email || user.email || '',
                    notifications: data.notifications || DEFAULT_SETTINGS.notifications,
                    appearance: data.appearance || DEFAULT_SETTINGS.appearance
                } as AppSettings
            } catch (err: any) {
                console.error('Critical settings error hook:', err?.message || err)
                return DEFAULT_SETTINGS
            }
        },
        retry: false,
        staleTime: 60000,
    })

    const updateSettings = useMutation({
        mutationFn: async (newSettings: Partial<AppSettings>) => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            const updateData: any = {}
            if (newSettings.displayName !== undefined) updateData.display_name = newSettings.displayName
            if (newSettings.organization !== undefined) updateData.organization = newSettings.organization
            if (newSettings.email !== undefined) updateData.email = newSettings.email
            if (newSettings.notifications !== undefined) updateData.notifications = newSettings.notifications
            if (newSettings.appearance !== undefined) updateData.appearance = newSettings.appearance

            const { error: upsertError } = await supabase
                .from('user_settings')
                .upsert({
                    user_id: user.id,
                    ...updateData,
                    updated_at: new Date().toISOString()
                })

            if (upsertError) {
                throw new Error(upsertError.message || 'Failed to update settings')
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['settings'] })
        }
    })

    return {
        settings: settings || DEFAULT_SETTINGS,
        isLoading,
        error: error instanceof Error ? error.message : null,
        updateSettings
    }
}
