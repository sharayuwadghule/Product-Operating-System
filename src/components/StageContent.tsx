'use client';

import { Stage } from '@/lib/types';
import { useProductStore } from '@/lib/store';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info, AlertTriangle, CheckCircle, ArrowRight, ClipboardCheck, BookOpen, FileText, Zap, Circle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ScorecardTool } from './ScorecardTool';
import { ProblemStatementTool } from './ProblemStatementTool';
import { cn } from '@/lib/utils';

interface StageContentProps {
    productId: string;
    stage: Stage;
}

export function StageContent({ productId, stage }: StageContentProps) {
    const { productProgress, toggleChecklistItem, updateArtifact, completeStage } = useProductStore();

    if (!productProgress || !stage) return <div>Loading stage...</div>;

    const progress = productProgress[productId]?.[stage.id] || { status: 'locked', checklist: {}, artifacts: {} };
    const isCompleted = progress.status === 'completed';

    const entryCriteriaMet = stage.entryCriteria.every((_, idx) => progress.checklist[`entry-${idx}`]);
    const exitCriteriaMet = stage.exitCriteria.every((_, idx) => progress.checklist[`exit-${idx}`]);
    const artifactsMet = stage.artifacts.every(art => !art.isMandatory || (progress.artifacts[art.id] && progress.artifacts[art.id].length > 0));

    const canComplete = entryCriteriaMet && exitCriteriaMet && artifactsMet;

    const handleComplete = () => {
        if (canComplete) {
            completeStage(productId, stage.id);
        }
    };

    return (
        <div className="flex-1 h-full overflow-y-auto p-10 space-y-10 max-w-5xl mx-auto">
            {/* Stage Header */}
            <header className="space-y-4">
                <div className="flex items-center gap-3">
                    <span className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-black text-sm border border-primary/20">
                        {stage.id}
                    </span>
                    <div className="h-px w-8 bg-border" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">Active Stage Lifecycle</span>
                </div>

                <div className="flex justify-between items-end gap-8">
                    <div className="space-y-2">
                        <h2 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-slate-50 uppercase">{stage.name}</h2>
                        <p className="text-lg font-medium text-muted-foreground leading-relaxed max-w-2xl">{stage.goal}</p>
                    </div>
                    {isCompleted && (
                        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl mb-1">
                            <CheckCircle className="h-4 w-4 text-emerald-600" />
                            <span className="text-xs font-black text-emerald-700 uppercase tracking-widest">Validated</span>
                        </div>
                    )}
                </div>
            </header>

            <Tabs defaultValue="guide" className="w-full">
                <TabsList className="h-12 w-fit bg-slate-100 dark:bg-slate-900 p-1.5 rounded-xl border border-border">
                    <TabsTrigger value="guide" className="px-6 rounded-lg font-bold text-xs gap-2 data-[state=active]:shadow-sm">
                        <BookOpen className="h-3.5 w-3.5" /> Guide
                    </TabsTrigger>
                    <TabsTrigger value="artifacts" className="px-6 rounded-lg font-bold text-xs gap-2 data-[state=active]:shadow-sm">
                        <FileText className="h-3.5 w-3.5" /> Artifacts
                    </TabsTrigger>
                    <TabsTrigger value="checklist" className="px-6 rounded-lg font-bold text-xs gap-2 data-[state=active]:shadow-sm">
                        <ClipboardCheck className="h-3.5 w-3.5" /> Checklist
                    </TabsTrigger>
                    <TabsTrigger value="decision" className="px-6 rounded-lg font-bold text-xs gap-2 data-[state=active]:shadow-sm">
                        <Zap className="h-3.5 w-3.5" /> Decision
                    </TabsTrigger>
                </TabsList>

                {/* GUIDE TAB */}
                <TabsContent value="guide" className="space-y-8 mt-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {stage.instructions.map((section, idx) => (
                            <Card key={idx} className="border-border shadow-sm overflow-hidden bg-card">
                                <div className="p-5 border-b border-border/50 bg-slate-50/50 dark:bg-slate-900/50">
                                    <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">{section.title}</h4>
                                </div>
                                <CardContent className="p-6">
                                    <ul className="space-y-4">
                                        {section.content.map((line, i) => (
                                            <li key={i} className="flex gap-3 text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                                                <span className="h-1.5 w-1.5 rounded-full bg-primary/40 shrink-0 mt-2" />
                                                {line}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-4">Market Signals</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <SignalCard title="Ready Signal" content={stage.statusSignals.ready || 'No signal defined'} type="ready" />
                            <SignalCard title="Weak Signal" content={stage.statusSignals.weak || 'No signal defined'} type="weak" />
                            <SignalCard title="Failure Mode" content={stage.statusSignals.fail || 'No signal defined'} type="fail" />
                        </div>
                    </div>
                </TabsContent>

                {/* ARTIFACTS TAB */}
                <TabsContent value="artifacts" className="space-y-6 mt-10">
                    <Card className="border-border">
                        <CardHeader className="border-b border-border/50 p-6">
                            <CardTitle className="text-lg font-black tracking-tight uppercase">Mandatory Artifacts</CardTitle>
                            <CardDescription className="text-sm font-medium">Verify your methodology with tangible output.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 space-y-10">
                            {stage.artifacts.map((art) => {
                                if (stage.id === 1 && art.id === 'scorecard') {
                                    return <ScorecardTool key={art.id} productId={productId} stageId={stage.id} artifactId={art.id} />;
                                }

                                if (stage.id === 1 && art.id === 'problem_statement') {
                                    return <ProblemStatementTool key={art.id} productId={productId} stageId={stage.id} artifactId={art.id} />;
                                }

                                return (
                                    <div key={art.id} className="space-y-3">
                                        <div className="flex justify-between items-end">
                                            <div className="space-y-1">
                                                <label className="text-sm font-black tracking-tight text-foreground uppercase">
                                                    {art.name} {art.isMandatory && <span className="text-destructive">*</span>}
                                                </label>
                                                <p className="text-xs text-muted-foreground font-medium">{art.description}</p>
                                            </div>
                                            <Badge variant="secondary" className="text-[10px] uppercase font-bold px-2 py-0 h-4 rounded-full">{art.type}</Badge>
                                        </div>

                                        {art.type === 'text' || art.type === 'link' ? (
                                            <Textarea
                                                placeholder={`Enter your ${art.name}...`}
                                                value={progress.artifacts[art.id] || ''}
                                                onChange={(e) => updateArtifact(productId, stage.id, art.id, e.target.value)}
                                                disabled={isCompleted}
                                                className="bg-slate-50 dark:bg-slate-900 border-border rounded-xl p-4 min-h-[120px] focus:ring-primary/20"
                                            />
                                        ) : (
                                            <Input
                                                type="text"
                                                placeholder="Paste file URL or content link..."
                                                value={progress.artifacts[art.id] || ''}
                                                onChange={(e) => updateArtifact(productId, stage.id, art.id, e.target.value)}
                                                disabled={isCompleted}
                                                className="bg-slate-50 dark:bg-slate-900 border-border rounded-xl h-12 px-4 focus:ring-primary/20"
                                            />
                                        )}
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* CHECKLIST TAB */}
                <TabsContent value="checklist" className="space-y-8 mt-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <ChecklistCard
                            title="Entry Criteria"
                            description="Baseline requirements to initiate stage"
                            items={stage.entryCriteria}
                            prefix="entry"
                            progress={progress}
                            productId={productId}
                            stageId={stage.id}
                            isCompleted={isCompleted}
                            toggleItem={toggleChecklistItem}
                        />
                        <ChecklistCard
                            title="Exit Criteria"
                            description="Proof points required for transition"
                            items={stage.exitCriteria}
                            prefix="exit"
                            progress={progress}
                            productId={productId}
                            stageId={stage.id}
                            isCompleted={isCompleted}
                            toggleItem={toggleChecklistItem}
                        />
                    </div>
                </TabsContent>

                {/* DECISION TAB */}
                <TabsContent value="decision" className="mt-10">
                    <Card className="border-primary/30 shadow-xl shadow-primary/5 bg-slate-50/50 dark:bg-slate-900/50 overflow-hidden">
                        <div className="p-8 border-b border-border space-y-2">
                            <h3 className="text-2xl font-black tracking-tighter uppercase">Stage Decision</h3>
                            <p className="text-muted-foreground font-medium">Verify your readiness for the next lifecycle phase.</p>
                        </div>
                        <CardContent className="p-8 space-y-8">
                            <div className="grid gap-4">
                                <StatusRow label="Entry Criteria" status={entryCriteriaMet} />
                                <StatusRow label="Mandatory Artifacts" status={artifactsMet} />
                                <StatusRow label="Exit Criteria" status={exitCriteriaMet} />
                            </div>

                            <div className="pt-6">
                                <Button
                                    className={cn(
                                        "w-full h-14 text-base font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl transition-all",
                                        isCompleted ? "bg-emerald-600 hover:bg-emerald-600 opacity-100" : "bg-primary hover:bg-primary/90"
                                    )}
                                    disabled={!canComplete || isCompleted}
                                    onClick={handleComplete}
                                >
                                    {isCompleted ? "Stage Completed" : "Advance to next life stage"}
                                    {!isCompleted && <ArrowRight className="ml-3 h-5 w-5" />}
                                </Button>
                                {!canComplete && !isCompleted && (
                                    <p className="text-xs text-center font-bold text-destructive mt-4 uppercase tracking-widest opacity-80">
                                        Requirements incomplete
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

function SignalCard({ title, content, type }: { title: string, content: string, type: 'ready' | 'weak' | 'fail' }) {
    const styles = {
        ready: "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-400",
        weak: "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-400",
        fail: "bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-400"
    };

    return (
        <div className={cn("p-4 rounded-xl border space-y-2", styles[type])}>
            <h5 className="text-[10px] font-black uppercase tracking-widest opacity-70">{title}</h5>
            <p className="text-xs font-bold leading-relaxed">{content}</p>
        </div>
    );
}

function ChecklistCard({ title, description, items, prefix, progress, productId, stageId, isCompleted, toggleItem }: any) {
    return (
        <Card className="border-border shadow-sm">
            <CardHeader className="p-6 border-b border-border/50">
                <CardTitle className="text-sm font-black uppercase tracking-widest">{title}</CardTitle>
                <CardDescription className="text-xs font-medium">{description}</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
                {items.map((crit: any, idx: number) => {
                    const id = `${prefix}-${idx}`;
                    return (
                        <div key={id} className="flex items-start gap-3 group cursor-pointer" onClick={() => !isCompleted && toggleItem(productId, stageId, id)}>
                            <div className={cn(
                                "h-5 w-5 shrink-0 rounded-md border-2 flex items-center justify-center transition-all",
                                !!progress.checklist[id] ? "bg-primary border-primary" : "border-slate-300 dark:border-slate-700"
                            )}>
                                {!!progress.checklist[id] && <CheckCircle className="h-3.5 w-3.5 text-white" />}
                            </div>
                            <label className="text-[13px] font-medium leading-tight text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors cursor-pointer">
                                {crit}
                            </label>
                        </div>
                    );
                })}
            </CardContent>
        </Card>
    );
}

function StatusRow({ label, status }: { label: string, status: boolean }) {
    return (
        <div className="flex justify-between items-center py-3 border-b border-border/50">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">{label}</span>
            <div className={cn(
                "flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                status ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30" : "bg-slate-100 text-slate-400 dark:bg-slate-800"
            )}>
                {status ? "Criteria Met" : "Incomplete"}
                {status ? <CheckCircle className="h-3 w-3" /> : <Circle className="h-3 w-3" />}
            </div>
        </div>
    );
}
