'use client';

import { useProductStore } from '@/lib/store';
import { StageSidebar } from '@/components/StageSidebar';
import { StageContent } from '@/components/StageContent';
import { Sidebar } from '@/components/Sidebar';
import { stages } from '@/lib/stages_data';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
    ArrowLeft,
    Share2,
    MoreVertical,
    ExternalLink,
    Check,
    Copy,
    Trash2,
    Edit3,
    Archive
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

export default function ProductWorkspacePage() {
    const params = useParams();
    const router = useRouter();
    const productId = params.id as string;

    const [hydrated, setHydrated] = useState(false);
    const isAuthenticated = useProductStore((state) => state.isAuthenticated);
    const deleteProduct = useProductStore((state) => state.deleteProduct);
    const renameProduct = useProductStore((state) => state.renameProduct);

    const [isRenameOpen, setIsRenameOpen] = useState(false);
    const [newName, setNewName] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setHydrated(true);
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    const product = useProductStore((state) => state.products.find(p => p.id === productId));
    const [selectedStageId, setSelectedStageId] = useState<number | null>(null);

    useEffect(() => {
        if (product && selectedStageId === null) {
            setSelectedStageId(product.currentStage);
            setNewName(product.name);
        }
    }, [product, selectedStageId]);

    if (!hydrated || !isAuthenticated) return null;

    if (!product) {
        return (
            <div className="flex h-screen bg-background items-center justify-center p-10 text-center">
                <div className="space-y-6 max-w-sm">
                    <div className="h-16 w-16 bg-slate-100 dark:bg-slate-900 rounded-3xl flex items-center justify-center mx-auto">
                        <ArrowLeft className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black tracking-tight mb-2">Workspace missing</h1>
                        <p className="text-muted-foreground text-sm">We couldn't find the product workspace you're looking for.</p>
                    </div>
                    <Button onClick={() => router.push('/dashboard')} variant="outline" className="w-full font-bold">
                        Back to Dashboard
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

    const handleDelete = () => {
        if (confirm("Are you sure you want to delete this workspace? This cannot be undone.")) {
            deleteProduct(productId);
            router.push('/dashboard');
        }
    };

    const handleRename = () => {
        if (!newName.trim()) return;
        renameProduct(productId, newName);
        setIsRenameOpen(false);
    };

    return (
        <div className="flex min-h-screen bg-background text-foreground overflow-hidden">
            <Sidebar />

            <main className="flex-1 pl-64 flex flex-col h-screen overflow-hidden">
                {/* Header */}
                <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-background/80 backdrop-blur-sm z-30 shrink-0">
                    <div className="flex items-center gap-4 min-w-0">
                        <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')} className="h-8 w-8 hover:bg-slate-100 dark:hover:bg-slate-900">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <div className="h-4 w-px bg-border" />
                        <h1 className="font-bold text-base truncate">{product.name}</h1>
                        <Badge variant="secondary" className="text-[10px] uppercase font-bold px-2 py-0 h-4 rounded-full tracking-tighter shrink-0">
                            Stage {product.currentStage}
                        </Badge>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button
                            onClick={handleCopyLink}
                            variant="outline"
                            size="sm"
                            className="h-8 text-[11px] font-bold gap-2 px-3 border-border transition-all"
                        >
                            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Share2 className="h-3.5 w-3.5" />}
                            {copied ? "Copied" : "Share"}
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-slate-100 dark:hover:bg-slate-900">
                                    <MoreVertical className="h-4 w-4 text-muted-foreground" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 p-1 rounded-xl shadow-xl border-border bg-popover">
                                <DropdownMenuItem onClick={() => setIsRenameOpen(true)} className="gap-2 font-medium rounded-lg">
                                    <Edit3 className="h-3.5 w-3.5 opacity-60" /> Rename Workspace
                                </DropdownMenuItem>
                                <DropdownMenuItem className="gap-2 font-medium rounded-lg opacity-50 cursor-not-allowed">
                                    <Archive className="h-3.5 w-3.5 opacity-60" /> Archive Product
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="bg-border/50" />
                                <DropdownMenuItem
                                    onClick={handleDelete}
                                    className="gap-2 font-medium rounded-lg text-rose-500 focus:text-rose-600 focus:bg-rose-50 dark:focus:bg-rose-950/20"
                                >
                                    <Trash2 className="h-3.5 w-3.5" /> Delete Workspace
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                <div className="flex-1 flex overflow-hidden">
                    {/* Stage Navigator (Inner Sidebar) */}
                    <aside className="w-64 border-r border-border flex flex-col shrink-0 bg-slate-50/30 dark:bg-slate-900/10">
                        <div className="p-5 border-b border-border">
                            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">Methodology</div>
                            <h4 className="text-sm font-bold tracking-tight">Systematic Flow</h4>
                        </div>
                        <StageSidebar
                            productId={product.id}
                            currentStageNumber={product.currentStage}
                            onSelectStage={(id) => setSelectedStageId(id)}
                        />
                    </aside>

                    {/* Stage Canvas (Primary View) */}
                    <div className="flex-1 overflow-y-auto bg-background/50">
                        {selectedStage ? (
                            <StageContent productId={product.id} stage={selectedStage} />
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4">
                                <BoxIcon className="h-10 w-10 opacity-20" />
                                <p className="text-sm font-medium opacity-50 uppercase tracking-widest">Select a lifecycle stage</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Rename Dialog */}
            <Dialog open={isRenameOpen} onOpenChange={setIsRenameOpen}>
                <DialogContent className="sm:max-w-[400px] border-border rounded-xl">
                    <DialogHeader>
                        <DialogTitle className="font-bold">Rename Workspace</DialogTitle>
                    </DialogHeader>
                    <div className="py-4">
                        <Label htmlFor="rename" className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2 block">New Identity</Label>
                        <Input
                            id="rename"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleRename()}
                            className="h-11 rounded-lg"
                            autoFocus
                        />
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsRenameOpen(false)} className="rounded-lg font-bold">Cancel</Button>
                        <Button onClick={handleRename} className="rounded-lg font-bold">Rename Product</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

function BoxIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
    )
}
