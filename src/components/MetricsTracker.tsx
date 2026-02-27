'use client';

import { useMetrics } from '@/lib/hooks/useMetrics';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TrendingUp, Plus, Save, Activity, BarChart3, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useState } from 'react';
import { format, startOfWeek } from 'date-fns';
import { cn } from '@/lib/utils';

interface MetricsTrackerProps {
    productId: string;
}

export function MetricsTracker({ productId }: MetricsTrackerProps) {
    const { metrics, isLoading, recordMetrics } = useMetrics(productId);
    const [isAdding, setIsAdding] = useState(false);

    const currentWeekStart = startOfWeek(new Date(), { weekStartsOn: 1 });

    const [formData, setFormData] = useState({
        conversion_rate: '',
        revenue: '',
        churn_rate: '',
        notes: ''
    });

    const handleSubmit = async () => {
        await recordMetrics.mutateAsync({
            product_id: productId,
            week_start_date: format(currentWeekStart, 'yyyy-MM-dd'),
            conversion_rate: parseFloat(formData.conversion_rate),
            revenue: parseFloat(formData.revenue),
            churn_rate: parseFloat(formData.churn_rate),
            notes: formData.notes
        });

        setIsAdding(false);
        setFormData({ conversion_rate: '', revenue: '', churn_rate: '', notes: '' });
    };

    if (isLoading) return <div className="p-10 animate-pulse bg-slate-50 rounded-3xl">Loading metrics...</div>;

    const latest = metrics?.[0];
    const previous = metrics?.[1];

    const getTrend = (current?: number, prev?: number) => {
        if (!current || !prev) return null;
        const diff = current - prev;
        const percent = (diff / prev) * 100;
        return { diff, percent, isUp: diff > 0 };
    };

    return (
        <div className="flex-1 h-full overflow-y-auto p-10 space-y-12 max-w-5xl mx-auto scrollbar-hide">
            <header className="space-y-6">
                <div className="flex items-center gap-4">
                    <span className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-lg shadow-lg">
                        <TrendingUp className="h-5 w-5" />
                    </span>
                    <div className="h-0.5 w-12 bg-slate-200 dark:bg-slate-800" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 opacity-60">Industrial Growth Tracking</span>
                </div>

                <div className="flex justify-between items-end gap-10">
                    <div className="space-y-3">
                        <h2 className="text-5xl font-black tracking-tighter text-slate-900 dark:text-slate-50 uppercase leading-none">Growth Metrics</h2>
                        <p className="text-xl font-bold text-slate-500 leading-relaxed max-w-2xl">Hard data to validate if your methodology is translating into actual market value.</p>
                    </div>
                    {!isAdding && (
                        <Button
                            onClick={() => setIsAdding(true)}
                            className="h-14 px-8 rounded-2xl bg-slate-900 dark:bg-emerald-500 hover:bg-slate-800 dark:hover:bg-emerald-600 text-white font-black uppercase tracking-widest gap-3 shadow-xl"
                        >
                            <Plus className="h-5 w-5" /> Snapshot
                        </Button>
                    )}
                </div>
            </header>

            {/* Headline Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <MetricCard
                    label="Weekly Revenue"
                    value={latest?.revenue ? `$${latest.revenue}` : '-'}
                    trend={getTrend(latest?.revenue, previous?.revenue)}
                    prefix="USD"
                />
                <MetricCard
                    label="Conversion Rate"
                    value={latest?.conversion_rate ? `${latest.conversion_rate}%` : '-'}
                    trend={getTrend(latest?.conversion_rate, previous?.conversion_rate)}
                    prefix="CVR"
                />
                <MetricCard
                    label="Churn Rate"
                    value={latest?.churn_rate ? `${latest.churn_rate}%` : '-'}
                    trend={getTrend(latest?.churn_rate, previous?.churn_rate)}
                    prefix="CHURN"
                    inverseTrend
                />
            </div>

            {isAdding && (
                <Card className="border-4 border-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4">
                    <CardHeader className="p-10 bg-slate-900 border-b border-slate-800">
                        <div className="flex items-center gap-4 text-white">
                            <Activity className="h-6 w-6 text-emerald-500" />
                            <h3 className="text-2xl font-black tracking-tighter uppercase">Weekly Snapshot: {format(currentWeekStart, 'MMM d')}</h3>
                        </div>
                    </CardHeader>
                    <CardContent className="p-10 space-y-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Revenue (USD)</Label>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={formData.revenue}
                                    onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                                    className="h-14 rounded-xl border-2 border-slate-100 font-black text-lg focus:ring-emerald-500/20"
                                />
                            </div>
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Conversion (%)</Label>
                                <Input
                                    type="number"
                                    placeholder="0.0"
                                    value={formData.conversion_rate}
                                    onChange={(e) => setFormData({ ...formData, conversion_rate: e.target.value })}
                                    className="h-14 rounded-xl border-2 border-slate-100 font-black text-lg focus:ring-emerald-500/20"
                                />
                            </div>
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Churn (%)</Label>
                                <Input
                                    type="number"
                                    placeholder="0.0"
                                    value={formData.churn_rate}
                                    onChange={(e) => setFormData({ ...formData, churn_rate: e.target.value })}
                                    className="h-14 rounded-xl border-2 border-slate-100 font-black text-lg focus:ring-emerald-500/20"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Operational Notes</Label>
                            <Input
                                placeholder="Any outliers or context for this week's data?"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                className="h-14 rounded-xl border-2 border-slate-100 font-bold focus:ring-emerald-500/20"
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button
                                onClick={handleSubmit}
                                className="h-14 flex-1 rounded-xl bg-slate-900 dark:bg-emerald-500 text-white font-black uppercase tracking-widest gap-2"
                            >
                                <Save className="h-4 w-4" /> Save Snapshot
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setIsAdding(false)}
                                className="h-14 px-10 rounded-xl font-bold border-2"
                            >
                                Cancel
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="space-y-8">
                <div className="flex items-center gap-4">
                    <BarChart3 className="h-4 w-4 text-slate-400" />
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Snapshot History</h3>
                </div>

                <div className="overflow-hidden border-2 border-slate-100 dark:border-slate-800 rounded-[2rem] bg-white dark:bg-slate-900/50 shadow-sm">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                            <tr>
                                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Week Start</th>
                                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Rev</th>
                                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Conv</th>
                                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Churn</th>
                                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                            {metrics?.map((m) => (
                                <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-5 text-xs font-black text-slate-900 dark:text-slate-50">{format(new Date(m.week_start_date), 'MMM d, yyyy')}</td>
                                    <td className="px-6 py-5 text-sm font-bold text-slate-600 dark:text-slate-400">${m.revenue}</td>
                                    <td className="px-6 py-5 text-sm font-bold text-slate-600 dark:text-slate-400">{m.conversion_rate}%</td>
                                    <td className="px-6 py-5 text-sm font-bold text-slate-600 dark:text-slate-400">{m.churn_rate}%</td>
                                    <td className="px-6 py-5 text-xs font-medium text-slate-400 italic max-w-xs truncate">{m.notes || '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ label, value, trend, prefix, inverseTrend = false }: { label: string, value: string, trend: any, prefix: string, inverseTrend?: boolean }) {
    const isPositive = trend?.isUp ? !inverseTrend : inverseTrend;
    const trendColor = trend?.isUp ? (inverseTrend ? "text-rose-500" : "text-emerald-500") : (inverseTrend ? "text-emerald-500" : "text-rose-500");

    return (
        <Card className="border-2 border-slate-100 dark:border-slate-800 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group">
            <CardContent className="p-8 space-y-4">
                <div className="flex justify-between items-start">
                    <div className="space-y-1">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{label}</span>
                        <div className="text-3xl font-black text-slate-900 dark:text-slate-50 tracking-tighter">{value}</div>
                    </div>
                    <div className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-300 group-hover:bg-slate-900 dark:group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                        <Activity className="h-5 w-5" />
                    </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-1.5">
                        <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-[9px] font-black uppercase text-slate-400 border-0">{prefix}</Badge>
                    </div>
                    {trend && (
                        <div className={cn("flex items-center gap-1 text-[10px] font-black", trendColor)}>
                            {trend.isUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                            {Math.abs(Math.round(trend.percent))}%
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
