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
            try {
                const { data, error: fetchError } = await supabase
                    .from('user_stack')
                    .select('*')
                    .order('created_at', { ascending: true })

                if (fetchError) {
                    if (fetchError.code === '42P01') return []
                    throw new Error(fetchError.message || 'Failed to fetch stack')
                }
                return (data || []) as StackItem[]
            } catch (err: any) {
                console.error('Stack fetch error:', err?.message || err)
                return []
            }
        }
    })

    const addStackItem = useMutation({
        mutationFn: async (item: Omit<StackItem, 'id' | 'created_at' | 'user_id'>) => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            const { data, error: insertError } = await supabase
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
                .maybeSingle()

            if (insertError) {
                throw new Error(insertError.message || 'Failed to add stack item')
            }
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stack'] })
        }
    })

    const deleteStackItem = useMutation({
        mutationFn: async (id: string) => {
            const { error: deleteError } = await supabase
                .from('user_stack')
                .delete()
                .eq('id', id)

            if (deleteError) {
                throw new Error(deleteError.message || 'Failed to delete item')
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stack'] })
        }
    })

    const updateStackItem = useMutation({
        mutationFn: async (item: Partial<StackItem> & { id: string }) => {
            const { error: updateError } = await supabase
                .from('user_stack')
                .update({
                    name: item.name,
                    category: item.category,
                    url: item.url,
                    status: item.status,
                    cost: item.cost
                })
                .eq('id', item.id)

            if (updateError) {
                throw new Error(updateError.message || 'Failed to update item')
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stack'] })
        }
    })

    return {
        stack: stack || [],
        isLoading,
        error: error instanceof Error ? error.message : null,
        addStackItem,
        deleteStackItem,
        updateStackItem
    }
}
