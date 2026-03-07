'use client';

import { Sidebar } from '@/components/Sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Settings as SettingsIcon,
    User,
    Palette,
    Database,
    Shield,
    Bell,
    Download,
    Upload,
    Trash2,
    CheckCircle2,
    Moon,
    Sun,
    Monitor,
    Search,
    SlidersHorizontal,
    Filter
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSettings } from '@/lib/hooks/useSettings';
import { useProducts } from '@/lib/hooks/useProducts';
import { useStack } from '@/lib/hooks/useStack';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence, Variants } from 'framer-motion';

export default function SettingsPage() {
    const { settings, isLoading: settingsLoading, updateSettings } = useSettings();
    const { products } = useProducts();
    const { stack } = useStack();

    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Form State
    const [formState, setFormState] = useState({
        displayName: '',
        organization: '',
        email: ''
    });

    // Update form state when settings load
    useEffect(() => {
        if (settings) {
            setFormState({
                displayName: settings.displayName || '',
                organization: settings.organization || '',
                email: settings.email || ''
            });
        }
    }, [settings]);

    const [activeTab, setActiveTab] = useState('general');

    if (settingsLoading && !settings) {
        return (
            <div className="flex h-screen bg-white text-slate-900 items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Syncing System Nodes...</p>
                </div>
            </div>
        );
    }

    const handleSaveGeneral = async () => {
        setIsSaving(true);
        try {
            await updateSettings.mutateAsync({
                displayName: formState.displayName,
                organization: formState.organization,
                email: formState.email
            });
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        } catch (error) {
            console.error('Failed to save settings:', error);
        } finally {
            setIsSaving(false);
        }
    };

    const handleExport = () => {
        const data = {
            products,
            stack,
            settings,
            exportDate: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pos-system-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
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
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.4, ease: "easeOut" }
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
                {/* Header - Aligned with Dashboard */}
                <motion.header
                    className="h-16 border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 bg-white/80 backdrop-blur-sm z-30"
                    variants={itemVariants}
                >
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative w-full max-w-md group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-green-600" />
                            <Input
                                placeholder="Search settings & docs..."
                                className="pl-10 h-9 bg-slate-50 border-slate-200 rounded-lg text-sm focus:border-green-500 focus:ring-green-500"
                                readOnly
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <AnimatePresence>
                            {showSuccess && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="flex items-center gap-2 text-green-600 text-xs font-bold"
                                >
                                    <CheckCircle2 className="h-4 w-4" /> System Updated
                                </motion.div>
                            )}
                        </AnimatePresence>
                        {activeTab === 'general' && (
                            <Button
                                onClick={handleSaveGeneral}
                                disabled={isSaving}
                                size="sm"
                                className="h-9 px-6 rounded-lg font-bold bg-green-600 hover:bg-green-700 shadow-sm"
                            >
                                {isSaving ? "Saving..." : "Commit Changes"}
                            </Button>
                        )}
                    </div>
                </motion.header>

                <motion.div
                    className="p-8 pb-16 flex-1 space-y-8 max-w-5xl"
                    variants={itemVariants}
                >
                    <motion.div className="flex flex-col gap-1" variants={itemVariants}>
                        <h2 className="text-2xl font-bold tracking-tight">System Configuration</h2>
                        <p className="text-sm text-muted-foreground">Modify global parameters and user identity protocols.</p>
                    </motion.div>

                    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
                        <motion.div variants={itemVariants}>
                            <TabsList className="bg-transparent border-b border-slate-200 w-full justify-start rounded-none h-auto p-0 space-x-8">
                                <SettingsTabTrigger value="general" icon={User} label="Profile" />
                                <SettingsTabTrigger value="appearance" icon={Palette} label="Aesthetics" />
                                <SettingsTabTrigger value="data" icon={Database} label="Infrastructure" />
                                <SettingsTabTrigger value="security" icon={Shield} label="Governance" />
                            </TabsList>
                        </motion.div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                <TabsContent value="general" className="mt-0 space-y-6">
                                    <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-xl hover:shadow-green-500/5 transition-all duration-500">
                                        <CardHeader className="p-8 border-b border-slate-50">
                                            <CardTitle className="text-lg font-bold">Identity Layer</CardTitle>
                                            <CardDescription className="text-xs font-medium uppercase tracking-widest opacity-60">Personal & Organization Metadata</CardDescription>
                                        </CardHeader>
                                        <CardContent className="p-8 space-y-8">
                                            <div className="flex items-center gap-6 mb-4">
                                                <div className="h-20 w-20 rounded-2xl bg-slate-50 border-2 border-slate-100 flex items-center justify-center relative group overflow-hidden">
                                                    <User className="h-8 w-8 text-slate-300" />
                                                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                        <span className="text-[10px] text-white font-bold uppercase tracking-widest">Update</span>
                                                    </div>
                                                </div>
                                                <div className="space-y-1">
                                                    <h4 className="font-bold text-xl">{formState.displayName || "Unidentified User"}</h4>
                                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600">Global Administrator</p>
                                                </div>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Full Name</Label>
                                                    <Input
                                                        value={formState.displayName}
                                                        onChange={(e) => setFormState({ ...formState, displayName: e.target.value })}
                                                        className="h-10 rounded-lg border-slate-200 bg-slate-50 focus:border-green-500"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Organization</Label>
                                                    <Input
                                                        value={formState.organization}
                                                        onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                                                        className="h-10 rounded-lg border-slate-200 bg-slate-50 focus:border-green-500"
                                                    />
                                                </div>
                                                <div className="space-y-2 md:col-span-2">
                                                    <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Authorized Email</Label>
                                                    <Input
                                                        value={formState.email}
                                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                                        className="h-10 rounded-lg border-slate-200 bg-slate-50 focus:border-green-500"
                                                    />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-xl hover:shadow-green-500/5 transition-all duration-500">
                                        <CardHeader className="p-8 border-b border-slate-50">
                                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                                <Bell className="h-5 w-5 text-amber-500" /> Notifications
                                            </CardTitle>
                                            <CardDescription className="text-xs font-medium uppercase tracking-widest opacity-60">Communication Flow Settings</CardDescription>
                                        </CardHeader>
                                        <CardContent className="p-8 space-y-2">
                                            <NotificationRow
                                                label="Stage Transition Events"
                                                description="Notify when any product workspace moves to a new phase."
                                                checked={settings?.notifications?.stageTransitions}
                                                onChange={(val) => updateSettings.mutate({
                                                    notifications: { ...settings?.notifications, stageTransitions: val }
                                                } as any)}
                                            />
                                            <NotificationRow
                                                label="Governance Breaches"
                                                description="Trigger alerts when industrial criteria are not met."
                                                checked={settings?.notifications?.criteriaBreach}
                                                onChange={(val) => updateSettings.mutate({
                                                    notifications: { ...settings?.notifications, criteriaBreach: val }
                                                } as any)}
                                            />
                                            <NotificationRow
                                                label="Infrastructure Sync"
                                                description="Weekly operational reports and data mapping updates."
                                                checked={settings?.notifications?.dataSync}
                                                onChange={(val) => updateSettings.mutate({
                                                    notifications: { ...settings?.notifications, dataSync: val }
                                                } as any)}
                                            />
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                <TabsContent value="appearance" className="mt-0 space-y-6">
                                    <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-xl hover:shadow-green-500/5 transition-all duration-500">
                                        <CardHeader className="p-8 border-b border-slate-50">
                                            <CardTitle className="text-lg font-bold">Aesthetic Protocols</CardTitle>
                                            <CardDescription className="text-xs font-medium uppercase tracking-widest opacity-60">Global look and feel customization</CardDescription>
                                        </CardHeader>
                                        <CardContent className="p-8">
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                <ThemeButton
                                                    active={settings?.appearance?.theme === 'light'}
                                                    onClick={() => updateSettings.mutate({
                                                        appearance: { ...settings?.appearance, theme: 'light' }
                                                    } as any)}
                                                    icon={Sun}
                                                    label="Industrial White"
                                                />
                                                <ThemeButton
                                                    active={settings?.appearance?.theme === 'dark'}
                                                    onClick={() => updateSettings.mutate({
                                                        appearance: { ...settings?.appearance, theme: 'dark' }
                                                    } as any)}
                                                    icon={Moon}
                                                    label="Deep Space"
                                                />
                                                <ThemeButton
                                                    active={settings?.appearance?.theme === 'system'}
                                                    onClick={() => updateSettings.mutate({
                                                        appearance: { ...settings?.appearance, theme: 'system' }
                                                    } as any)}
                                                    icon={Monitor}
                                                    label="Auto Sync"
                                                />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                <TabsContent value="data" className="mt-0">
                                    <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-xl hover:shadow-green-500/5 transition-all duration-500">
                                        <CardHeader className="p-8 border-b border-slate-50">
                                            <CardTitle className="text-lg font-bold">System Portability</CardTitle>
                                            <CardDescription className="text-xs font-medium uppercase tracking-widest opacity-60">Backup and infrastructure migration</CardDescription>
                                        </CardHeader>
                                        <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-6">
                                            <div className="h-16 w-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-2">
                                                <Database className="h-8 w-8 text-slate-300" />
                                            </div>
                                            <div className="max-w-md space-y-2">
                                                <h4 className="font-bold text-lg">Full Operational Backup</h4>
                                                <p className="text-sm text-muted-foreground italic">Export your entire product registry, decisions log, and tech stack as a portable JSON identity.</p>
                                            </div>
                                            <Button
                                                onClick={handleExport}
                                                variant="outline"
                                                className="h-12 px-8 rounded-xl font-bold border-slate-200 hover:bg-slate-50 shadow-sm"
                                            >
                                                <Download className="mr-2 h-4 w-4" /> Trigger Export Protocol
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                <TabsContent value="security" className="mt-0">
                                    <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-xl hover:shadow-green-500/5 transition-all duration-500">
                                        <CardHeader className="p-8 border-b border-slate-50">
                                            <CardTitle className="text-lg font-bold">Security & RLS</CardTitle>
                                            <CardDescription className="text-xs font-medium uppercase tracking-widest opacity-60">Authentication and authorization logs</CardDescription>
                                        </CardHeader>
                                        <CardContent className="p-8 space-y-6">
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Identity Token</Label>
                                                <div className="h-12 rounded-xl bg-slate-50 px-5 flex items-center justify-between font-mono text-xs border border-slate-100 italic">
                                                    <span className="opacity-50">{settings?.email || "pos_admin_secure"}</span>
                                                    <Badge variant="outline" className="text-[9px] font-black uppercase text-green-600 border-green-200 px-2 py-0">Active Session</Badge>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>
                            </motion.div>
                        </AnimatePresence>
                    </Tabs>
                </motion.div>
            </main>
        </motion.div>
    );
}

