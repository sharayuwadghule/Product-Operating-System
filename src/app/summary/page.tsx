'use client';

import { Sidebar } from '@/components/Sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    BarChart3,
    TrendingUp,
    AlertTriangle,
    CheckCircle2,
    Timer,
    Activity,
    ArrowUpRight,
    Search,
    Filter,
    SlidersHorizontal,
    LayoutGrid,
    List
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useProducts } from '@/lib/hooks/useProducts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function PhaseSummaryPage() {
    const { products, isLoading } = useProducts();

    if (isLoading) {
        return (
            <div className="flex min-h-screen bg-white text-slate-900 items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Calculating Portfolio Insights...</p>
                </div>
            </div>
        );
    }

    const safeProducts = products || [];
    const validationProducts = safeProducts.filter(p => p.currentStage <= 3);
    const buildProducts = safeProducts.filter(p => p.currentStage > 3 && p.currentStage <= 6);
    const scaleProducts = safeProducts.filter(p => p.currentStage > 6);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0, 0.55, 0.45, 1] }
        }
    };

    return (
        <motion.div
            className="flex min-h-screen bg-white text-slate-900"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <Sidebar />

            <main className="flex-1 pl-64 flex flex-col">
                {/* Top Header - 1:1 Match with Dashboard */}
                <motion.header
                    className="h-16 border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 bg-white/80 backdrop-blur-sm z-30"
                    variants={itemVariants}
                >
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative w-full max-w-md group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-green-600" />
                            <Input
                                placeholder="Search insights & trends..."
                                className="pl-10 h-9 bg-slate-50 border-slate-200 rounded-lg text-sm focus:border-green-500 focus:ring-green-500"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button size="sm" className="h-9 px-4 font-bold rounded-lg shadow-sm bg-green-600 hover:bg-green-700">
                            Download Report
                        </Button>
                    </div>
                </motion.header>

                <motion.div
                    className="p-8 pb-16 flex-1 space-y-8"
                    variants={itemVariants}
                >
                    <motion.div
                        className="flex flex-col gap-1"
                        variants={itemVariants}
                    >
                        <h2 className="text-2xl font-bold tracking-tight">Portfolio Summary</h2>
                        <p className="text-sm text-muted-foreground">Aggregated performance and health metrics across your systematic build engine.</p>
                    </motion.div>

                    {/* Industrial KPI Cards - Aligned with Dashboard Stat Logic */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <PhaseStat label="Pipeline Health" count="Healthy" color="bg-green-500" />
                        <PhaseStat label="Avg. Velocity" count="12 Days" color="bg-amber-500" />
                        <PhaseStat label="Success Rate" count="88%" color="bg-emerald-500" />
                    </div>

                    {/* Toolbar - Aligned with Dashboard Toolbelt */}
                    <motion.div
                        className="flex items-center justify-between border-b border-slate-200 pb-4"
                        variants={itemVariants}
                    >
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="h-8 text-xs font-semibold gap-2 border-slate-200 bg-white hover:bg-green-50 hover:border-green-300">
                                <Filter className="h-3.5 w-3.5 opacity-60" />
                                Model: All Products
                            </Button>
                            <Button variant="outline" size="sm" className="h-8 text-xs font-semibold gap-2 border-slate-200 bg-white hover:bg-green-50 hover:border-green-300">
                                <SlidersHorizontal className="h-3.5 w-3.5 opacity-60" />
                                Timeframe: 30 Days
                            </Button>
                        </div>
                        <div className="flex items-center bg-slate-100 p-1 rounded-lg">
                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md bg-white shadow-sm">
                                <Activity className="h-3.5 w-3.5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md text-slate-400">
                                <TrendingUp className="h-3.5 w-3.5" />
                            </Button>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Phase Distribution Card */}
                        <motion.div variants={itemVariants}>
                            <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-green-500/5 transition-all duration-500 h-full">
                                <CardHeader className="p-8 border-b border-slate-50">
                                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Asset Distribution</h3>
                                </CardHeader>
                                <CardContent className="p-8 space-y-8">
                                    <DistributionRow
                                        label="Validation Phase"
                                        count={validationProducts.length}
                                        total={safeProducts.length}
                                        color="bg-green-500"
                                    />
                                    <DistributionRow
                                        label="Build Phase"
                                        count={buildProducts.length}
                                        total={safeProducts.length}
                                        color="bg-amber-500"
                                    />
                                    <DistributionRow
                                        label="Scale Phase"
                                        count={scaleProducts.length}
                                        total={safeProducts.length}
                                        color="bg-emerald-500"
                                    />
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Strategic Alerts Card */}
                        <motion.div variants={itemVariants}>
                            <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-green-500/5 transition-all duration-500 h-full">
                                <CardHeader className="p-8 border-b border-slate-50">
                                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Strategic Observations</h3>
                                </CardHeader>
                                <CardContent className="p-8 space-y-4">
                                    <AlertRow
                                        icon={AlertTriangle}
                                        title="Discovery Gap Detected"
                                        desc="Stage 1 entry rate has slowed. Recommend new problem hypothesis mining."
                                        type="warning"
                                    />
                                    <AlertRow
                                        icon={CheckCircle2}
                                        title="Velocity Benchmark Hit"
                                        desc="Products are moving through build stages 20% faster than monthly median."
                                        type="success"
                                    />
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>

                    {/* Global Asset Table - Dashboard List Style */}
                    <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-green-500/5">
                        <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Workload Ledger</h3>
                            <Badge variant="outline" className="text-[10px] font-bold border-slate-200">{safeProducts.length} Assets</Badge>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="border-b border-slate-100 bg-white text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">
                                    <tr>
                                        <th className="px-8 py-5">Product Workspace</th>
                                        <th className="px-8 py-5">Active Phase</th>
                                        <th className="px-8 py-5">Stage Level</th>
                                        <th className="px-8 py-5 text-right">Maturity</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {safeProducts.map((p) => (
                                        <tr key={p.id} className="text-sm hover:bg-slate-50/80 transition-all cursor-default group">
                                            <td className="px-8 py-4 font-bold group-hover:text-green-600 transition-colors">{p.name}</td>
                                            <td className="px-8 py-4">
                                                <div className="flex items-center gap-2">
                                                    <span className={cn(
                                                        "h-1.5 w-1.5 rounded-full",
                                                        p.currentStage <= 3 ? "bg-green-500" :
                                                            p.currentStage <= 6 ? "bg-amber-500" : "bg-emerald-500"
                                                    )} />
                                                    <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                                                        {p.currentStage <= 3 ? "Validation" : p.currentStage <= 6 ? "Build" : "Scale"}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-4">
                                                <Badge variant="outline" className="text-[10px] font-bold border-slate-200">Level {p.currentStage}</Badge>
                                            </td>
                                            <td className="px-8 py-4 text-right">
                                                <div className="flex items-center justify-end gap-3">
                                                    <div className="w-12 h-1 bg-slate-100 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-green-500"
                                                            style={{ width: `${(p.currentStage / 9) * 100}%` }}
                                                        />
                                                    </div>
                                                    <span className="font-mono text-[11px] font-black tabular-nums opacity-40">
                                                        {Math.round((p.currentStage / 9) * 100)}%
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* Efficiency Footer - 1:1 with Stack/Dashboard */}
                    <motion.div className="pt-8" variants={itemVariants}>
                        <Card className="border-none bg-slate-900 text-white rounded-[2rem] overflow-hidden shadow-xl relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                            <CardContent className="p-10 flex flex-col md:flex-row items-center gap-8 justify-between relative z-10">
                                <div className="space-y-4 max-w-xl">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] font-black uppercase tracking-widest text-green-400">
                                        <TrendingUp className="h-3 w-3" /> System Maturity Audit
                                    </div>
                                    <h2 className="text-3xl font-bold tracking-tight leading-tight">
                                        Your operating rhythm is <span className="text-green-400 underline underline-offset-4 decoration-2">predictable.</span>
                                    </h2>
                                    <p className="text-sm font-medium text-slate-400 leading-relaxed italic">
                                        Total portfolio velocity is currently benchmarking in the top 15% of systematic builders. No governance bottlenecks detected in the last cycle.
                                    </p>
                                </div>
                                <Button className="bg-white hover:bg-green-500 text-slate-900 hover:text-white rounded-xl h-14 px-8 text-xs font-black uppercase tracking-widest transition-all shadow-lg min-w-[220px]">
                                    Deep Analysis
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>
            </main>
        </motion.div>
    );
}

