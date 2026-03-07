import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createBrowserClient } from '@supabase/ssr'
import { useState } from 'react'
import { WeeklyReview } from '../types'

export function useWeeklyReviews(productId: string) {
    const queryClient = useQueryClient()
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const { data: reviews, isLoading, error } = useQuery({
        queryKey: ['weekly-reviews', productId],
        queryFn: async () => {
            if (!productId) return []
            try {
                const { data, error: fetchError } = await supabase
                    .from('weekly_reviews')
                    .select('*')
                    .eq('product_id', productId)
                    .order('week_start', { ascending: false })

                if (fetchError) {
                    if (fetchError.code === '42P01') return []
                    throw new Error(fetchError.message || 'Failed to fetch reviews')
                }
                return (data || []) as WeeklyReview[]
            } catch (err: any) {
                console.error('Weekly reviews fetch error:', err?.message || err)
                return []
            }
        },
        enabled: !!productId
    })

    const submitReview = useMutation({
        mutationFn: async (review: Omit<WeeklyReview, 'id' | 'created_at'>) => {
            const { data, error: upsertError } = await supabase
                .from('weekly_reviews')
                .upsert(review, { onConflict: 'product_id,week_start' })
                .select()
                .maybeSingle()

            if (upsertError) {
                throw new Error(upsertError.message || 'Failed to submit review')
            }
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['weekly-reviews', productId] })
        }
    })

    return {
        reviews: reviews || [],
        isLoading,
        error: error instanceof Error ? error.message : null,
        submitReview
    }
}
