'use client';

import { useProductStore } from '@/lib/store';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Plus, Search, Filter, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
    const products = useProductStore((state) => state.products);
    const addProduct = useProductStore((state) => state.addProduct);
    const isAuthenticated = useProductStore((state) => state.isAuthenticated);
    const router = useRouter();

    const [open, setOpen] = useState(false);
    const [newProductName, setNewProductName] = useState('');
    const [newProductDesc, setNewProductDesc] = useState('');

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    const handleCreate = () => {
        if (!newProductName) return;
        addProduct(newProductName, newProductDesc);
        setNewProductName('');
        setNewProductDesc('');
        setOpen(false);
    };

    if (!isAuthenticated) return null;

    return (
        <div className="flex min-h-screen bg-white text-slate-900">
            {/* Side Navigation */}
            <Sidebar />

            {/* Main Content Area */}
            <main className="flex-1 pl-64 flex flex-col">
                {/* Top Header */}
                <header className="h-16 border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 bg-white/80 backdrop-blur-sm z-30">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative w-full max-w-md group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-green-600" />
                            <Input
                                placeholder="Search products..."
                                className="pl-10 h-9 bg-slate-50 border-slate-200 rounded-lg text-sm focus:border-green-500 focus:ring-green-500"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Dialog open={open} onOpenChange={setOpen}>
                            <DialogTrigger asChild>
                                <Button size="sm" className="h-9 px-4 font-bold rounded-lg shadow-sm">
                                    <Plus className="mr-2 h-4 w-4" /> New Product
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden rounded-xl border-slate-200">
                                <DialogHeader className="p-6 bg-slate-50 border-b border-slate-200">
                                    <DialogTitle className="text-xl font-bold tracking-tight">Create workspace</DialogTitle>
                                    <DialogDescription className="text-sm">
                                        Start a new product validation cycle in seconds.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="p-6 space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500">Product Identity</Label>
                                        <Input
                                            id="name"
                                            value={newProductName}
                                            onChange={(e) => setNewProductName(e.target.value)}
                                            placeholder="e.g. Acme Dashboard"
                                            className="h-10 border-slate-200 rounded-lg focus:border-green-500 focus:ring-green-500"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="desc" className="text-xs font-bold uppercase tracking-wider text-slate-500">Short Description</Label>
                                        <Textarea
                                            id="desc"
                                            value={newProductDesc}
                                            onChange={(e) => setNewProductDesc(e.target.value)}
                                            placeholder="Describe the core problem solving thesis..."
                                            className="resize-none border-slate-200 rounded-lg p-3 min-h-[100px] focus:border-green-500 focus:ring-green-500"
                                        />
                                    </div>
                                </div>
                                <DialogFooter className="p-6 bg-slate-50 border-t border-slate-200 mt-0">
                                    <Button variant="outline" onClick={() => setOpen(false)} className="rounded-lg h-10 px-6 font-bold border-slate-200 hover:bg-slate-100">Cancel</Button>
                                    <Button onClick={handleCreate} className="rounded-lg h-10 px-8 font-bold bg-green-600 hover:bg-green-700">Create Product</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="p-8 pb-16 flex-1 space-y-8">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-2xl font-bold tracking-tight">Active Workspaces</h2>
                        <p className="text-sm text-muted-foreground">Manage and track your product validation progress across all phases.</p>
                    </div>

                    {/* Toolbar */}
                    <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="h-8 text-xs font-semibold gap-2 border-slate-200 bg-white hover:bg-green-50 hover:border-green-300">
                                <Filter className="h-3.5 w-3.5 opacity-60" />
                                Status: All
                            </Button>
                            <Button variant="outline" size="sm" className="h-8 text-xs font-semibold gap-2 border-slate-200 bg-white hover:bg-green-50 hover:border-green-300">
                                <SlidersHorizontal className="h-3.5 w-3.5 opacity-60" />
                                Sort: Recently Updated
                            </Button>
                        </div>
                        <div className="flex items-center bg-slate-100 p-1 rounded-lg">
                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md bg-white shadow-sm hover:bg-green-50 hover:text-green-600">
                                <LayoutGrid className="h-3.5 w-3.5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md text-slate-400 hover:bg-green-50 hover:text-green-600">
                                <List className="h-3.5 w-3.5" />
                            </Button>
                        </div>
                    </div>

                    {products.length === 0 ? (
                        <div className="h-[400px] flex flex-col items-center justify-center text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                            <div className="h-12 w-12 bg-slate-100 rounded-xl mb-4 flex items-center justify-center">
                                <BoxIcon className="h-6 w-6 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-bold mb-1">No products yet</h3>
                            <p className="text-sm text-muted-foreground max-w-[280px]">Create your first product workspace to begin the validation cycle.</p>
                            <Button variant="outline" size="sm" onClick={() => setOpen(true)} className="mt-6 font-bold h-9">
                                <Plus className="mr-2 h-4 w-4" /> Create Product
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}

                    {/* Phase Summaries */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
                        <PhaseStat
                            label="Active Validation"
                            count={products.filter(p => p.currentStage <= 3).length}
                            color="bg-green-500"
                        />
                        <PhaseStat
                            label="In Build Queue"
                            count={products.filter(p => p.currentStage > 3 && p.currentStage <= 6).length}
                            color="bg-amber-500"
                        />
                        <PhaseStat
                            label="Scaling Assets"
                            count={products.filter(p => p.currentStage > 6).length}
                            color="bg-emerald-500"
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}

function BoxIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
    )
}

function PhaseStat({ label, count, color }: { label: string, count: number, color: string }) {
    return (
        <div className="p-4 border border-border rounded-xl bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between">
            <div className="space-y-1">
                <div className="text-[10px] items-center font-bold text-muted-foreground uppercase tracking-widest flex gap-2">
                    <span className={cn("inline-block w-1.5 h-1.5 rounded-full", color)} />
                    {label}
                </div>
                <div className="text-xl font-bold">{count}</div>
            </div>
        </div>
    )
}
