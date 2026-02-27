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
    Layout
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
            <div className="flex h-screen bg-background items-center justify-center">
                <div className="flex flex-col items-center gap-6">
                    <div className="w-12 h-12 border-4 border-slate-900 border-t-emerald-500 rounded-full animate-spin"></div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Accessing Secure Workspace...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex h-screen bg-background items-center justify-center p-10 text-center">
                <div className="space-y-8 max-w-sm">
                    <div className="h-20 w-20 bg-slate-100 dark:bg-slate-900 rounded-[2.5rem] flex items-center justify-center mx-auto border-2 border-slate-200">
                        <ShieldCheck className="h-10 w-10 text-slate-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight mb-2 uppercase italic">Workspace Missing</h1>
                        <p className="text-slate-500 font-bold text-sm leading-relaxed">The requested product entity could not be verified in the primary database.</p>
                    </div>
                    <Button onClick={() => router.push('/dashboard')} className="w-full h-14 rounded-2xl bg-slate-900 text-white font-black uppercase tracking-widest shadow-xl">
                        Return to Command Center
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
        <div className="flex min-h-screen bg-background text-foreground overflow-hidden">
            <Sidebar />

            <main className="flex-1 pl-64 flex flex-col h-screen overflow-hidden">
                {/* Header */}
                <header className="h-20 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-10 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md z-40 shrink-0 shadow-sm">
                    <div className="flex items-center gap-6 min-w-0">
                        <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')} className="h-10 w-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />
                        <div className="flex flex-col">
                            <h1 className="font-black text-lg tracking-tight truncate uppercase italic">{product.name}</h1>
                            <div className="flex items-center gap-2">
                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{viewMode === 'methodology' ? 'Phase' : 'Governance'} Mode</span>
                                <div className="h-1 w-1 rounded-full bg-slate-300" />
                                <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">Stage {product.currentStage}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl flex border border-slate-200/50 dark:border-slate-800/50 mr-4">
                            <Button
                                variant={viewMode === 'methodology' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => setViewMode('methodology')}
                                className={cn(
                                    "h-9 rounded-xl font-black text-[10px] uppercase tracking-widest gap-2 transition-all duration-300",
                                    viewMode === 'methodology' ? "bg-white text-slate-900 shadow-md border border-slate-200 dark:bg-slate-800 dark:text-white" : "text-slate-500"
                                )}
                            >
                                <Layout className="h-3.5 w-3.5" /> Methodology
                            </Button>
                            <Button
                                variant={viewMode === 'governance' ? 'default' : 'ghost'}
                                size="sm"
                                onClick={() => setViewMode('governance')}
                                className={cn(
                                    "h-9 rounded-xl font-black text-[10px] uppercase tracking-widest gap-2 transition-all duration-300",
                                    viewMode === 'governance' ? "bg-white text-slate-900 shadow-md border border-slate-200 dark:bg-slate-800 dark:text-white" : "text-slate-500"
                                )}
                            >
                                <ShieldCheck className="h-3.5 w-3.5" /> Operations
                            </Button>
                        </div>

                        <Button
                            onClick={handleCopyLink}
                            variant="outline"
                            size="sm"
                            className="h-10 text-[10px] font-black uppercase tracking-widest gap-2 px-5 border-2 rounded-xl transition-all hover:bg-slate-50"
                        >
                            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Share2 className="h-4 w-4" />}
                            {copied ? "Link Copied" : "Share Point"}
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 border-2 border-transparent hover:border-slate-200 transition-all">
                                    <MoreVertical className="h-5 w-5 text-slate-400" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl shadow-2xl border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950">
                                <DropdownMenuItem onClick={() => setIsRenameOpen(true)} className="gap-3 font-bold text-xs p-3 rounded-xl">
                                    <Edit3 className="h-4 w-4 opacity-60 text-emerald-500" /> Rename Identity
                                </DropdownMenuItem>
                                <DropdownMenuItem className="gap-3 font-bold text-xs p-3 rounded-xl opacity-40 cursor-not-allowed">
                                    <Archive className="h-4 w-4 opacity-60" /> Freeze Workspace
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="my-2 bg-slate-100 dark:bg-slate-800" />
                                <DropdownMenuItem
                                    onClick={handleDelete}
                                    className="gap-3 font-bold text-xs p-3 rounded-xl text-rose-500 focus:text-rose-600 focus:bg-rose-50"
                                >
                                    <Trash2 className="h-4 w-4" /> Purge Workspace
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                <div className="flex-1 flex overflow-hidden">
                    {/* Inner Sidebar */}
                    <aside className="w-72 border-r-2 border-slate-100 dark:border-slate-800 flex flex-col shrink-0 bg-slate-50/20 dark:bg-slate-950/20">
                        {viewMode === 'methodology' ? (
                            <>
                                <div className="p-8 border-b border-slate-100 dark:border-slate-800">
                                    <div className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">Stage Mapping</div>
                                    <h4 className="text-base font-black tracking-tight uppercase italic text-slate-900 dark:text-slate-50">Industrial Lifecycle</h4>
                                </div>
                                <StageSidebar
                                    productId={product.id}
                                    currentStageNumber={selectedStageId || product.currentStage}
                                    onSelectStage={(id) => setSelectedStageId(id)}
                                />
                            </>
                        ) : (
                            <>
                                <div className="p-8 border-b border-slate-100 dark:border-slate-800">
                                    <div className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">Operation Controls</div>
                                    <h4 className="text-base font-black tracking-tight uppercase italic text-slate-900 dark:text-slate-50">CEO Rhythm</h4>
                                </div>
                                <div className="p-4 space-y-2">
                                    <GovTabButton
                                        active={govTab === 'reviews'}
                                        onClick={() => setGovTab('reviews')}
                                        icon={<Calendar className="h-5 w-5" />}
                                        label="Weekly Review"
                                    />
                                    <GovTabButton
                                        active={govTab === 'metrics'}
                                        onClick={() => setGovTab('metrics')}
                                        icon={<TrendingUp className="h-5 w-5" />}
                                        label="Growth Metrics"
                                    />
                                    <GovTabButton
                                        active={govTab === 'decisions'}
                                        onClick={() => setGovTab('decisions')}
                                        icon={<Zap className="h-5 w-5" />}
                                        label="Decision Log"
                                    />
                                </div>
                            </>
                        )}
                        <div className="mt-auto p-8 border-t border-slate-100 dark:border-slate-800">
                            <div className="p-5 bg-slate-900 dark:bg-emerald-500 rounded-3xl text-center space-y-1 shadow-lg shadow-black/10">
                                <div className="text-[10px] font-black text-white/50 uppercase tracking-widest">Global Status</div>
                                <div className="text-xs font-black text-white uppercase italic">Industrial Asset</div>
                            </div>
                        </div>
                    </aside>

                    {/* Content Area */}
                    <div className="flex-1 overflow-y-auto bg-slate-50/10 dark:bg-transparent scrollbar-hide">
                        {viewMode === 'methodology' ? (
                            selectedStage ? (
                                <StageContent productId={product.id} stage={selectedStage} />
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-slate-300 dark:text-slate-800 space-y-6">
                                    <div className="h-24 w-24 rounded-[3rem] border-4 border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center animate-pulse">
                                        <Layout className="h-10 w-10" />
                                    </div>
                                    <p className="text-xs font-black uppercase tracking-[0.3em] opacity-40">Select Operational Life Stage</p>
                                </div>
                            )
                        ) : (
                            <div className="h-full animate-in fade-in slide-in-from-right-4 duration-500">
                                {govTab === 'reviews' && <WeeklyReview productId={product.id} />}
                                {govTab === 'metrics' && <MetricsTracker productId={product.id} />}
                                {govTab === 'decisions' && <DecisionLog productId={product.id} />}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Rename Dialog */}
            <Dialog open={isRenameOpen} onOpenChange={setIsRenameOpen}>
                <DialogContent className="sm:max-w-[450px] border-2 border-slate-100 dark:border-slate-800 rounded-[2rem] p-8">
                    <DialogHeader className="mb-6">
                        <DialogTitle className="text-2xl font-black italic uppercase tracking-tighter">Modify Asset Identity</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6">
                        <div className="space-y-3">
                            <Label htmlFor="rename" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">New Product Signature</Label>
                            <Input
                                id="rename"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleRename()}
                                className="h-14 rounded-2xl border-2 border-slate-100 font-black text-lg focus:ring-emerald-500/20"
                                autoFocus
                            />
                        </div>
                    </div>
                    <DialogFooter className="mt-10 sm:justify-start gap-4">
                        <Button onClick={handleRename} className="flex-1 h-14 rounded-xl bg-slate-900 dark:bg-emerald-500 text-white font-black uppercase tracking-widest shadow-xl">Confirm Rename</Button>
                        <Button variant="outline" onClick={() => setIsRenameOpen(false)} className="h-14 px-8 rounded-xl font-bold border-2">Cancel</Button>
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
                    ? "bg-slate-900 text-white shadow-xl shadow-slate-900/10 dark:bg-emerald-500"
                    : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900"
            )}
        >
            <div className={cn("mr-4 flex items-center justify-center transition-colors", active ? "text-emerald-400 dark:text-white" : "text-slate-300 group-hover:text-slate-900")}>
                {icon}
            </div>
            <span className={cn("text-[12px] uppercase tracking-tight font-black", active ? "opacity-100" : "opacity-70")}>{label}</span>
        </button>
    );
}
