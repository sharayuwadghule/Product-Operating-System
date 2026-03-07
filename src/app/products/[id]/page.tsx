'use client';

import { useProducts } from '@/lib/hooks/useProducts';
import { StageSidebar } from '@/components/StageSidebar';
import { StageContent } from '@/components/StageContent';
import { Sidebar } from '@/components/Sidebar';
import { DecisionLog } from '@/components/DecisionLog';
import { WeeklyReview } from '@/components/WeeklyReview';
import { MetricsTracker } from '@/components/MetricsTracker';
import { stages } from '@/lib/stages_data';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
    ArrowLeft,
    Share2,
    MoreVertical,
    Check,
    Trash2,
    Edit3,
    Archive,
    ShieldCheck,
    Zap,
    Calendar,
    TrendingUp,
    Layout,
    ArrowUpRight,
    Activity
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

type ViewMode = 'methodology' | 'governance';
type GovernanceTab = 'decisions' | 'reviews' | 'metrics';

export default function ProductWorkspacePage() {
    const params = useParams();
    const router = useRouter();
    const productId = params.id as string;

    const { products, isLoading: productsLoading, deleteProduct, renameProduct } = useProducts();
    const product = products?.find(p => p.id === productId);

    const [viewMode, setViewMode] = useState<ViewMode>('methodology');
    const [govTab, setGovTab] = useState<GovernanceTab>('reviews');
    const [isRenameOpen, setIsRenameOpen] = useState(false);
    const [newName, setNewName] = useState('');
    const [copied, setCopied] = useState(false);
    const [selectedStageId, setSelectedStageId] = useState<number | null>(null);

    useEffect(() => {
        if (product && selectedStageId === null) {
            setSelectedStageId(product.currentStage);
            setNewName(product.name);
        }
    }, [product, selectedStageId]);

    if (productsLoading) {
        return (
            <div className="flex h-screen bg-white items-center justify-center">
                <div className="flex flex-col items-center gap-6">
                    <div className="w-12 h-12 border-4 border-slate-900 border-t-emerald-500 rounded-full animate-spin"></div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Accessing Secure Workspace...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex h-screen bg-white items-center justify-center p-10 text-center">
                <div className="space-y-8 max-w-sm">
                    <div className="h-20 w-20 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto border-2 border-slate-100">
                        <ShieldCheck className="h-10 w-10 text-slate-300" />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-black tracking-tight uppercase italic">Asset Not Verified</h1>
                        <p className="text-slate-500 font-bold text-sm leading-relaxed">The requested product entity could not be located in the primary registry.</p>
                    </div>
                    <Button onClick={() => router.push('/dashboard')} className="w-full h-14 rounded-2xl bg-slate-900 text-white font-black uppercase tracking-widest shadow-xl">
                        Return to Registry
                    </Button>
                </div>
            </div>
        );
    }

    const selectedStage = stages.find(s => s.id === selectedStageId);

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDelete = async () => {
        if (confirm("Are you sure you want to delete this workspace? This cannot be undone.")) {
            await deleteProduct.mutateAsync(productId);
            router.push('/dashboard');
        }
    };

    const handleRename = async () => {
        if (!newName.trim()) return;
        await renameProduct.mutateAsync({ id: productId, name: newName });
        setIsRenameOpen(false);
    };

    return (
        <div className="flex min-h-screen bg-white text-slate-900 overflow-hidden">
            <Sidebar />

            <main className="flex-1 pl-64 flex flex-col h-screen overflow-hidden">
                {/* Header - Aligned with Dashboard h-16/px-8 */}
                <header className="h-16 border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 bg-white/80 backdrop-blur-sm z-40 shrink-0">
                    <div className="flex items-center gap-6 min-w-0">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => router.push('/dashboard')}
                            className="h-9 w-9 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <div className="h-4 w-px bg-slate-200" />
                        <div className="flex flex-col">
                            <h1 className="font-black text-sm tracking-tight truncate uppercase">{product.name}</h1>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">WS-ID: {product.id.slice(0, 8)}</span>
                                <Badge className="bg-green-50 text-green-600 border-green-100 text-[8px] font-black uppercase px-2 py-0 h-4">
                                    Stage {product.currentStage}
                                </Badge>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-slate-100 p-1 rounded-xl flex border border-slate-200/50">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setViewMode('methodology')}
                                className={cn(
                                    "h-8 rounded-lg font-black text-[9px] uppercase tracking-widest px-4 transition-all",
                                    viewMode === 'methodology' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                                )}
                            >
                                Methodology
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setViewMode('governance')}
                                className={cn(
                                    "h-8 rounded-lg font-black text-[9px] uppercase tracking-widest px-4 transition-all",
                                    viewMode === 'governance' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                                )}
                            >
                                Governance
                            </Button>
                        </div>

                        <Button
                            onClick={handleCopyLink}
                            variant="outline"
                            size="sm"
                            className="h-9 text-[9px] font-black uppercase tracking-widest gap-2 px-4 border shadow-sm rounded-lg"
                        >
                            {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Share2 className="h-3.5 w-3.5" />}
                            {copied ? "Copied" : "Share"}
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="icon" className="h-9 w-9 rounded-lg border shadow-sm">
                                    <MoreVertical className="h-4 w-4 text-slate-400" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl shadow-2xl border-2 border-slate-100 bg-white">
                                <DropdownMenuItem onClick={() => setIsRenameOpen(true)} className="gap-3 font-bold text-xs p-3 rounded-xl cursor-pointer">
                                    <Edit3 className="h-4 w-4 opacity-60 text-green-600" /> Rename Identity
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="my-2" />
                                <DropdownMenuItem
                                    onClick={handleDelete}
                                    className="gap-3 font-bold text-xs p-3 rounded-xl text-rose-500 focus:text-rose-600 focus:bg-rose-50 cursor-pointer"
                                >
                                    <Trash2 className="h-4 w-4" /> Purge Workspace
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                <div className="flex-1 flex overflow-hidden">
                    {/* Workspace Sidebar - Higher Density */}
                    <aside className="w-72 border-r border-slate-100 flex flex-col shrink-0 bg-white">
                        <div className="p-8 border-b border-slate-50">
                            <div className="inline-flex items-center gap-2 mb-3">
                                <Activity className="h-3 w-3 text-green-500" />
                                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">System Controls</span>
                            </div>
                            <h4 className="text-sm font-black tracking-tight uppercase text-slate-900">
                                {viewMode === 'methodology' ? 'Lifecycle Nodes' : 'CEO Rhythm'}
                            </h4>
                        </div>

                        <div className="flex-1 overflow-y-auto">
                            {viewMode === 'methodology' ? (
                                <StageSidebar
                                    productId={product.id}
                                    currentStageNumber={selectedStageId || product.currentStage}
                                    onSelectStage={(id) => setSelectedStageId(id)}
                                />
                            ) : (
                                <div className="p-4 space-y-1">
                                    <GovTabButton
                                        active={govTab === 'reviews'}
                                        onClick={() => setGovTab('reviews')}
                                        icon={<Calendar className="h-4 w-4" />}
                                        label="Weekly Review"
                                    />
                                    <GovTabButton
                                        active={govTab === 'metrics'}
                                        onClick={() => setGovTab('metrics')}
                                        icon={<TrendingUp className="h-4 w-4" />}
                                        label="Growth Metrics"
                                    />
                                    <GovTabButton
                                        active={govTab === 'decisions'}
                                        onClick={() => setGovTab('decisions')}
                                        icon={<Zap className="h-4 w-4" />}
                                        label="Decision Log"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="p-6 border-t border-slate-50">
                            <div className="p-5 bg-slate-900 rounded-[2rem] text-center space-y-1 relative group overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                                <div className="text-[9px] font-black text-white/40 uppercase tracking-widest relative">Current Asset Age</div>
                                <div className="text-[11px] font-black text-white uppercase tracking-tighter relative">34 Days Since Initiation</div>
                            </div>
                        </div>
                    </aside>

                    {/* Content Engine */}
                    <div className="flex-1 overflow-y-auto bg-slate-50/20 scrollbar-hide">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={viewMode + (viewMode === 'methodology' ? selectedStageId : govTab)}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: [0, 0.55, 0.45, 1] }}
                                className="h-full"
                            >
                                {viewMode === 'methodology' ? (
                                    selectedStage ? (
                                        <StageContent productId={product.id} stage={selectedStage} />
                                    ) : (
                                        <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-8 p-12 text-center">
                                            <div className="h-32 w-32 rounded-[3.5rem] border-4 border-dashed border-slate-100 flex items-center justify-center">
                                                <Layout className="h-12 w-12 opacity-30" />
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-sm font-black uppercase tracking-[0.3em] opacity-30">Null Node Selected</h3>
                                                <p className="text-xs font-bold text-slate-400 max-w-[240px]">Initialize the operational lifecycle by selecting a stage from the control panel.</p>
                                            </div>
                                        </div>
                                    )
                                ) : (
                                    <div className="h-full">
                                        {govTab === 'reviews' && <WeeklyReview productId={product.id} />}
                                        {govTab === 'metrics' && <MetricsTracker productId={product.id} />}
                                        {govTab === 'decisions' && <DecisionLog productId={product.id} />}
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </main>

            {/* Rename Asset Identity */}
            <Dialog open={isRenameOpen} onOpenChange={setIsRenameOpen}>
                <DialogContent className="sm:max-w-[420px] rounded-[2.5rem] p-10 border-0 shadow-2xl">
                    <DialogHeader className="space-y-4">
                        <div className="h-14 w-14 rounded-2xl bg-green-50 flex items-center justify-center mb-2">
                            <Edit3 className="h-6 w-6 text-green-600" />
                        </div>
                        <DialogTitle className="text-3xl font-black uppercase tracking-tighter">Asset Registry</DialogTitle>
                        <p className="text-sm font-bold text-slate-500 leading-relaxed italic">Modify the identifier for this industrial workspace.</p>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                        <Label htmlFor="rename" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Operating Signature</Label>
                        <Input
                            id="rename"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleRename()}
                            className="h-16 rounded-2xl border-2 border-slate-100 bg-slate-50/50 font-black text-xl focus:border-green-500 focus:ring-0 transition-all px-8 shadow-inner"
                            autoFocus
                        />
                    </div>
                    <DialogFooter className="mt-12 sm:justify-start">
                        <Button onClick={handleRename} className="w-full h-16 rounded-2xl bg-slate-900 hover:bg-green-600 text-white font-black uppercase tracking-[0.2em] shadow-2xl transition-all">Commit Identity</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

function GovTabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex items-center w-full p-4 rounded-2xl text-left transition-all duration-300 group",
                active
                    ? "bg-white text-slate-900 shadow-lg shadow-slate-200/50 border-2 border-emerald-500/20"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 border-2 border-transparent"
            )}
        >
            <div className={cn("mr-4 flex items-center justify-center transition-colors", active ? "text-green-600" : "text-slate-300 group-hover:text-slate-600")}>
                {icon}
            </div>
            <span className={cn("text-[11px] uppercase tracking-widest font-black", active ? "opacity-100" : "opacity-60")}>{label}</span>
        </button>
    );
}
