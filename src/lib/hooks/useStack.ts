import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createBrowserClient } from '@supabase/ssr'
import { StackItem } from '../types'
import { useState } from 'react'

export function useStack() {
    const queryClient = useQueryClient()
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const { data: stack, isLoading, error } = useQuery({
        queryKey: ['stack'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('user_stack')
                .select('*')
                .order('created_at', { ascending: true })

            if (error) throw error
            return data as StackItem[]
        }
    })

    const addStackItem = useMutation({
        mutationFn: async (item: Omit<StackItem, 'id' | 'created_at' | 'user_id'>) => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            const { data, error } = await supabase
                .from('user_stack')
                .insert([{
                    user_id: user.id,
                    name: item.name,
                    category: item.category,
                    url: item.url,
                    status: item.status,
                    cost: item.cost
                }])
                .select()
                .single()

            if (error) throw error
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stack'] })
        }
    })

    const deleteStackItem = useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase
                .from('user_stack')
                .delete()
                .eq('id', id)

            if (error) throw error
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stack'] })
        }
    })

    const updateStackItem = useMutation({
        mutationFn: async (item: Partial<StackItem> & { id: string }) => {
            const { error } = await supabase
                .from('user_stack')
                .update({
                    name: item.name,
                    category: item.category,
                    url: item.url,
                    status: item.status,
                    cost: item.cost
                })
                .eq('id', item.id)

            if (error) throw error
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stack'] })
        }
    })

    return {
        stack,
        isLoading,
        error,
        addStackItem,
        deleteStackItem,
        updateStackItem
    }
}
