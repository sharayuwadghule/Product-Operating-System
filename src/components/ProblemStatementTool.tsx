'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Quote } from 'lucide-react';
import { useStageProgress } from '@/lib/hooks/useStageProgress';

interface ProblemStatementToolProps {
    productId: string;
    stageId: number;
    artifactId: string;
}

export function ProblemStatementTool({ productId, stageId, artifactId }: ProblemStatementToolProps) {
    const { stages, isLoading, updateArtifact } = useStageProgress(productId);
    const progress = stages?.[stageId];
    const savedData = progress?.artifacts[artifactId] || {};

    // Initialize state
    const [data, setData] = useState({ target: '', context: '', problem: '', impact: '' });

    useEffect(() => {
        if (savedData && Object.keys(savedData).length > 0) {
            setData(prev => ({ ...prev, ...savedData }));
        }
    }, [savedData]);

    const updateField = (field: string, value: string) => {
        const newData = { ...data, [field]: value };
        setData(newData);
        updateArtifact.mutate({
            stageNumber: stageId,
            artifactType: artifactId,
            content: newData
        });
    };

    const finalStatement =
        data.target && data.context && data.problem && data.impact
            ? `${data.target} struggle to ${data.context} because of ${data.problem}, which results in ${data.impact}.`
            : "Complete the fields below to generate your one-sentence problem statement.";

    if (isLoading) return <div className="p-10 animate-pulse bg-slate-50 rounded-3xl">Loading tool...</div>;

    return (
        <Card className="border-2 border-slate-200 dark:border-slate-800 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-500">
            <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 p-8">
                <CardTitle className="flex items-center gap-4 text-xl font-black uppercase tracking-tight text-slate-900 dark:text-slate-50">
                    <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <Quote className="h-5 w-5 text-white" />
                    </div>
                    Precision Problem Engine
                </CardTitle>
                <CardDescription className="font-bold text-slate-500 opacity-80 mt-1">Industrial discipline starts with defining the exact friction point.</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
                <div className="p-8 bg-slate-950 dark:bg-black rounded-3xl border-2 border-slate-900 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.15),transparent)] pointer-events-none group-hover:opacity-100 transition-opacity" />
                    <p className="italic text-xl text-emerald-400 font-bold leading-relaxed relative z-10 text-center">
                        &ldquo;{finalStatement}&rdquo;
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">The Target (Who?)</Label>
                        <Input
                            placeholder="e.g. Sales Managers at SaaS companies"
                            value={data.target}
                            onChange={(e) => updateField('target', e.target.value)}
                            className="h-14 border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl focus:ring-emerald-500/20 focus:border-emerald-500 font-bold"
                        />
                    </div>
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">The Context (When?)</Label>
                        <Input
                            placeholder="e.g. when trying to predict quarterly revenue"
                            value={data.context}
                            onChange={(e) => updateField('context', e.target.value)}
                            className="h-14 border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl focus:ring-emerald-500/20 focus:border-emerald-500 font-bold"
                        />
                    </div>
                    <div className="space-y-3 md:col-span-2">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">The Root Problem (What?)</Label>
                        <Textarea
                            placeholder="e.g. incomplete data in the CRM"
                            value={data.problem}
                            onChange={(e) => updateField('problem', e.target.value)}
                            rows={3}
                            className="border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl p-6 focus:ring-emerald-500/20 focus:border-emerald-500 font-bold resize-none"
                        />
                    </div>
                    <div className="space-y-3 md:col-span-2">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">The Negative Impact (So what?)</Label>
                        <Input
                            placeholder="e.g. they miss their targets by 20%"
                            value={data.impact}
                            onChange={(e) => updateField('impact', e.target.value)}
                            className="h-14 border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl focus:ring-emerald-500/20 focus:border-emerald-500 font-bold"
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
