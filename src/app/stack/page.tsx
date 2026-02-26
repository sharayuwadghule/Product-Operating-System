'use client';

import { useProductStore } from '@/lib/store';
import { Sidebar } from '@/components/Sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    Layers,
    Database,
    Globe,
    ShieldCheck,
    Cloud,
    CreditCard,
    Plus,
    Box,
    ExternalLink,
    Trash2,
    Settings2,
    Search,
    MoreVertical
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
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

const iconMap: Record<string, any> = {
    'Database': Database,
    'Cloud': Cloud,
    'Globe': Globe,
    'CreditCard': CreditCard,
    'Box': Box,
    'Layers': Layers,
    'ShieldCheck': ShieldCheck
};

export default function ProductStackPage() {
    const products = useProductStore((state) => state.products);
    const stack = useProductStore((state) => state.stack);
    const addStackItem = useProductStore((state) => state.addStackItem);
    const deleteStackItem = useProductStore((state) => state.deleteStackItem);
    const isAuthenticated = useProductStore((state) => state.isAuthenticated);

    const router = useRouter();
    const [hydrated, setHydrated] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Form state
    const [newName, setNewName] = useState('');
    const [newCategory, setNewCategory] = useState('');
    const [newDescription, setNewDescription] = useState('');

    useEffect(() => {
        setHydrated(true);
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    if (!hydrated || !isAuthenticated) return null;

    const filteredItems = stack.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddService = () => {
        if (!newName || !newCategory) return;

        addStackItem({
            name: newName,
            category: newCategory,
            description: newDescription || "No description provided.",
            status: 'Active',
            iconName: 'Box' // Default icon for new items
        });

        // Reset and close
        setNewName('');
        setNewCategory('');
        setNewDescription('');
        setIsAddModalOpen(false);
    };

    return (
        <div className="flex min-h-screen bg-neutral-50 dark:bg-slate-950 text-foreground">
            <Sidebar />

            <main className="flex-1 pl-64 flex flex-col">
                {/* Minimal Header */}
                <header className="h-20 flex items-center px-10 justify-between sticky top-0 bg-neutral-50/80 dark:bg-slate-950/80 backdrop-blur-md z-30">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                            <Layers className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h1 className="font-bold text-lg tracking-tight">Product Stack</h1>
                            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">Inventory Management</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                            <Input
                                placeholder="Search stack..."
                                className="pl-9 h-10 w-64 rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:ring-primary/10 text-xs font-medium"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                            <DialogTrigger asChild>
                                <Button size="sm" className="h-10 px-5 font-bold rounded-xl shadow-sm gap-2">
                                    <Plus className="h-4 w-4" /> Add Service
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="rounded-3xl border-slate-200 dark:border-slate-800">
                                <DialogHeader>
                                    <DialogTitle className="text-xl font-bold">New Service</DialogTitle>
                                    <DialogDescription className="text-sm font-medium">Add a tool to your shared global inventory.</DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-5 py-4">
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Service Name</Label>
                                        <Input
                                            placeholder="e.g. AWS, Github"
                                            className="h-12 rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
                                            value={newName}
                                            onChange={(e) => setNewName(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Layer / Category</Label>
                                        <Input
                                            placeholder="e.g. Storage, Hosting"
                                            className="h-12 rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
                                            value={newCategory}
                                            onChange={(e) => setNewCategory(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Description</Label>
                                        <Input
                                            placeholder="Purpose of this service..."
                                            className="h-12 rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
                                            value={newDescription}
                                            onChange={(e) => setNewDescription(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button onClick={handleAddService} className="w-full h-12 rounded-2xl font-bold uppercase tracking-widest text-[10px]">Add to Stack</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </header>

                <div className="p-10 max-w-7xl mx-auto w-full space-y-12">
                    {/* Simplified Stats Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <SimpleStat label="Active Stack" value={stack.length.toString()} icon={ShieldCheck} subtitle="Verified infrastructure" />
                        <SimpleStat label="Usage Score" value="98%" icon={Box} subtitle="Efficiency rating" />
                        <SimpleStat label="Portfolio Exposure" value={products.length.toString()} icon={Layers} subtitle="Active product nodes" />
                    </div>

                    {/* Minimal Grid Layout */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/50">Shared Infrastructure</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <AnimatePresence mode="popLayout">
                                {filteredItems.map((item, idx) => {
                                    const Icon = iconMap[item.iconName] || Box;
                                    return (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="group relative"
                                        >
                                            <Card className="border-slate-200 dark:border-slate-800/60 bg-white dark:bg-slate-900/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 rounded-3xl overflow-hidden cursor-pointer group">
                                                <CardContent className="p-6">
                                                    <div className="flex justify-between items-start mb-6">
                                                        <div className="h-12 w-12 rounded-2xl bg-neutral-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                            <Icon className="h-6 w-6 text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors" />
                                                        </div>

                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <MoreVertical className="h-4 w-4" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end" className="rounded-xl border-slate-200 dark:border-slate-800">
                                                                <DropdownMenuItem className="text-xs font-bold gap-2 focus:bg-slate-100 dark:focus:bg-slate-800">
                                                                    <Settings2 className="h-3.5 w-3.5" /> Edit Service
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem
                                                                    className="text-xs font-bold gap-2 text-destructive focus:bg-rose-50 dark:focus:bg-rose-950/20"
                                                                    onClick={() => deleteStackItem(item.id)}
                                                                >
                                                                    <Trash2 className="h-3.5 w-3.5" /> Remove
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </div>

                                                    <div className="space-y-4">
                                                        <div className="space-y-1">
                                                            <div className="flex items-center gap-2">
                                                                <h3 className="font-bold text-lg tracking-tight">{item.name}</h3>
                                                                <div className={cn(
                                                                    "h-1.5 w-1.5 rounded-full",
                                                                    item.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                                                                )} />
                                                            </div>
                                                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{item.category}</p>
                                                        </div>

                                                        <p className="text-sm text-slate-500 font-medium leading-relaxed line-clamp-2">
                                                            {item.description}
                                                        </p>

                                                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                                            <div className="flex -space-x-2">
                                                                {products.slice(0, 3).map((p, i) => (
                                                                    <div key={p.id} title={p.name} className="h-6 w-6 rounded-full border-2 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden cursor-help">
                                                                        <span className="text-[8px] font-black">{p.name[0]}</span>
                                                                    </div>
                                                                ))}
                                                                {products.length > 3 && (
                                                                    <div className="h-6 w-6 rounded-full border-2 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                                                        <span className="text-[8px] font-black">+{products.length - 3}</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                            <Button variant="ghost" className="h-8 pr-0 font-bold text-xs gap-1.5 text-primary hover:bg-transparent hover:translate-x-1 transition-all">
                                                                Details <ExternalLink className="h-3 w-3" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Simplfied Insight Section */}
                    <div className="pt-10">
                        <Card className="border-none bg-primary/5 dark:bg-primary/10 rounded-[2.5rem] overflow-hidden">
                            <CardContent className="p-10 flex flex-col md:flex-row items-center gap-8 justify-between text-center md:text-left">
                                <div className="space-y-4 max-w-xl">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 text-[10px] font-black uppercase tracking-widest text-primary">
                                        <ShieldCheck className="h-3 w-3" /> Stack Efficiency Monitor
                                    </div>
                                    <h2 className="text-3xl font-black tracking-tighter uppercase leading-tight">
                                        Your architecture is <span className="text-primary italic">remarkably lean</span>.
                                    </h2>
                                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed">
                                        You are currently utilizing shared instances across all validation phases, keeping your overhead at near-zero. No technical debt alerts detected.
                                    </p>
                                </div>
                                <Button className="h-14 px-8 rounded-2xl shadow-xl shadow-primary/20 font-bold uppercase tracking-widest text-[11px] min-w-[200px]">
                                    Optimize Connections
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}

function SimpleStat({ label, value, icon: Icon, subtitle }: { label: string, value: string, icon: any, subtitle: string }) {
    return (
        <div className="space-y-3 p-2">
            <div className="flex items-center gap-3">
                <div className="h-5 w-5 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="h-3 w-3 text-primary" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{label}</span>
            </div>
            <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black tracking-tighter">{value}</span>
                <span className="text-[11px] font-bold text-emerald-500 opacity-80 uppercase tracking-tighter">{subtitle}</span>
            </div>
        </div>
    );
}
