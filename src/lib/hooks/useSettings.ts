import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createBrowserClient } from '@supabase/ssr'
import { AppSettings } from '../types'
import { useState } from 'react'

export function useSettings() {
    const queryClient = useQueryClient()
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const { data: settings, isLoading, error } = useQuery({
        queryKey: ['settings'],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return null

            const { data, error } = await supabase
                .from('user_settings')
                .select('*')
                .eq('user_id', user.id)
                .single()

            if (error) {
                if (error.code === 'PGRST116' || error.code === '42P01') {
                    // Profile non-existent or table missing, return default
                    return {
                        displayName: user.user_metadata?.display_name || user.email?.split('@')[0] || 'User',
                        organization: 'Indie Dev Studio',
                        email: user.email || '',
                        notifications: {
                            stageTransitions: true,
                            criteriaBreach: true,
                            dataSync: false,
                        },
                        appearance: {
                            theme: 'light',
                            accentColor: 'green',
                        }
                    } as AppSettings
                }
                throw error
            }

            return {
                displayName: data.display_name,
                organization: data.organization,
                email: data.email,
                notifications: data.notifications,
                appearance: data.appearance
            } as AppSettings
        }
    })

    const updateSettings = useMutation({
        mutationFn: async (newSettings: Partial<AppSettings>) => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            const updateData: any = {}
            if (newSettings.displayName) updateData.display_name = newSettings.displayName
            if (newSettings.organization) updateData.organization = newSettings.organization
            if (newSettings.email) updateData.email = newSettings.email
            if (newSettings.notifications) updateData.notifications = newSettings.notifications
            if (newSettings.appearance) updateData.appearance = newSettings.appearance

            const { error } = await supabase
                .from('user_settings')
                .upsert({
                    user_id: user.id,
                    ...updateData,
                    updated_at: new Date().toISOString()
                })

            if (error) throw error
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['settings'] })
        }
    })

    return {
        settings,
        isLoading,
        error,
        updateSettings
    }
}
