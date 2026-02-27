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

    const { data: decisions, isLoading } = useQuery({
        queryKey: ['decisions', productId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('decisions')
                .select('*')
                .eq('product_id', productId)
                .order('created_at', { ascending: false })

            if (error) throw error
            return data as Decision[]
        }
    })

    const recordDecision = useMutation({
        mutationFn: async (decision: Omit<Decision, 'id' | 'created_at'>) => {
            const { data, error } = await supabase
                .from('decisions')
                .insert([decision])
                .select()

            if (error) throw error
            return data[0]
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['decisions', productId] })
        }
    })

    return {
        decisions,
        isLoading,
        recordDecision
    }
}
