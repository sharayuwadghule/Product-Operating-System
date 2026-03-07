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
            try {
                const { data, error: fetchError } = await supabase
                    .from('products')
                    .select('*')
                    .order('created_at', { ascending: false })

                if (fetchError) {
                    if (fetchError.code === '42P01') return []
                    throw new Error(fetchError.message || 'Failed to fetch products')
                }
                if (!data) return []
                return (data as any[]).map(p => ({
                    ...p,
                    currentStage: p.current_stage || 1
                })) as Product[]
            } catch (err: any) {
                console.error('Products fetch error:', err?.message || err)
                return []
            }
        }
    })

    const addProduct = useMutation({
        mutationFn: async ({ name, description }: { name: string, description: string }) => {
            // NUCLEAR DIAGNOSTIC FETCH
            const { data: { session }, error: sessionError } = await supabase.auth.getSession()

            if (sessionError) {
                console.error('Session error:', sessionError);
                throw new Error('Failed to verify session: ' + sessionError.message);
            }

            if (!session?.user) {
                console.error('No active session found in addProduct mutation');
                throw new Error('No active session found. Please try signing out and in again.');
            }

            console.log('--- DIAGNOSTIC WORKSPACE CREATION ---');
            console.log('User ID from Session:', session.user.id);
            console.log('Payload:', { name, description });

            const { data, error: insertError } = await supabase
                .from('products')
                .insert([{
                    name,
                    description,
                    user_id: session.user.id // Explicitly pass to be 100% sure
                }])
                .select()
                .single()

            if (insertError) {
                console.error('SYSTEM REJECTION LOG:', JSON.stringify(insertError, null, 2));
                console.error('RAW ERROR OBJECT:', insertError);

                // Nuclear Alert for the user
                const errorStr = `DB Error: ${insertError.message}\nCode: ${insertError.code}\nDetails: ${insertError.details}\nHint: ${insertError.hint}`;
                alert(errorStr);

                throw new Error(insertError.message || 'Database rejection');
            }

            console.log('Workspace established successfully:', data?.id);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
        }
    })

    const deleteProduct = useMutation({
        mutationFn: async (id: string) => {
            const { error: deleteError } = await supabase
                .from('products')
                .delete()
                .eq('id', id)

            if (deleteError) throw new Error(deleteError.message)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
        }
    })

    const renameProduct = useMutation({
        mutationFn: async ({ id, name }: { id: string, name: string }) => {
            const { error: updateError } = await supabase
                .from('products')
                .update({ name })
                .eq('id', id)

            if (updateError) throw new Error(updateError.message)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
        }
    })

    return {
        products: products || [],
        isLoading,
        error: error instanceof Error ? error.message : null,
        addProduct,
        deleteProduct,
        renameProduct
    }
}
