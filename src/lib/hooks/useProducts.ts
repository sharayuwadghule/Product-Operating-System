import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createBrowserClient } from '@supabase/ssr'
import { Product } from '../types'
import { useState } from 'react'

export function useProducts() {
    const queryClient = useQueryClient()
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const { data: products, isLoading, error } = useQuery({
        queryKey: ['products'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            return (data as Array<{ id: string, name: string, description: string, current_stage: number }>)
                .map(p => ({
                    ...p,
                    currentStage: p.current_stage || 1
                })) as Product[]
        }
    })

    const addProduct = useMutation({
        mutationFn: async ({ name, description }: { name: string, description: string }) => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            const { data, error } = await supabase
                .from('products')
                .insert([{ name, description, user_id: user.id }])
                .select()
                .single()

            if (error) throw error
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
        }
    })

    const deleteProduct = useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase
                .from('products')
                .delete()
                .eq('id', id)

            if (error) throw error
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
        }
    })

    const renameProduct = useMutation({
        mutationFn: async ({ id, name }: { id: string, name: string }) => {
            const { error } = await supabase
                .from('products')
                .update({ name })
                .eq('id', id)

            if (error) throw error
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
        }
    })

    return {
        products,
        isLoading,
        error,
        addProduct,
        deleteProduct,
        renameProduct
    }
}
