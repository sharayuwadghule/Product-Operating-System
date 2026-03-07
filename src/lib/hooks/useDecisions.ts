import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createBrowserClient } from '@supabase/ssr'
import { useState } from 'react'
import { Decision } from '../types'

export function useDecisions(productId: string) {
    const queryClient = useQueryClient()
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const { data: decisions, isLoading, error } = useQuery({
        queryKey: ['decisions', productId],
        queryFn: async () => {
            if (!productId) return []
            try {
                const { data, error: fetchError } = await supabase
                    .from('decisions')
                    .select('*')
                    .eq('product_id', productId)
                    .order('created_at', { ascending: false })

                if (fetchError) {
                    if (fetchError.code === '42P01') return []
                    throw new Error(fetchError.message || 'Failed to fetch decisions')
                }
                return (data || []) as Decision[]
            } catch (err: any) {
                console.error('Decisions fetch error:', err?.message || err)
                return []
            }
        },
        enabled: !!productId
    })

    const recordDecision = useMutation({
        mutationFn: async (decision: Omit<Decision, 'id' | 'created_at'>) => {
            const { data, error: insertError } = await supabase
                .from('decisions')
                .insert([decision])
                .select()
                .maybeSingle()

            if (insertError) {
                throw new Error(insertError.message || 'Failed to record decision')
            }
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['decisions', productId] })
        }
    })

    return {
        decisions: decisions || [],
        isLoading,
        error: error instanceof Error ? error.message : null,
        recordDecision
    }
}
