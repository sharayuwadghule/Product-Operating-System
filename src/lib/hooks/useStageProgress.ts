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

function createDefaultProgress() {
    const progress: Record<number, StageProgressView> = {}
    for (let i = 1; i <= 9; i++) {
        progress[i] = {
            status: 'locked',
            checklist: {},
            artifacts: {}
        }
    }
    return progress
}

export function useStageProgress(productId: string) {
    const queryClient = useQueryClient()
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const { data: stages, isLoading, error } = useQuery({
        queryKey: ['stage-progress', productId],
        queryFn: async () => {
            if (!productId) return createDefaultProgress()

            try {
                // Fetch stage progress history from product_stages
                const { data: historyData, error: historyError } = await supabase
                    .from('product_stages')
                    .select('*')
                    .eq('product_id', productId)

                if (historyError && historyError.code !== '42P01') {
                    throw new Error(historyError.message || 'Failed to fetch stage history')
                }

                // Fetch artifacts from stage_artifacts
                const { data: artifactsData, error: artifactsError } = await supabase
                    .from('stage_artifacts')
                    .select('*')
                    .eq('product_id', productId)

                if (artifactsError && artifactsError.code !== '42P01') {
                    throw new Error(artifactsError.message || 'Failed to fetch stage artifacts')
                }

                // Reconstruct the stage state
                const progress = createDefaultProgress()

                // Map historical records
                historyData?.forEach((record: any) => {
                    progress[record.stage_number] = {
                        ...progress[record.stage_number],
                        status: record.status,
                        entryDate: record.started_at,
                        exitDate: record.completed_at
                    }
                })

                // Map artifacts
                artifactsData?.forEach((art: any) => {
                    const stageNum = art.stage_number
                    if (progress[stageNum]) {
                        if (art.artifact_type === 'checklist') {
                            progress[stageNum].checklist = art.content || {}
                        } else {
                            progress[stageNum].artifacts[art.artifact_type] = art.content || {}
                        }
                    }
                })

                return progress
            } catch (err: any) {
                console.error('Stage progress fetch error:', err?.message || err)
                return createDefaultProgress()
            }
        },
        enabled: !!productId
    })

    const updateStageStatus = useMutation({
        mutationFn: async ({ stageNumber, status }: { stageNumber: number, status: 'in_progress' | 'completed' | 'failed' }) => {
            const entry: any = {
                product_id: productId,
                stage_number: stageNumber,
                status: status
            }

            if (status === 'in_progress') entry.started_at = new Date().toISOString()
            if (status === 'completed' || status === 'failed') entry.completed_at = new Date().toISOString()

            const { error: upsertError } = await supabase
                .from('product_stages')
                .upsert(entry, { onConflict: 'product_id,stage_number' })

            if (upsertError) {
                throw new Error(upsertError.message || 'Failed to update stage status')
            }

            if (status === 'completed' || status === 'failed') {
                const { error: decisionError } = await supabase.from('decisions').insert([{
                    product_id: productId,
                    stage_number: stageNumber,
                    decision_type: status === 'completed' ? 'exit_stage' : 'kill',
                    rationale: `Stage ${stageNumber} marked as ${status} via system gate.`,
                    metrics_context: {}
                }])
                if (decisionError) console.error('Failed to log decision:', decisionError.message)
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stage-progress', productId] })
            queryClient.invalidateQueries({ queryKey: ['products'] })
        }
    })

    const toggleChecklistItem = useMutation({
        mutationFn: async ({ stageNumber, description, isCompleted }: { stageNumber: number, description: string, isCompleted: boolean }) => {
            const { data: existing } = await supabase
                .from('stage_artifacts')
                .select('*')
                .match({ product_id: productId, stage_number: stageNumber, artifact_type: 'checklist' })
                .maybeSingle()

            const newContent = existing ? { ...existing.content, [description]: isCompleted } : { [description]: isCompleted }

            const { error: upsertError } = await supabase
                .from('stage_artifacts')
                .upsert({
                    product_id: productId,
                    stage_number: stageNumber,
                    artifact_type: 'checklist',
                    content: newContent,
                    updated_at: new Date().toISOString()
                }, { onConflict: 'product_id,stage_number,artifact_type' })

            if (upsertError) {
                throw new Error(upsertError.message || 'Failed to toggle checklist')
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stage-progress', productId] })
        }
    })

    const updateArtifact = useMutation({
        mutationFn: async ({ stageNumber, artifactType, content }: { stageNumber: number, artifactType: string, content: any }) => {
            const { error: upsertError } = await supabase
                .from('stage_artifacts')
                .upsert({
                    product_id: productId,
                    stage_number: stageNumber,
                    artifact_type: artifactType,
                    content: content,
                    updated_at: new Date().toISOString()
                }, { onConflict: 'product_id,stage_number,artifact_type' })

            if (upsertError) {
                throw new Error(upsertError.message || 'Failed to update artifact')
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stage-progress', productId] })
        }
    })

    const completeStage = useMutation({
        mutationFn: async ({ stageNumber, rationale }: { stageNumber: number, rationale?: string }) => {
            const { error: finishError } = await supabase
                .from('product_stages')
                .update({ status: 'completed', completed_at: new Date().toISOString() })
                .match({ product_id: productId, stage_number: stageNumber })

            if (finishError) throw new Error(finishError.message || 'Failed to finish stage')

            await supabase.from('decisions').insert([{
                product_id: productId,
                stage_number: stageNumber,
                decision_type: 'exit_stage',
                rationale: rationale || `Standard exit from Stage ${stageNumber} after meeting all criteria.`,
                metrics_context: {}
            }])

            const nextStage = stageNumber + 1
            if (nextStage <= 9) {
                await supabase
                    .from('product_stages')
                    .upsert({
                        product_id: productId,
                        stage_number: nextStage,
                        status: 'in_progress',
                        started_at: new Date().toISOString()
                    }, { onConflict: 'product_id,stage_number' })

                await supabase
                    .from('products')
                    .update({ current_stage: nextStage })
                    .eq('id', productId)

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
        stages: stages || createDefaultProgress(),
        isLoading,
        error: error instanceof Error ? error.message : null,
        toggleChecklistItem,
        updateArtifact,
        completeStage,
        updateStageStatus
    }
}
