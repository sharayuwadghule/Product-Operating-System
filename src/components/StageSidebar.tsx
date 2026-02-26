'use client';

import { stages } from '@/lib/stages_data';
import { useProductStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { CheckCircle2, Lock, PlayCircle, Circle } from 'lucide-react';

interface StageSidebarProps {
    productId: string;
    currentStageNumber: number;
    onSelectStage: (stageId: number) => void;
}

export function StageSidebar({ productId, currentStageNumber, onSelectStage }: StageSidebarProps) {
    const productProgress = useProductStore((state) => state.productProgress[productId] || {});

    return (
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
            {stages.map((stage) => {
                const progress = productProgress[stage.id];
                const status = progress?.status || 'locked';
                const isActive = currentStageNumber === stage.id;
                const isLocked = status === 'locked';

                return (
                    <button
                        key={stage.id}
                        disabled={isLocked}
                        onClick={() => onSelectStage(stage.id)}
                        className={cn(
                            "flex items-center w-full p-2.5 rounded-lg text-left transition-all duration-200 group relative",
                            isActive
                                ? "bg-white dark:bg-slate-900 shadow-sm border border-border text-primary font-bold"
                                : "text-muted-foreground/70 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 hover:text-foreground",
                            isLocked ? "opacity-30 cursor-not-allowed grayscale" : "cursor-pointer"
                        )}
                    >
                        {isActive && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-primary rounded-r-full" />
                        )}

                        <div className="mr-3 flex items-center justify-center w-5">
                            {status === 'completed' ? (
                                <CheckCircle2 className="h-4 w-4 text-green-400" />
                            ) : isLocked ? (
                                <Lock className="h-3.5 w-3.5" />
                            ) : (
                                <PlayCircle className={cn("h-4 w-4", isActive ? "text-primary" : "text-slate-400")} />
                            )}
                        </div>

                        <div className="min-w-0 flex-1">
                            <div className="text-[13px] leading-tight truncate">{stage.name}</div>
                            {isActive && (
                                <div className="text-[10px] text-primary/70 uppercase tracking-widest mt-0.5 font-black">Active Stage</div>
                            )}
                        </div>
                    </button>
                );
            })}
        </div>
    );
}
