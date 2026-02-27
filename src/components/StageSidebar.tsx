'use client';

import { stages } from '@/lib/stages_data';
import { useStageProgress } from '@/lib/hooks/useStageProgress';
import { cn } from '@/lib/utils';
import { CheckCircle2, Lock, PlayCircle, AlertTriangle } from 'lucide-react';

interface StageSidebarProps {
    productId: string;
    currentStageNumber: number;
    onSelectStage: (stageId: number) => void;
}

export function StageSidebar({ productId, currentStageNumber, onSelectStage }: StageSidebarProps) {
    const { stages: stageProgress, isLoading } = useStageProgress(productId);

    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-hide">
            {isLoading ? (
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="h-12 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-2xl" />
                    ))}
                </div>
            ) : (
                stages.map((stage) => {
                    const progress = stageProgress?.[stage.id];
                    const status = progress?.status || (stage.id === 1 ? 'in_progress' : 'locked');
                    const isActive = currentStageNumber === stage.id;
                    const isLocked = status === 'locked' && !isActive;

                    return (
                        <button
                            key={stage.id}
                            disabled={isLocked}
                            onClick={() => onSelectStage(stage.id)}
                            className={cn(
                                "flex items-center w-full p-4 rounded-2xl text-left transition-all duration-300 group relative overflow-hidden",
                                isActive
                                    ? "bg-slate-900 text-white shadow-xl shadow-slate-900/10 dark:bg-emerald-500 dark:bg-opacity-100 dark:shadow-emerald-500/10"
                                    : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-50",
                                isLocked ? "opacity-20 cursor-not-allowed grayscale" : "cursor-pointer"
                            )}
                        >
                            {isActive && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 dark:bg-white" />
                            )}

                            <div className="mr-4 flex items-center justify-center w-6">
                                {status === 'completed' ? (
                                    <CheckCircle2 className={cn("h-5 w-5", isActive ? "text-white" : "text-emerald-500")} />
                                ) : status === 'failed' ? (
                                    <AlertTriangle className="h-5 w-5 text-rose-500" />
                                ) : isLocked ? (
                                    <Lock className="h-4 w-4 opacity-40" />
                                ) : (
                                    <PlayCircle className={cn("h-5 w-5", isActive ? "text-emerald-400" : "text-slate-300")} />
                                )}
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className={cn(
                                    "text-[12px] leading-tight truncate uppercase tracking-tight",
                                    isActive ? "font-black" : "font-bold"
                                )}>
                                    {stage.name}
                                </div>
                                {isActive && (
                                    <div className="text-[8px] font-black uppercase tracking-[0.2em] mt-1 opacity-60 text-emerald-400 dark:text-white">Active Phase</div>
                                )}
                            </div>

                            {status === 'completed' && !isActive && (
                                <div className="ml-2 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            )}
                        </button>
                    );
                })
            )}
        </div>
    );
}
