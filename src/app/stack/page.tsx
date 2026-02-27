'use client';

import { useProducts } from '@/lib/hooks/useProducts';
import { useStack } from '@/lib/hooks/useStack';
import { Sidebar } from '@/components/Sidebar';
import { Card, CardContent } from '@/components/ui/card';
import {
    Layers,
    ShieldCheck,
    Plus,
    Box,
    ExternalLink,
    Trash2,
    Settings2,
    Search,
    MoreVertical,
    DollarSign,
    Zap,
    Layout,
    Globe,
    SlidersHorizontal,
    Filter,
    LayoutGrid,
    List
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function ProductStackPage() {
    const { products, isLoading: productsLoading } = useProducts();
    const { stack, isLoading: stackLoading, addStackItem, deleteStackItem } = useStack();

    const [searchQuery, setSearchQuery] = useState('');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Form state
    const [newName, setNewName] = useState('');
    const [newCategory, setNewCategory] = useState('');
    const [newUrl, setNewUrl] = useState('');
    const [newCost, setNewCost] = useState('0');

    if (productsLoading || stackLoading) {
        return (
            <div className="flex h-screen bg-white text-slate-900 items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Loading Framework...</p>
                </div>
            </div>
        );
    }

    const filteredItems = stack?.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    const totalBurn = stack?.reduce((acc, item) => acc + (Number(item.cost) || 0), 0) || 0;

    const handleAddService = async () => {
        if (!newName || !newCategory) return;

        await addStackItem.mutateAsync({
            name: newName,
            category: newCategory,
            url: newUrl,
            status: 'Active',
            cost: parseFloat(newCost) || 0
        });

        // Reset and close
        setNewName('');
        setNewCategory('');
        setNewUrl('');
        setNewCost('0');
        setIsAddModalOpen(false);
    };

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
                {/* Top Header - 100% Match with Dashboard */}
                <motion.header
                    className="h-16 border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 bg-white/80 backdrop-blur-sm z-30"
                    variants={itemVariants}
                >
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative w-full max-w-md group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-green-600" />
                            <Input
                                placeholder="Search stack & infrastructure..."
                                className="pl-10 h-9 bg-slate-50 border-slate-200 rounded-lg text-sm focus:border-green-500 focus:ring-green-500"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                            <DialogTrigger asChild>
                                <Button size="sm" className="h-9 px-4 font-bold rounded-lg shadow-sm bg-green-600 hover:bg-green-700">
                                    <Plus className="mr-2 h-4 w-4" /> Provision Resource
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden rounded-xl border-slate-200">
                                <DialogHeader className="p-6 bg-slate-50 border-b border-slate-200">
                                    <DialogTitle className="text-xl font-bold tracking-tight">Provision Infrastructure</DialogTitle>
                                    <DialogDescription className="text-sm">
                                        Add a shared resource to your global execution layer.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="p-6 space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500">Resource Identity</Label>
                                        <Input
                                            id="name"
                                            value={newName}
                                            onChange={(e) => setNewName(e.target.value)}
                                            placeholder="e.g. AWS, PostHog, Supabase"
                                            className="h-10 border-slate-200 rounded-lg focus:border-green-500 focus:ring-green-500"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="category" className="text-xs font-bold uppercase tracking-wider text-slate-500">Layer / Category</Label>
                                            <Input
                                                id="category"
                                                value={newCategory}
                                                onChange={(e) => setNewCategory(e.target.value)}
                                                placeholder="e.g. Storage"
                                                className="h-10 border-slate-200 rounded-lg focus:border-green-500 focus:ring-green-500"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="cost" className="text-xs font-bold uppercase tracking-wider text-slate-500">Monthly Burn (USD)</Label>
                                            <Input
                                                id="cost"
                                                type="number"
                                                value={newCost}
                                                onChange={(e) => setNewCost(e.target.value)}
                                                placeholder="0.00"
                                                className="h-10 border-slate-200 rounded-lg focus:border-green-500 focus:ring-green-500 font-bold"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="url" className="text-xs font-bold uppercase tracking-wider text-slate-500">Access URL</Label>
                                        <Input
                                            id="url"
                                            value={newUrl}
                                            onChange={(e) => setNewUrl(e.target.value)}
                                            placeholder="https://..."
                                            className="h-10 border-slate-200 rounded-lg focus:border-green-500 focus:ring-green-500"
                                        />
                                    </div>
                                </div>
                                <DialogFooter className="p-6 bg-slate-50 border-t border-slate-200 mt-0">
                                    <Button variant="outline" onClick={() => setIsAddModalOpen(false)} className="rounded-lg h-10 px-6 font-bold border-slate-200 hover:bg-slate-100">Cancel</Button>
                                    <Button onClick={handleAddService} className="rounded-lg h-10 px-8 font-bold bg-green-600 hover:bg-green-700">Add to Stack</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </motion.header>

                {/* Dashboard-Style Content Area */}
                <motion.div
                    className="p-8 pb-16 flex-1 space-y-8"
                    variants={itemVariants}
                >
                    <motion.div
                        className="flex flex-col gap-1"
                        variants={itemVariants}
                    >
                        <h2 className="text-2xl font-bold tracking-tight">Stack Inventory</h2>
                        <p className="text-sm text-muted-foreground">Manage the global infrastructure layer shared across all your product workspaces.</p>
                    </motion.div>

                    {/* Industrial Phase Stats - 1:1 with Dashboard Footer Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <PhaseStat label="Active Resources" count={stack?.length || 0} color="bg-green-500" />
                        <PhaseStat label="Infrastructure Burn" count={`$${totalBurn.toFixed(0)}`} color="bg-amber-500" />
                        <PhaseStat label="Product Distribution" count={products?.length || 0} color="bg-emerald-500" />
                    </div>

                    {/* Toolbar - Aligned with Dashboard Toolbelt */}
                    <motion.div
                        className="flex items-center justify-between border-b border-slate-200 pb-4"
                        variants={itemVariants}
                    >
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" className="h-8 text-xs font-semibold gap-2 border-slate-200 bg-white hover:bg-green-50 hover:border-green-300">
                                <Filter className="h-3.5 w-3.5 opacity-60" />
                                Category: All
                            </Button>
                            <Button variant="outline" size="sm" className="h-8 text-xs font-semibold gap-2 border-slate-200 bg-white hover:bg-green-50 hover:border-green-300">
                                <SlidersHorizontal className="h-3.5 w-3.5 opacity-60" />
                                Sort: Alphabetical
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
                    </motion.div>

                    <AnimatePresence mode="wait">
                        {filteredItems.length === 0 ? (
                            <motion.div
                                className="h-[400px] flex flex-col items-center justify-center text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                            >
                                <div className="h-12 w-12 bg-slate-100 rounded-xl mb-4 flex items-center justify-center">
                                    <Box className="h-6 w-6 text-slate-400" />
                                </div>
                                <h3 className="text-lg font-bold mb-1">No resources found</h3>
                                <p className="text-sm text-muted-foreground max-w-[280px]">
                                    Search query returned no results or your stack is currently empty.
                                </p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setIsAddModalOpen(true)}
                                    className="mt-6 font-bold h-9 border-green-500 text-green-600 hover:bg-green-50 transition-all shadow-sm"
                                >
                                    <Plus className="mr-2 h-4 w-4" /> Provision First Resource
                                </Button>
                            </motion.div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredItems.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                        transition={{ duration: 0.4, delay: index * 0.05, ease: [0, 0.55, 0.45, 1] }}
                                        whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                    >
                                        <Card className="group border-slate-200 dark:border-slate-800 hover:border-green-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/5 rounded-3xl overflow-hidden bg-white dark:bg-slate-950/50 h-full flex flex-col">
                                            <CardContent className="p-6 flex flex-col h-full">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all">
                                                        <Globe className="h-5 w-5" />
                                                    </div>
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <MoreVertical className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end" className="rounded-xl border-slate-200">
                                                            <DropdownMenuItem className="text-xs font-bold gap-2 focus:bg-slate-100">
                                                                <Settings2 className="h-3.5 w-3.5" /> Edit Resource
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                className="text-xs font-bold gap-2 text-rose-500 focus:bg-rose-50"
                                                                onClick={() => deleteStackItem.mutate(item.id)}
                                                            >
                                                                <Trash2 className="h-3.5 w-3.5" /> Deprovision
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </div>

                                                <div className="mb-4">
                                                    <h3 className="font-bold text-lg group-hover:text-green-600 transition-colors line-clamp-1">{item.name}</h3>
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60 mt-0.5">{item.category}</p>
                                                </div>

                                                <div className="pt-4 border-t border-slate-100 dark:border-slate-900 mt-auto">
                                                    <div className="flex flex-col gap-3">
                                                        <div className="flex justify-between items-center bg-slate-50/80 dark:bg-slate-900/50 p-3 rounded-2xl">
                                                            <div className="space-y-0.5">
                                                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Monthly Spend</p>
                                                                <p className="font-black text-xs text-green-600">${item.cost || 0}</p>
                                                            </div>
                                                            {item.url && (
                                                                <a
                                                                    href={item.url}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="h-8 w-8 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:scale-110 transition-transform"
                                                                >
                                                                    <ExternalLink className="h-4 w-4 text-slate-400" />
                                                                </a>
                                                            )}
                                                        </div>

                                                        <div className="flex items-center gap-2 px-1">
                                                            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest opacity-80">Used in workspaces</span>
                                                            <div className="flex -space-x-2 ml-auto">
                                                                {products?.slice(0, 3).map((p) => (
                                                                    <div key={p.id} title={p.name} className="h-5 w-5 rounded-full border border-white dark:border-slate-900 bg-slate-900 text-white flex items-center justify-center text-[8px] font-black ring-2 ring-white">
                                                                        {p.name[0]}
                                                                    </div>
                                                                ))}
                                                                {products && products.length > 3 && (
                                                                    <div className="h-5 w-5 rounded-full border border-white bg-slate-200 text-slate-600 flex items-center justify-center text-[8px] font-black ring-2 ring-white">
                                                                        +{products.length - 3}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </AnimatePresence>

                    {/* Industrial Efficiency Monitor */}
                    <motion.div className="pt-8" variants={itemVariants}>
                        <Card className="border-none bg-slate-900 text-white rounded-3xl overflow-hidden shadow-xl relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                            <CardContent className="p-10 flex flex-col md:flex-row items-center gap-8 justify-between relative z-10">
                                <div className="space-y-4 max-w-xl">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] font-black uppercase tracking-widest text-green-400">
                                        <ShieldCheck className="h-3 w-3" /> Operational Infrastructure Map
                                    </div>
                                    <h2 className="text-3xl font-bold tracking-tight leading-tight">
                                        Your overhead is <span className="text-green-400 underline underline-offset-4 decoration-2">benchmarked.</span>
                                    </h2>
                                    <p className="text-sm font-medium text-slate-400 leading-relaxed italic">
                                        Monthly burn of <span className="text-white font-bold">${totalBurn}</span> is distributed across {products?.length} products, maintaining extreme global efficiency for a solo builder ecosystem.
                                    </p>
                                </div>
                                <Button className="bg-white hover:bg-green-500 text-slate-900 hover:text-white rounded-xl h-14 px-8 text-xs font-black uppercase tracking-widest transition-all shadow-lg min-w-[220px]">
                                    Full Audit Report
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>
            </main>
        </motion.div>
    );
}

function PhaseStat({ label, count, color }: { label: string, count: number | string, color: string }) {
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
    );
}
