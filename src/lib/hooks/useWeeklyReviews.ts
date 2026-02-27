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

    const { data: reviews, isLoading } = useQuery({
        queryKey: ['weekly-reviews', productId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('weekly_reviews')
                .select('*')
                .eq('product_id', productId)
                .order('week_start', { ascending: false })

            if (error) throw error
            return data as WeeklyReview[]
        }
    })

    const submitReview = useMutation({
        mutationFn: async (review: Omit<WeeklyReview, 'id' | 'created_at'>) => {
            const { data, error } = await supabase
                .from('weekly_reviews')
                .upsert(review, { onConflict: 'product_id,week_start' })
                .select()

            if (error) throw error
            return data[0]
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['weekly-reviews', productId] })
        }
    })

    return {
        reviews,
        isLoading,
        submitReview
    }
}
