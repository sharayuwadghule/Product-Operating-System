import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createBrowserClient } from '@supabase/ssr'
import { useState } from 'react'
import { StageProgress as IStageProgress } from '../types'

export interface StageProgressView {
    status: 'in_progress' | 'completed' | 'failed' | 'locked'
    entryDate?: string
    exitDate?: string
    checklist: Record<string, boolean>
    artifacts: Record<string, any>
}

export function useStageProgress(productId: string) {
    const queryClient = useQueryClient()
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const { data: stages, isLoading } = useQuery({
        queryKey: ['stage-progress', productId],
        queryFn: async () => {
            // Fetch stage progress history
            const { data: historyData, error: historyError } = await supabase
                .from('stage_progress')
                .select('*')
                .eq('product_id', productId)

            if (historyError) throw historyError

            // Fetch artifacts (which now contain our flexible tool data)
            const { data: artifactsData, error: artifactsError } = await supabase
                .from('artifacts')
                .select('*')
                .eq('product_id', productId)

            if (artifactsError) throw artifactsError

            // Reconstruct the stage state
            const progress: Record<number, StageProgressView> = {}

            // Initialize all possible 9 stages as locked by default
            for (let i = 1; i <= 9; i++) {
                progress[i] = {
                    status: 'locked',
                    checklist: {},
                    artifacts: {}
                }
            }

            // Map historical records
            historyData?.forEach((record: any) => {
                progress[record.stage_number] = {
                    ...progress[record.stage_number],
                    status: record.status,
                    entryDate: record.entry_date,
                    exitDate: record.exit_date
                }
            })

            // Map artifacts (Stage tools store their JSON here)
            artifactsData?.forEach((art: any) => {
                const stageNum = art.stage_number
                // If it's a tool artifact, we store it in artifacts map
                // If it's a checklist artifact (custom type), we map to checklist
                if (art.artifact_type === 'checklist') {
                    progress[stageNum].checklist = art.content || {}
                } else {
                    progress[stageNum].artifacts[art.artifact_type] = art.content || {}
                }
            })

            return progress
        }
    })

    const updateStageStatus = useMutation({
        mutationFn: async ({ stageNumber, status }: { stageNumber: number, status: 'in_progress' | 'completed' | 'failed' }) => {
            const entry: Partial<IStageProgress> = {
                product_id: productId,
                stage_number: stageNumber,
                status: status
            }

            if (status === 'completed' || status === 'failed') {
                (entry as any).exit_date = new Date().toISOString()
            }

            const { error } = await supabase
                .from('stage_progress')
                .upsert(entry, { onConflict: 'product_id,stage_number' })

            if (error) throw error

            // Log the decision automatically if it's a major transition
            if (status === 'completed' || status === 'failed') {
                await supabase.from('decisions').insert([{
                    product_id: productId,
                    stage_number: stageNumber,
                    decision_type: status === 'completed' ? 'exit_stage' : 'kill',
                    rationale: `Stage ${stageNumber} marked as ${status} via system gate.`,
                    metrics_context: {}
                }])
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stage-progress', productId] })
            queryClient.invalidateQueries({ queryKey: ['products'] })
        }
    })

    const toggleChecklistItem = useMutation({
        mutationFn: async ({ stageNumber, description, isCompleted }: { stageNumber: number, description: string, isCompleted: boolean }) => {
            // Get current checklist artifact
            const { data: existing } = await supabase
                .from('artifacts')
                .select('*')
                .match({ product_id: productId, stage_number: stageNumber, artifact_type: 'checklist' })
                .single()

            const newContent = existing ? { ...existing.content, [description]: isCompleted } : { [description]: isCompleted }

            const { error } = await supabase
                .from('artifacts')
                .upsert({
                    product_id: productId,
                    stage_number: stageNumber,
                    artifact_type: 'checklist',
                    content: newContent,
                    updated_at: new Date().toISOString()
                }, { onConflict: 'product_id,stage_number,artifact_type' })

            if (error) throw error
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stage-progress', productId] })
        }
    })

    const updateArtifact = useMutation({
        mutationFn: async ({ stageNumber, artifactType, content }: { stageNumber: number, artifactType: string, content: any }) => {
            const { error } = await supabase
                .from('artifacts')
                .upsert({
                    product_id: productId,
                    stage_number: stageNumber,
                    artifact_type: artifactType,
                    content: content,
                    updated_at: new Date().toISOString()
                }, { onConflict: 'product_id,stage_number,artifact_type' })

            if (error) throw error
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stage-progress', productId] })
        }
    })

    const completeStage = useMutation({
        mutationFn: async ({ stageNumber, rationale }: { stageNumber: number, rationale?: string }) => {
            // 1. Mark current stage as completed
            const { error: finishError } = await supabase
                .from('stage_progress')
                .update({ status: 'completed', exit_date: new Date().toISOString() })
                .match({ product_id: productId, stage_number: stageNumber })

            if (finishError) throw finishError

            // 2. Log the Decision
            await supabase.from('decisions').insert([{
                product_id: productId,
                stage_number: stageNumber,
                decision_type: 'exit_stage',
                rationale: rationale || `Standard exit from Stage ${stageNumber} after meeting all criteria.`,
                metrics_context: {}
            }])

            // 3. Open next stage
            const nextStage = stageNumber + 1
            if (nextStage <= 9) {
                await supabase
                    .from('stage_progress')
                    .upsert({
                        product_id: productId,
                        stage_number: nextStage,
                        status: 'in_progress',
                        entry_date: new Date().toISOString()
                    }, { onConflict: 'product_id,stage_number' })

                // Update product root current_stage
                await supabase
                    .from('products')
                    .update({ current_stage: nextStage })
                    .eq('id', productId)

                // Log entry decision
                await supabase.from('decisions').insert([{
                    product_id: productId,
                    stage_number: nextStage,
                    decision_type: 'enter_stage',
                    rationale: `Automatically entered Stage ${nextStage} after completing Stage ${stageNumber}.`,
                    metrics_context: {}
                }])
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stage-progress', productId] })
            queryClient.invalidateQueries({ queryKey: ['products'] })
        }
    })

    return {
        stages,
        isLoading,
        toggleChecklistItem,
        updateArtifact,
        completeStage,
        updateStageStatus
    }
}
