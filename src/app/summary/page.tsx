'use client';

import { useProductStore } from '@/lib/store';
import { Sidebar } from '@/components/Sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    BarChart3,
    TrendingUp,
    AlertTriangle,
    ArrowUpRight,
    CheckCircle2,
    Timer,
    Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';

export default function PhaseSummaryPage() {
    const products = useProductStore((state) => state.products);
    const isAuthenticated = useProductStore((state) => state.isAuthenticated);
    const router = useRouter();
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setHydrated(true);
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    if (!hydrated || !isAuthenticated) return null;

    const validationProducts = products.filter(p => p.currentStage <= 3);
    const buildProducts = products.filter(p => p.currentStage > 3 && p.currentStage <= 6);
    const scaleProducts = products.filter(p => p.currentStage > 6);

    const stats = [
        {
            label: "Pipeline Health",
            value: "Healthy",
            icon: Activity,
            subText: "9 active workspaces",
            color: "text-emerald-500",
            bg: "bg-emerald-50 dark:bg-emerald-950/20"
        },
        {
            label: "Avg. Velocity",
            value: "12 Days",
            icon: Timer,
            subText: "Per stage completion",
            color: "text-green-500",
            bg: "bg-green-50 dark:bg-green-950/20"
        },
        {
            label: "Success Rate",
            value: "68%",
            icon: TrendingUp,
            subText: "+12% from last month",
            color: "text-amber-500",
            bg: "bg-amber-50 dark:bg-amber-950/20"
        }
    ];

    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar />

            <main className="flex-1 pl-64 flex flex-col">
                <header className="h-16 border-b border-border flex items-center px-8 sticky top-0 bg-background/80 backdrop-blur-sm z-30">
                    <h1 className="font-bold text-lg flex items-center gap-2">
                        <BarChart3 className="h-5 w-5 text-primary" />
                        Portfolio Insights
                    </h1>
                </header>

                <div className="p-8 space-y-8 max-w-7xl">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-3xl font-black tracking-tight">Phase Summary</h2>
                        <p className="text-muted-foreground font-medium">Data-driven overview of your systematic build process.</p>
                    </div>

                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {stats.map((stat) => (
                            <Card key={stat.label} className="border-border shadow-sm">
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={cn("p-2 rounded-lg", stat.bg)}>
                                            <stat.icon className={cn("h-5 w-5", stat.color)} />
                                        </div>
                                        <div className="flex items-center text-[10px] font-bold text-emerald-500 gap-0.5">
                                            <ArrowUpRight className="h-3 w-3" />
                                            100%
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{stat.label}</div>
                                        <div className="text-2xl font-black tracking-tight">{stat.value}</div>
                                        <div className="text-[11px] font-medium text-muted-foreground">{stat.subText}</div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Pipeline Distribution */}
                        <Card className="border-border">
                            <CardHeader>
                                <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Workload Distribution</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <DistributionRow
                                    label="Validation"
                                    count={validationProducts.length}
                                    total={products.length}
                                    color="bg-green-500"
                                />
                                <DistributionRow
                                    label="Build"
                                    count={buildProducts.length}
                                    total={products.length}
                                    color="bg-amber-500"
                                />
                                <DistributionRow
                                    label="Scale"
                                    count={scaleProducts.length}
                                    total={products.length}
                                    color="bg-emerald-500"
                                />
                            </CardContent>
                        </Card>

                        {/* Recent Wins / Bottlenecks */}
                        <Card className="border-border">
                            <CardHeader>
                                <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Strategic Alerts</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-start gap-3 p-4 rounded-xl bg-green-50/50 dark:bg-green-950/10 border border-green-100 dark:border-green-900/50">
                                    <AlertTriangle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                                    <div>
                                        <div className="text-sm font-bold text-green-900 dark:text-green-300">Market Validation Gap</div>
                                        <div className="text-xs text-green-700/80 dark:text-green-400/80 mt-1 leading-relaxed">
                                            You currently have no products in Stage 2. Consider initiating a new discovery cycle soon.
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/50">
                                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                                    <div>
                                        <div className="text-sm font-bold text-emerald-900 dark:text-emerald-300">Phase Transition Success</div>
                                        <div className="text-xs text-emerald-700/80 dark:text-emerald-400/80 mt-1 leading-relaxed">
                                            Stage 4 conversion is at an all-time high. Your MVP building process is optimized.
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Detailed Stage Table Concept */}
                    <Card className="border-border overflow-hidden">
                        <div className="p-6 border-b border-border bg-slate-50/50 dark:bg-slate-900/50">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Portfolio Breakdown</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="border-b border-border bg-slate-50/30 dark:bg-slate-900/10 text-[10px] uppercase font-bold tracking-widest text-muted-foreground/70">
                                    <tr>
                                        <th className="px-6 py-4">Product</th>
                                        <th className="px-6 py-4">Current Phase</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Progress</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {products.map((p) => (
                                        <tr key={p.id} className="text-sm hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-colors">
                                            <td className="px-6 py-4 font-bold">{p.name}</td>
                                            <td className="px-6 py-4 text-xs font-medium">
                                                {p.currentStage <= 3 ? "Validation" : p.currentStage <= 6 ? "Build" : "Scale"}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant="outline" className="text-[10px] uppercase tracking-tighter">Stage {p.currentStage}</Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right font-mono text-xs opacity-60">
                                                {Math.round((p.currentStage / 9) * 100)}%
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    );
}

function DistributionRow({ label, count, total, color }: { label: string, count: number, total: number, color: string }) {
    const percentage = total > 0 ? (count / total) * 100 : 0;

    return (
        <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
                <span className="font-bold tracking-tight">{label}</span>
                <span className="text-muted-foreground font-medium">{count} Workspaces</span>
            </div>
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                    className={cn("h-full transition-all duration-1000", color)}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
