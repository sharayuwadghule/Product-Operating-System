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

    const { data: metrics, isLoading } = useQuery({
        queryKey: ['metrics', productId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('metrics_snapshots')
                .select('*')
                .eq('product_id', productId)
                .order('week_start_date', { ascending: false })

            if (error) throw error
            return data as MetricSnapshot[]
        }
    })

    const recordMetrics = useMutation({
        mutationFn: async (snapshot: Omit<MetricSnapshot, 'id'>) => {
            const { data, error } = await supabase
                .from('metrics_snapshots')
                .upsert(snapshot, { onConflict: 'product_id,week_start_date' })
                .select()

            if (error) throw error
            return data[0]
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['metrics', productId] })
        }
    })

    return {
        metrics,
        isLoading,
        recordMetrics
    }
}
