'use client';

import { useDecisions } from '@/lib/hooks/useDecisions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, ArrowRight, Skull, TrendingUp, Anchor } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface DecisionLogProps {
    productId: string;
}

export function DecisionLog({ productId }: DecisionLogProps) {
    const { decisions, isLoading } = useDecisions(productId);

    if (isLoading) return <div className="p-10 animate-pulse bg-slate-50 rounded-3xl">Loading decision log...</div>;

    const getDecisionIcon = (type: string) => {
        switch (type) {
            case 'enter_stage': return <Anchor className="h-4 w-4" />;
            case 'exit_stage': return <ArrowRight className="h-4 w-4" />;
            case 'pivot': return <Zap className="h-4 w-4" />;
            case 'kill': return <Skull className="h-4 w-4" />;
            case 'scale': return <TrendingUp className="h-4 w-4" />;
            default: return <Zap className="h-4 w-4" />;
        }
    };

    const getDecisionColor = (type: string) => {
        switch (type) {
            case 'enter_stage': return 'bg-blue-500 hover:bg-blue-600';
            case 'exit_stage': return 'bg-emerald-500 hover:bg-emerald-600';
            case 'pivot': return 'bg-amber-500 hover:bg-amber-600';
            case 'kill': return 'bg-rose-500 hover:bg-rose-600';
            case 'scale': return 'bg-purple-500 hover:bg-purple-600';
            default: return 'bg-slate-500';
        }
    };

    return (
        <div className="flex-1 h-full overflow-y-auto p-10 space-y-12 max-w-5xl mx-auto scrollbar-hide">
            <header className="space-y-6">
                <div className="flex items-center gap-4">
                    <span className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-lg shadow-lg">
                        <Zap className="h-5 w-5" />
                    </span>
                    <div className="h-0.5 w-12 bg-slate-200 dark:bg-slate-800" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 opacity-60">Governance & Audit Trail</span>
                </div>

                <div className="space-y-3">
                    <h2 className="text-5xl font-black tracking-tighter text-slate-900 dark:text-slate-50 uppercase leading-none">Decision Log</h2>
                    <p className="text-xl font-bold text-slate-500 leading-relaxed max-w-2xl">The industrial record of every strategic pivot and stage gate transition.</p>
                </div>
            </header>

            {!decisions || decisions.length === 0 ? (
                <div className="h-[400px] border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem] flex flex-col items-center justify-center text-center p-12 space-y-4">
                    <div className="h-16 w-16 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center border-2 border-slate-100 dark:border-slate-800">
                        <Zap className="h-8 w-8 text-slate-300" />
                    </div>
                    <div>
                        <h3 className="text-lg font-black uppercase tracking-tight text-slate-900 dark:text-slate-50">No strategic records</h3>
                        <p className="text-sm font-bold text-slate-400 max-w-[280px] mx-auto mt-2">Strategic decisions are automatically recorded during stage transitions and pivots.</p>
                    </div>
                </div>
            ) : (
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-1 before:bg-slate-100 dark:before:bg-slate-800">
                    {decisions.map((decision) => (
                        <div key={decision.id} className="relative pl-12 group">
                            <div className={cn(
                                "absolute left-0 h-10 w-10 rounded-xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110",
                                getDecisionColor(decision.decision_type)
                            )}>
                                {getDecisionIcon(decision.decision_type)}
                            </div>

                            <Card className="border-2 border-slate-100 dark:border-slate-800 rounded-[1.5rem] overflow-hidden group-hover:border-slate-300 dark:group-hover:border-slate-700 transition-all">
                                <CardHeader className="p-6 pb-2">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-3">
                                                <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest border-2">
                                                    {decision.decision_type.replace('_', ' ')}
                                                </Badge>
                                                {decision.stage_number && (
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                        Stage {decision.stage_number}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-2">
                                                {format(new Date(decision.created_at), 'MMMM d, yyyy • h:mm a')}
                                            </p>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-6 pt-4">
                                    <p className="text-base font-bold text-slate-700 dark:text-slate-300 leading-relaxed italic border-l-4 border-slate-100 dark:border-slate-800 pl-4 py-1">
                                        &ldquo;{decision.rationale}&rdquo;
                                    </p>

                                    {Object.keys(decision.metrics_context || {}).length > 0 && (
                                        <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                            <h5 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Contextual Metrics</h5>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                {Object.entries(decision.metrics_context).map(([k, v]) => (
                                                    <div key={k}>
                                                        <div className="text-[10px] font-bold text-slate-500 uppercase">{k.replace('_', ' ')}</div>
                                                        <div className="text-sm font-black text-slate-900 dark:text-slate-50">{String(v)}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
