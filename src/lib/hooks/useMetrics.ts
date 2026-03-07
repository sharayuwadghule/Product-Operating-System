import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createBrowserClient } from '@supabase/ssr'
import { useState } from 'react'
import { MetricSnapshot } from '../types'

export function useMetrics(productId: string) {
    const queryClient = useQueryClient()
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const { data: metrics, isLoading, error } = useQuery({
        queryKey: ['metrics', productId],
        queryFn: async () => {
            if (!productId) return []
            try {
                const { data, error: fetchError } = await supabase
                    .from('metrics_snapshots')
                    .select('*')
                    .eq('product_id', productId)
                    .order('week_start_date', { ascending: false })

                if (fetchError) {
                    if (fetchError.code === '42P01') return []
                    throw new Error(fetchError.message || 'Failed to fetch metrics')
                }
                return (data || []) as MetricSnapshot[]
            } catch (err: any) {
                console.error('Metrics fetch error:', err?.message || err)
                return []
            }
        },
        enabled: !!productId
    })

    const recordMetrics = useMutation({
        mutationFn: async (snapshot: Omit<MetricSnapshot, 'id'>) => {
            const { data, error: upsertError } = await supabase
                .from('metrics_snapshots')
                .upsert(snapshot, { onConflict: 'product_id,week_start_date' })
                .select()
                .maybeSingle()

            if (upsertError) {
                throw new Error(upsertError.message || 'Failed to record metrics')
            }
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['metrics', productId] })
        }
    })

    return {
        metrics: metrics || [],
        isLoading,
        error: error instanceof Error ? error.message : null,
        recordMetrics
    }
}
