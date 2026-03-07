'use client';

import { useProducts } from '@/lib/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';
import { Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus, Search, Filter, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardPage() {
    const { products, isLoading, addProduct } = useProducts();

    const [open, setOpen] = useState(false);
    const [newProductName, setNewProductName] = useState('');
    const [newProductDesc, setNewProductDesc] = useState('');

    const [isCreating, setIsCreating] = useState(false);

    const handleCreate = async () => {
        if (!newProductName || isCreating) return;
        setIsCreating(true);
        try {
            await addProduct.mutateAsync({ name: newProductName, description: newProductDesc });
            setNewProductName('');
            setNewProductDesc('');
            setOpen(false);
        } catch (error) {
            console.error('Failed to create workspace:', error);
        } finally {
            setIsCreating(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex min-h-screen bg-white text-slate-900 items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Loading Framework...</p>
                </div>
            </div>
        );
    }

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
            {/* Side Navigation */}
            <Sidebar />

            {/* Main Content Area */}
            <main className="flex-1 pl-64 flex flex-col">
                {/* Top Header */}
                <motion.header
                    className="h-16 border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 bg-white/80 backdrop-blur-sm z-30"
                    variants={itemVariants}
                >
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
                                <Button size="sm" className="h-9 px-4 font-bold rounded-lg shadow-sm bg-green-600 hover:bg-green-700">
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
                                    <Button variant="outline" disabled={isCreating} onClick={() => setOpen(false)} className="rounded-lg h-10 px-6 font-bold border-slate-200 hover:bg-slate-100">Cancel</Button>
                                    <Button onClick={handleCreate} disabled={isCreating} className="rounded-lg h-10 px-8 font-bold bg-green-600 hover:bg-green-700 min-w-[140px]">
                                        {isCreating ? (
                                            <div className="flex items-center gap-2">
                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                Initializing...
                                            </div>
                                        ) : "Create Product"}
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </motion.header>

                {/* Dashboard Content */}
                <motion.div
                    className="p-8 pb-16 flex-1 space-y-8"
                    variants={itemVariants}
                >
                    <motion.div
                        className="flex flex-col gap-1"
                        variants={itemVariants}
                    >
                        <h2 className="text-2xl font-bold tracking-tight">Active Workspaces</h2>
                        <p className="text-sm text-muted-foreground">Manage and track your product validation progress across all phases.</p>
                    </motion.div>

                    {/* Toolbar */}
                    <motion.div
                        className="flex items-center justify-between border-b border-slate-200 pb-4"
                        variants={itemVariants}
                    >
                        <motion.div
                            className="flex items-center gap-2"
                            variants={itemVariants}
                        >
                            <motion.div variants={itemVariants}>
                                <Button variant="outline" size="sm" className="h-8 text-xs font-semibold gap-2 border-slate-200 bg-white hover:bg-green-50 hover:border-green-300 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10">
                                    <Filter className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 hover:scale-110" />
                                    Status: All
                                </Button>
                            </motion.div>
                            <motion.div variants={itemVariants}>
                                <Button variant="outline" size="sm" className="h-8 text-xs font-semibold gap-2 border-slate-200 bg-white hover:bg-green-50 hover:border-green-300 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10">
                                    <SlidersHorizontal className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 hover:scale-110" />
                                    Sort: Recently Updated
                                </Button>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            className="flex items-center bg-slate-100 p-1 rounded-lg"
                            variants={itemVariants}
                        >
                            <motion.div variants={itemVariants}>
                                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md bg-white shadow-sm hover:bg-green-50 hover:text-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 hover:scale-105">
                                    <LayoutGrid className="h-3.5 w-3.5 transition-transform duration-200 hover:scale-110" />
                                </Button>
                            </motion.div>
                            <motion.div variants={itemVariants}>
                                <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md text-slate-400 hover:bg-green-50 hover:text-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 hover:scale-105">
                                    <List className="h-3.5 w-3.5 transition-transform duration-200 hover:scale-110" />
                                </Button>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    <AnimatePresence mode="wait">
                        {!products || products.length === 0 ? (
                            <motion.div
                                className="h-[400px] flex flex-col items-center justify-center text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50"
                                variants={itemVariants}
                                initial="hidden"
                                animate="visible"
                                exit={{ opacity: 0, y: -20 }}
                            >
                                <motion.div
                                    className="h-12 w-12 bg-slate-100 rounded-xl mb-4 flex items-center justify-center"
                                    whileHover={{ scale: 1.05, rotate: 5 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                >
                                    <BoxIcon className="h-6 w-6 text-slate-400" />
                                </motion.div>
                                <motion.h3
                                    className="text-lg font-bold mb-1"
                                    variants={itemVariants}
                                >
                                    No products yet
                                </motion.h3>
                                <motion.p
                                    className="text-sm text-muted-foreground max-w-[280px]"
                                    variants={itemVariants}
                                >
                                    Create your first product workspace to begin the validation cycle.
                                </motion.p>
                                <motion.div variants={itemVariants}>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setOpen(true)}
                                        className="mt-6 font-bold h-9 border-green-500 text-green-600 hover:bg-green-50 hover:border-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/20 hover:scale-105"
                                    >
                                        <Plus className="mr-2 h-4 w-4 transition-transform duration-200 hover:scale-110" /> Create Product
                                    </Button>
                                </motion.div>
                            </motion.div>
                        ) : (
                            <motion.div
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                                variants={itemVariants}
                                initial="hidden"
                                animate="visible"
                                exit={{ opacity: 0, y: -20 }}
                            >
                                <AnimatePresence>
                                    {products?.map((product, index) => (
                                        <motion.div
                                            key={product.id}
                                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                            transition={{
                                                duration: 0.4,
                                                delay: index * 0.1,
                                                ease: [0, 0.55, 0.45, 1]
                                            }}
                                            whileHover={{ y: -4, transition: { duration: 0.2, ease: [0, 0.55, 0.45, 1] } }}
                                        >
                                            <ProductCard product={product} />
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Phase Summaries */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12"
                        variants={itemVariants}
                    >
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <PhaseStat
                                label="Active Validation"
                                count={products?.filter(p => p.currentStage <= 3).length || 0}
                                color="bg-green-500"
                            />
                        </motion.div>
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <PhaseStat
                                label="In Build Queue"
                                count={products?.filter(p => p.currentStage > 3 && p.currentStage <= 6).length || 0}
                                color="bg-amber-500"
                            />
                        </motion.div>
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <PhaseStat
                                label="Scaling Assets"
                                count={products?.filter(p => p.currentStage > 6).length || 0}
                                color="bg-emerald-500"
                            />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </main>
        </motion.div>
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