function PhaseStat({ label, count, color }: { label: string, count: string, color: string }) {
    return (
        <div className="p-4 border border-border rounded-xl bg-slate-50/50 flex items-center justify-between">
            <div className="space-y-1">
                <div className="text-[10px] items-center font-bold text-muted-foreground uppercase tracking-widest flex gap-2">
                    <span className={cn("inline-block w-1.5 h-1.5 rounded-full", color)} />
                    {label}
                </div>
                <div className="text-xl font-bold">{count}</div>
            </div>
        </div>
    );
}

function DistributionRow({ label, count, total, color }: { label: string, count: number, total: number, color: string }) {
    const percentage = total > 0 ? (count / total) * 100 : 0;
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
                <span className="font-bold tracking-tight">{label}</span>
                <span className="text-muted-foreground font-medium uppercase tracking-widest text-[9px]">{count} Workspaces</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                    className={cn("h-full", color)}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                />
            </div>
        </div>
    );
}

function AlertRow({ icon: Icon, title, desc, type }: { icon: any, title: string, desc: string, type: 'warning' | 'success' }) {
    return (
        <div className={cn(
            "flex items-start gap-4 p-5 rounded-2xl border",
            type === 'warning' ? "bg-amber-50/50 border-amber-100 text-amber-900" : "bg-green-50/50 border-green-100 text-green-900"
        )}>
            <div className={cn(
                "h-8 w-8 rounded-lg flex items-center justify-center shrink-0",
                type === 'warning' ? "bg-amber-100" : "bg-green-100"
            )}>
                <Icon className="h-4 w-4" />
            </div>
            <div>
                <h4 className="text-sm font-bold leading-none mb-1.5">{title}</h4>
                <p className="text-[11px] font-medium leading-relaxed opacity-70">{desc}</p>
            </div>
        </div>
    );
}
