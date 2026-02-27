'use client';

import { useWeeklyReviews } from '@/lib/hooks/useWeeklyReviews';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Calendar, Plus, Save, History, Target, ListChecks, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { format, startOfWeek, addDays } from 'date-fns';
import { cn } from '@/lib/utils';

interface WeeklyReviewProps {
    productId: string;
}

export function WeeklyReview({ productId }: WeeklyReviewProps) {
    const { reviews, isLoading, submitReview } = useWeeklyReviews(productId);
    const [isWriting, setIsWriting] = useState(false);

    // Default current week
    const currentWeekStart = startOfWeek(new Date(), { weekStartsOn: 1 });

    const [formData, setFormData] = useState({
        summary: '',
        actions: ''
    });

    const handleSubmit = async () => {
        if (!formData.summary.trim()) return;

        await submitReview.mutateAsync({
            product_id: productId,
            week_start: format(currentWeekStart, 'yyyy-MM-dd'),
            summary: formData.summary,
            actions_for_next_week: formData.actions.split('\n').filter(a => a.trim() !== '')
        });

        setIsWriting(false);
        setFormData({ summary: '', actions: '' });
    };

    if (isLoading) return <div className="p-10 animate-pulse bg-slate-50 rounded-3xl">Loading CEO rhythm...</div>;

    return (
        <div className="flex-1 h-full overflow-y-auto p-10 space-y-12 max-w-5xl mx-auto scrollbar-hide">
            <header className="space-y-6">
                <div className="flex items-center gap-4">
                    <span className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-lg shadow-lg">
                        <Calendar className="h-5 w-5" />
                    </span>
                    <div className="h-0.5 w-12 bg-slate-200 dark:bg-slate-800" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 opacity-60">Industrial CEO Rhythm</span>
                </div>

                <div className="flex justify-between items-end gap-10">
                    <div className="space-y-3">
                        <h2 className="text-5xl font-black tracking-tighter text-slate-900 dark:text-slate-50 uppercase leading-none">Weekly Review</h2>
                        <p className="text-xl font-bold text-slate-500 leading-relaxed max-w-2xl">The weekly sync with yourself to ensure the methodology isn&apos;t being cheated.</p>
                    </div>
                    {!isWriting && (
                        <Button
                            onClick={() => setIsWriting(true)}
                            className="h-14 px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black uppercase tracking-widest gap-3 shadow-xl shadow-emerald-500/20"
                        >
                            <Plus className="h-5 w-5" /> New Review
                        </Button>
                    )}
                </div>
            </header>

            {isWriting && (
                <Card className="border-4 border-emerald-500/30 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4">
                    <CardHeader className="p-10 bg-emerald-500/5 border-b border-emerald-500/10">
                        <div className="flex items-center gap-4 text-emerald-600">
                            <Calendar className="h-6 w-6" />
                            <h3 className="text-2xl font-black tracking-tighter uppercase">Week of {format(currentWeekStart, 'MMMM d, yyyy')}</h3>
                        </div>
                    </CardHeader>
                    <CardContent className="p-10 space-y-10">
                        <div className="space-y-4">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Executive Summary</Label>
                            <Textarea
                                placeholder="What actually happened this week? Be brutally honest about market response."
                                value={formData.summary}
                                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                                className="min-h-[160px] rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 p-6 font-bold focus:ring-emerald-500/20 focus:border-emerald-500"
                            />
                        </div>

                        <div className="space-y-4">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Commitments for Next Week (Enter one per line)</Label>
                            <Textarea
                                placeholder="What specific proof points will you obtain next week?"
                                value={formData.actions}
                                onChange={(e) => setFormData({ ...formData, actions: e.target.value })}
                                className="min-h-[120px] rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 p-6 font-bold focus:ring-emerald-500/20 focus:border-emerald-500"
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button
                                onClick={handleSubmit}
                                className="h-14 flex-1 rounded-xl bg-slate-900 dark:bg-emerald-500 text-white font-black uppercase tracking-widest gap-2 shadow-lg"
                            >
                                <Save className="h-4 w-4" /> Commit Review
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setIsWriting(false)}
                                className="h-14 px-10 rounded-xl font-bold border-2"
                            >
                                Cancel
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="space-y-10">
                <div className="flex items-center gap-4">
                    <History className="h-4 w-4 text-slate-400" />
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Historical Rhythm</h3>
                </div>

                {!reviews || reviews.length === 0 ? (
                    <div className="p-20 text-center border-2 border-dashed border-slate-100 dark:border-slate-900 rounded-[3rem]">
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">No reviews committed yet</p>
                    </div>
                ) : (
                    <div className="grid gap-10">
                        {reviews.map((review) => (
                            <Card key={review.id} className="border-2 border-slate-100 dark:border-slate-800 rounded-[2rem] overflow-hidden group hover:border-slate-200 transition-all">
                                <CardHeader className="p-8 border-b border-slate-50 dark:border-slate-900">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-black text-xs">
                                                W{format(new Date(review.week_start), 'w')}
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg font-black tracking-tight uppercase">Week of {format(new Date(review.week_start), 'MMMM d')}</CardTitle>
                                                <CardDescription className="font-bold text-[10px] uppercase tracking-widest text-slate-400">{format(new Date(review.week_start), 'yyyy')}</CardDescription>
                                            </div>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-8 space-y-8">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <Target className="h-3.5 w-3.5" />
                                            <span className="text-[9px] font-black uppercase tracking-widest">Summary</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-700 dark:text-slate-300 leading-relaxed italic">
                                            &ldquo;{review.summary}&rdquo;
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <ListChecks className="h-3.5 w-3.5" />
                                            <span className="text-[9px] font-black uppercase tracking-widest">Commitments</span>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {review.actions_for_next_week.map((action, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                                                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{action}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
