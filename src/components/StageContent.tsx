'use client';

import { Stage } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle, ArrowRight, BookOpen, FileText, Zap, Circle, ClipboardCheck } from 'lucide-react';
import { ScorecardTool } from './ScorecardTool';
import { ProblemStatementTool } from './ProblemStatementTool';
import { useStageProgress, StageProgressView } from '@/lib/hooks/useStageProgress';
import { cn } from '@/lib/utils';

interface StageContentProps {
    productId: string;
    stage: Stage;
}

export function StageContent({ productId, stage }: StageContentProps) {
    const {
        stages: stageProgress,
        isLoading,
        toggleChecklistItem,
        updateArtifact,
        completeStage
    } = useStageProgress(productId);

    if (isLoading || !stage) return (
        <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Initializing Stage Engine...</p>
            </div>
        </div>
    );

    const progress = stageProgress?.[stage.id] || { status: 'locked', checklist: {}, artifacts: {} };
    const isCompleted = progress.status === 'completed';

    const entryCriteriaMet = stage.entryCriteria.every((_, idx) => progress.checklist[`entry-${idx}`]);
    const exitCriteriaMet = stage.exitCriteria.every((_, idx) => progress.checklist[`exit-${idx}`]);

    // For artifacts, check if mandatory items have content
    const artifactsMet = stage.artifacts.every(art => {
        if (!art.isMandatory) return true;
        const artifactData = progress.artifacts[art.id];
        if (!artifactData) return false;

        // If it's an object (from a tool), check if it has data
        if (typeof artifactData === 'object') {
            return Object.keys(artifactData).length > 0;
        }

        // If it's a string, check length
        return String(artifactData).length > 0;
    });

    const canComplete = entryCriteriaMet && exitCriteriaMet && artifactsMet;

    const handleComplete = () => {
        if (canComplete) {
            completeStage.mutate({
                stageNumber: stage.id,
                rationale: `Stage ${stage.id} (${stage.name}) validated by user after meeting all industrial checkpoints.`
            });
        }
    };

    return (
        <div className="flex-1 h-full overflow-y-auto p-10 space-y-12 max-w-5xl mx-auto scrollbar-hide">
            {/* Stage Header */}
            <header className="space-y-6">
                <div className="flex items-center gap-4">
                    <span className="h-10 w-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-emerald-500/20">
                        {stage.id}
                    </span>
                    <div className="h-0.5 w-12 bg-slate-200 dark:bg-slate-800" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 opacity-60">Systematic Lifecycle Stage</span>
                </div>

                <div className="flex justify-between items-end gap-10">
                    <div className="space-y-3">
                        <h2 className="text-5xl font-black tracking-tighter text-slate-900 dark:text-slate-50 uppercase leading-none">{stage.name}</h2>
                        <p className="text-xl font-bold text-slate-500 leading-relaxed max-w-2xl">{stage.goal}</p>
                    </div>
                    {isCompleted && (
                        <div className="flex items-center gap-3 px-6 py-3 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-500/20 animate-in fade-in zoom-in-95">
                            <CheckCircle className="h-5 w-5" />
                            <span className="text-xs font-black uppercase tracking-[0.1em]">Validated Phase</span>
                        </div>
                    )}
                </div>
            </header>

            <Tabs defaultValue="guide" className="w-full">
                <TabsList className="h-14 w-fit bg-slate-100 dark:bg-slate-900 p-2 rounded-2xl border-2 border-slate-200/50 dark:border-slate-800/50">
                    <TabsTrigger value="guide" className="px-8 rounded-xl font-black text-[10px] uppercase tracking-widest gap-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-lg">
                        <BookOpen className="h-4 w-4" /> Guide
                    </TabsTrigger>
                    <TabsTrigger value="artifacts" className="px-8 rounded-xl font-black text-[10px] uppercase tracking-widest gap-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-lg">
                        <FileText className="h-4 w-4" /> Artifacts
                    </TabsTrigger>
                    <TabsTrigger value="checklist" className="px-8 rounded-xl font-black text-[10px] uppercase tracking-widest gap-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-lg">
                        <ClipboardCheck className="h-4 w-4" /> Checklist
                    </TabsTrigger>
                    <TabsTrigger value="decision" className="px-8 rounded-xl font-black text-[10px] uppercase tracking-widest gap-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-lg">
                        <Zap className="h-4 w-4 text-amber-500" /> Decision
                    </TabsTrigger>
                </TabsList>

                {/* GUIDE TAB */}
                <TabsContent value="guide" className="space-y-10 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {stage.instructions.map((section, idx) => (
                            <Card key={idx} className="border-2 border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden bg-white dark:bg-slate-900/50 group hover:border-emerald-500/30 transition-all duration-500">
                                <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/80">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{section.title}</h4>
                                </div>
                                <CardContent className="p-8">
                                    <ul className="space-y-6">
                                        {section.content.map((line, i) => (
                                            <li key={i} className="flex gap-4 text-sm font-bold leading-relaxed text-slate-600 dark:text-slate-400">
                                                <div className="h-2 w-2 rounded-full bg-emerald-500/40 shrink-0 mt-1.5" />
                                                {line}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6">Market Response Signals</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <SignalCard title="Ready Signal" content={stage.statusSignals.ready || 'No signal defined'} type="ready" />
                            <SignalCard title="Weak Signal" content={stage.statusSignals.weak || 'No signal defined'} type="weak" />
                            <SignalCard title="Failure Mode" content={stage.statusSignals.fail || 'No signal defined'} type="fail" />
                        </div>
                    </div>
                </TabsContent>

                {/* ARTIFACTS TAB */}
                <TabsContent value="artifacts" className="space-y-10 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Card className="border-2 border-slate-100 dark:border-slate-800 rounded-[2.5rem] overflow-hidden shadow-sm">
                        <CardHeader className="border-b border-slate-100 dark:border-slate-800 p-8 bg-slate-50/30 dark:bg-slate-900/30">
                            <CardTitle className="text-xl font-black tracking-tight uppercase text-slate-900 dark:text-slate-50">Industrial Outputs</CardTitle>
                            <CardDescription className="font-bold text-slate-500">Evidence of methodology execution.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-10 space-y-12">
                            {stage.artifacts.map((art) => {
                                if (stage.id === 1 && art.id === 'scorecard') {
                                    return <ScorecardTool key={art.id} productId={productId} stageId={stage.id} artifactId={art.id} />;
                                }

                                if (stage.id === 1 && art.id === 'problem_statement') {
                                    return <ProblemStatementTool key={art.id} productId={productId} stageId={stage.id} artifactId={art.id} />;
                                }

                                return (
                                    <div key={art.id} className="space-y-4">
                                        <div className="flex justify-between items-end">
                                            <div className="space-y-1">
                                                <label className="text-xs font-black tracking-[0.1em] text-slate-900 dark:text-slate-50 uppercase">
                                                    {art.name} {art.isMandatory && <span className="text-emerald-500">*</span>}
                                                </label>
                                                <p className="text-[11px] text-slate-500 font-bold">{art.description}</p>
                                            </div>
                                            <Badge className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 text-[9px] uppercase font-black px-3 py-1 rounded-full border-0">{art.type}</Badge>
                                        </div>

                                        {art.type === 'text' || art.type === 'link' ? (
                                            <Textarea
                                                placeholder={`Enter your ${art.name}...`}
                                                value={progress.artifacts[art.id] || ''}
                                                onChange={(e) => updateArtifact.mutate({ stageNumber: stage.id, artifactType: art.id, content: e.target.value })}
                                                disabled={isCompleted}
                                                className="bg-slate-50/50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800 rounded-2xl p-6 min-h-[160px] focus:ring-emerald-500/20 focus:border-emerald-500 font-bold transition-all"
                                            />
                                        ) : (
                                            <Input
                                                type="text"
                                                placeholder="Paste file URL or content link..."
                                                value={progress.artifacts[art.id] || ''}
                                                onChange={(e) => updateArtifact.mutate({ stageNumber: stage.id, artifactType: art.id, content: e.target.value })}
                                                disabled={isCompleted}
                                                className="bg-slate-50/50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800 h-14 px-6 rounded-2xl focus:ring-emerald-500/20 focus:border-emerald-500 font-bold transition-all"
                                            />
                                        )}
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* CHECKLIST TAB */}
                <TabsContent value="checklist" className="space-y-10 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <ChecklistCard
                            title="Entry Checkpoints"
                            description="Requirements for baseline initiation"
                            items={stage.entryCriteria}
                            prefix="entry"
                            progress={progress}
                            stageId={stage.id}
                            isCompleted={isCompleted}
                            toggleItem={toggleChecklistItem}
                        />
                        <ChecklistCard
                            title="Exit Checkpoints"
                            description="Industrial proof points for transition"
                            items={stage.exitCriteria}
                            prefix="exit"
                            progress={progress}
                            stageId={stage.id}
                            isCompleted={isCompleted}
                            toggleItem={toggleChecklistItem}
                        />
                    </div>
                </TabsContent>

                {/* DECISION TAB */}
                <TabsContent value="decision" className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Card className="border-2 border-emerald-500/30 shadow-[0_32px_64px_-16px_rgba(16,185,129,0.1)] bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden">
                        <div className="p-10 border-b border-slate-100 dark:border-slate-800 space-y-2 bg-emerald-500/5">
                            <h3 className="text-3xl font-black tracking-tighter uppercase text-slate-900 dark:text-slate-50">Gate Review</h3>
                            <p className="text-slate-500 font-bold">Industrial governance: Advance only when methodology is satisfied.</p>
                        </div>
                        <CardContent className="p-12 space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <StatusCard label="Entry Checks" status={entryCriteriaMet} />
                                <StatusCard label="Artifact Quality" status={artifactsMet} />
                                <StatusCard label="Exit Checks" status={exitCriteriaMet} />
                            </div>

                            <div className="pt-8">
                                <Button
                                    className={cn(
                                        "w-full h-20 text-lg font-black uppercase tracking-[0.25em] rounded-[2rem] shadow-2xl transition-all duration-500 group",
                                        isCompleted
                                            ? "bg-emerald-500 text-white opacity-100 cursor-default"
                                            : canComplete
                                                ? "bg-slate-900 dark:bg-emerald-500 text-white hover:scale-[1.02] hover:shadow-emerald-500/30 active:scale-[0.98]"
                                                : "bg-slate-100 text-slate-400 dark:bg-slate-800 cursor-not-allowed border-2 border-slate-200 dark:border-slate-700 shadow-none"
                                    )}
                                    disabled={!canComplete || isCompleted}
                                    onClick={handleComplete}
                                >
                                    {isCompleted ? "Transition Verified" : "Execute Stage Promotion"}
                                    {!isCompleted && canComplete && <ArrowRight className="ml-4 h-6 w-6 group-hover:translate-x-2 transition-transform" />}
                                </Button>
                                {!canComplete && !isCompleted && (
                                    <div className="flex items-center justify-center gap-2 mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-rose-500">
                                        <Circle className="h-2 w-2 fill-rose-500 animate-pulse" />
                                        Incomplete Industrial Checkpoints
                                    </div>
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
        ready: "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-800 text-emerald-800 dark:text-emerald-400",
        weak: "bg-amber-50/50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-800 text-amber-800 dark:text-amber-400",
        fail: "bg-rose-50/50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-800 text-rose-800 dark:text-rose-400"
    };

    return (
        <div className={cn("p-6 rounded-[1.5rem] border-2 space-y-3 transition-transform hover:scale-105 duration-300", styles[type])}>
            <h5 className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60">{title}</h5>
            <p className="text-xs font-bold leading-relaxed italic">&ldquo;{content}&rdquo;</p>
        </div>
    );
}

interface ChecklistCardProps {
    title: string;
    description: string;
    items: string[];
    prefix: string;
    progress: StageProgressView;
    stageId: number;
    isCompleted: boolean;
    toggleItem: any;
}

function ChecklistCard({ title, description, items, prefix, progress, stageId, isCompleted, toggleItem }: ChecklistCardProps) {
    return (
        <Card className="border-2 border-slate-100 dark:border-slate-800 rounded-[2rem] shadow-sm bg-white dark:bg-slate-900/50 overflow-hidden">
            <CardHeader className="p-8 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 dark:text-slate-50">{title}</CardTitle>
                <CardDescription className="text-xs font-bold text-slate-500">{description}</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
                {items.map((crit: string, idx: number) => {
                    const id = `${prefix}-${idx}`;
                    const checked = !!progress.checklist[id];
                    return (
                        <div
                            key={id}
                            className={cn(
                                "flex items-start gap-4 p-4 rounded-2xl border-2 transition-all duration-300 group cursor-pointer",
                                checked ? "bg-emerald-500/5 border-emerald-500/20" : "bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-slate-800"
                            )}
                            onClick={() => !isCompleted && toggleItem.mutate({ stageNumber: stageId, description: id, isCompleted: !checked })}
                        >
                            <div className={cn(
                                "h-6 w-6 shrink-0 rounded-lg border-2 flex items-center justify-center transition-all duration-300",
                                checked ? "bg-emerald-500 border-emerald-500 shadow-lg shadow-emerald-500/20" : "border-slate-200 dark:border-slate-700 group-hover:border-emerald-500/50"
                            )}>
                                {checked && <CheckCircle className="h-4 w-4 text-white" />}
                            </div>
                            <label className={cn(
                                "text-[13px] font-bold leading-tight transition-colors duration-300",
                                checked ? "text-slate-900 dark:text-slate-50" : "text-slate-500 dark:text-slate-400"
                            )}>
                                {crit}
                            </label>
                        </div>
                    );
                })}
            </CardContent>
        </Card>
    );
}

function StatusCard({ label, status }: { label: string, status: boolean }) {
    return (
        <div className={cn(
            "p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all duration-500",
            status
                ? "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                : "bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800 text-slate-400"
        )}>
            <div className={cn(
                "h-10 w-10 rounded-full flex items-center justify-center border-2 transition-all",
                status ? "bg-white/20 border-white" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
            )}>
                {status ? <CheckCircle className="h-5 w-5 text-white" /> : <Circle className="h-4 w-4 text-slate-200 dark:text-slate-700" />}
            </div>
            <span className={cn(
                "text-[10px] font-black uppercase tracking-[0.2em]",
                status ? "text-white" : "text-slate-400"
            )}>{label}</span>
            <span className="text-[9px] font-bold uppercase opacity-80">{status ? 'Check Verified' : 'Action Required'}</span>
        </div>
    );
}
