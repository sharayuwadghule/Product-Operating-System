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
        <div className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-hide relative">
            {/* Sequential Connector Line */}
            <div className="absolute left-[31px] top-10 bottom-10 w-0.5 bg-slate-100 dark:bg-slate-800/50 hidden md:block" />

            {isLoading ? (
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="h-12 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-2xl" />
                    ))}
                </div>
            ) : (
                stages.map((stage, idx) => {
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
                                    ? "bg-white text-slate-900 shadow-xl shadow-slate-200/50 border-2 border-emerald-500/20 dark:bg-emerald-500 dark:border-white/20"
                                    : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-50 border-2 border-transparent",
                                isLocked ? "opacity-30 cursor-not-allowed grayscale-[0.5]" : "cursor-pointer"
                            )}
                        >
                            <div className="mr-5 flex items-center justify-center w-4 relative z-10">
                                {status === 'completed' ? (
                                    <div className="h-4 w-4 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                                        <CheckCircle2 className="h-3 w-3 text-white" />
                                    </div>
                                ) : status === 'failed' ? (
                                    <AlertTriangle className="h-4 w-4 text-rose-500" />
                                ) : isLocked ? (
                                    <div className="h-3 w-3 rounded-full border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900" />
                                ) : (
                                    <div className={cn(
                                        "h-4 w-4 rounded-full border-2 flex items-center justify-center",
                                        isActive ? "border-emerald-500 bg-emerald-500 animate-pulse" : "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                                    )}>
                                        <div className="h-1 w-1 rounded-full bg-white" />
                                    </div>
                                )}
                            </div>

                            <div className="min-w-0 flex-1 relative z-10">
                                <div className={cn(
                                    "text-[11px] leading-tight truncate uppercase tracking-widest",
                                    isActive ? "font-black" : "font-bold"
                                )}>
                                    {stage.name}
                                </div>
                                {isActive && (
                                    <div className="text-[7px] font-black uppercase tracking-[0.3em] mt-1 text-emerald-500 dark:text-white opacity-80 animate-pulse">
                                        Active Terminal
                                    </div>
                                )}
                            </div>

                            {!isLocked && status !== 'completed' && !isActive && (
                                <div className="h-1.5 w-1.5 rounded-full bg-slate-200 group-hover:bg-emerald-300" />
                            )}
                        </button>
                    );
                })
            )}
        </div>
    );
}
