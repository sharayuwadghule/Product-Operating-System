'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useStageProgress } from '@/lib/hooks/useStageProgress';

interface ScorecardToolProps {
    productId: string;
    stageId: number;
    artifactId: string;
}

const CRITERIA = [
    { id: 'pain', label: 'Pain Level', desc: 'Is it a "hair on fire" problem (5) or a minor annoyance (1)?' },
    { id: 'frequency', label: 'Frequency', desc: 'Does it happen daily/weekly (5) or once a year (1)?' },
    { id: 'specificity', label: 'Specificity', desc: 'Can you define EXACTLY when it happens (5) or is it vague (1)?' },
    { id: 'knowledge', label: 'Knowledge', desc: 'Do you deeply understand the workflow (5) or are you guessing (1)?' },
    { id: 'icp', label: 'ICP Clarity', desc: 'Can you name 10 people today who have this (5) or just "small biz" (1)?' },
];

export function ScorecardTool({ productId, stageId, artifactId }: ScorecardToolProps) {
    const { stages, isLoading, updateArtifact } = useStageProgress(productId);
    const progress = stages?.[stageId];
    const savedScores = progress?.artifacts[artifactId] || {};

    // Initialize scores state from saved content
    const [scores, setScores] = useState({ pain: 0, frequency: 0, specificity: 0, knowledge: 0, icp: 0 });

    useEffect(() => {
        if (savedScores && Object.keys(savedScores).length > 0) {
            setScores(prev => ({ ...prev, ...savedScores }));
        }
    }, [savedScores]);

    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const isReady = totalScore >= 18;

    const updateScore = (id: string, value: number) => {
        const newScores = { ...scores, [id]: value };
        setScores(newScores);
        updateArtifact.mutate({
            stageNumber: stageId,
            artifactType: artifactId,
            content: newScores
        });
    };

    if (isLoading) return <div className="p-10 animate-pulse bg-slate-50 rounded-2xl">Loading scorecard...</div>;

    return (
        <Card className={cn("border-2 transition-all duration-500", isReady ? "border-emerald-200/50 shadow-lg shadow-emerald-500/5" : "border-slate-200")}>
            <CardHeader className="p-8 pb-4">
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-slate-50">Problem Scorecard</CardTitle>
                        <CardDescription className="font-bold text-slate-500">Target Score: <span className="text-emerald-600 font-black">≥ 18 points</span></CardDescription>
                    </div>
                    <div className={cn(
                        "text-3xl font-black px-6 py-4 rounded-2xl h-fit shadow-inner transition-colors duration-500",
                        isReady ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400 dark:bg-slate-800"
                    )}>
                        {totalScore}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-8 p-8 pt-6">
                <div className="space-y-8">
                    {CRITERIA.map((item) => (
                        <div key={item.id} className="space-y-4">
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 opacity-80">{item.label}</Label>
                                    <p className="text-xs text-slate-400 font-bold">{item.desc}</p>
                                </div>
                                <span className="text-xl font-black text-slate-900 dark:text-slate-50">{scores[item.id as keyof typeof scores] || '-'}</span>
                            </div>
                            <div className="flex justify-between gap-2">
                                {[1, 2, 3, 4, 5].map((val) => (
                                    <button
                                        key={val}
                                        onClick={() => updateScore(item.id, val)}
                                        className={cn(
                                            "flex-1 h-12 rounded-xl text-sm font-black transition-all border-2",
                                            scores[item.id as keyof typeof scores] === val
                                                ? "bg-slate-900 text-white border-slate-900 shadow-xl dark:bg-emerald-500 dark:border-emerald-500 scale-105"
                                                : "bg-white hover:bg-slate-50 border-slate-100 text-slate-300 dark:bg-slate-900 dark:border-slate-800 dark:hover:bg-slate-800"
                                        )}
                                    >
                                        {val}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
                    {isReady ? (
                        <div className="bg-emerald-50/50 dark:bg-emerald-950/20 border-2 border-emerald-100 dark:border-emerald-900/30 p-5 rounded-2xl flex items-start gap-4">
                            <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-black text-emerald-800 dark:text-emerald-400 text-sm italic">Ready to Proceed</h4>
                                <p className="text-xs text-emerald-700/80 dark:text-emerald-400/60 font-bold mt-1 leading-relaxed">The problem intensity is high enough to justify building. You have reached industrial viability.</p>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-amber-50/50 dark:bg-amber-950/20 border-2 border-amber-100 dark:border-amber-900/30 p-5 rounded-2xl flex items-start gap-4">
                            <AlertCircle className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-black text-amber-800 dark:text-amber-400 text-sm italic">Below Threshold</h4>
                                <p className="text-xs text-amber-700/80 dark:text-amber-400/60 font-bold mt-1 leading-relaxed">The business thesis is weak. A score below 18 implies high market risk. Do not proceed without industrial-level pivot.</p>
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