function SettingsTabTrigger({ value, icon: Icon, label }: { value: string, icon: any, label: string }) {
    return (
        <TabsTrigger
            value={value}
            className="group px-0 py-4 flex items-center gap-2.5 bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-green-600 rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 transition-all"
        >
            <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-slate-50 group-data-[state=active]:bg-green-50 transition-colors">
                <Icon className="h-4 w-4 opacity-40 group-data-[state=active]:opacity-100 group-data-[state=active]:text-green-600 transition-colors" />
            </div>
            <span className="font-bold text-sm tracking-tight opacity-40 group-hover:opacity-100 group-data-[state=active]:opacity-100 transition-opacity">
                {label}
            </span>
        </TabsTrigger>
    );
}

function NotificationRow({ label, description, checked = false, onChange }: { label: string, description: string, checked?: boolean, onChange: (val: boolean) => void }) {
    return (
        <div className="flex items-center justify-between py-5 border-b border-slate-50 last:border-0 group">
            <div className="space-y-1">
                <h5 className="font-bold text-sm group-hover:text-green-600 transition-colors">{label}</h5>
                <p className="text-[11px] text-muted-foreground font-medium">{description}</p>
            </div>
            <div
                onClick={() => onChange(!checked)}
                className={cn(
                    "h-6 w-11 rounded-full p-1 cursor-pointer transition-colors duration-300",
                    checked ? "bg-green-600" : "bg-slate-200"
                )}>
                <div className={cn(
                    "h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-300",
                    checked ? "translate-x-5" : "translate-x-0"
                )} />
            </div>
        </div>
    );
}

function ThemeButton({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) {
    return (
        <div
            onClick={onClick}
            className={cn(
                "p-6 rounded-3xl border-2 cursor-pointer transition-all hover:bg-slate-50 group flex flex-col items-center gap-3 relative flex-1 text-center",
                active ? "border-green-600 bg-green-50/50 shadow-sm" : "border-slate-100 bg-white"
            )}>
            <div className={cn(
                "h-10 w-10 rounded-xl flex items-center justify-center",
                active ? "bg-green-600 text-white" : "bg-slate-50 text-slate-400 opacity-60"
            )}>
                <Icon className="h-5 w-5" />
            </div>
            <span className={cn("text-[10px] font-black uppercase tracking-widest", active ? "text-green-600" : "text-slate-400")}>{label}</span>
            {active && (
                <div className="absolute top-3 right-3 h-2 w-2 rounded-full bg-green-600 animate-pulse" />
            )}
        </div>
    );
}
