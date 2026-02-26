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
    Monitor
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useProductStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { accentColorMap } from '@/components/ThemeProvider';


export default function SettingsPage() {
    const isAuthenticated = useProductStore((state) => state.isAuthenticated);
    const settings = useProductStore((state) => state.settings);
    const products = useProductStore((state) => state.products);
    const stack = useProductStore((state) => state.stack);
    const productProgress = useProductStore((state) => state.productProgress);

    const updateSettings = useProductStore((state) => state.updateSettings);
    const updateNotificationSetting = useProductStore((state) => state.updateNotificationSetting);
    const updateAppearanceSetting = useProductStore((state) => state.updateAppearanceSetting);
    const purgeData = useProductStore((state) => state.purgeData);

    const router = useRouter();
    const [hydrated, setHydrated] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Form State (for General settings that require explicit save)
    const [formState, setFormState] = useState({
        displayName: '',
        organization: '',
        email: ''
    });

    useEffect(() => {
        setHydrated(true);
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    // Update form state when settings hydrate
    useEffect(() => {
        if (settings && hydrated) {
            setFormState({
                displayName: settings.displayName,
                organization: settings.organization,
                email: settings.email
            });
        }
    }, [settings, hydrated]);

    const [activeTab, setActiveTab] = useState('general');

    if (!hydrated || !isAuthenticated) return null;

    const handleSaveGeneral = () => {
        setIsSaving(true);
        setTimeout(() => {
            updateSettings({
                displayName: formState.displayName,
                organization: formState.organization,
                email: formState.email
            });
            setIsSaving(false);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        }, 800);
    };

    const handleExport = () => {
        const data = {
            products,
            stack,
            productProgress,
            settings,
            exportDate: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `product-os-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target?.result as string);
                // Validations could be added here
                if (data.products && data.stack) {
                    // For a simple local sync, we just overwrite the store by re-hydrating or manual set
                    // Since we're using persist middleware, writing to localStorage and reloading is the safest brute-force import
                    localStorage.setItem('product-os-storage', JSON.stringify({
                        state: {
                            ...data,
                            isAuthenticated: true // Keep user logged in after import
                        },
                        version: 0
                    }));
                    window.location.reload();
                }
            } catch (err) {
                alert("Invalid backup file.");
            }
        };
        reader.readAsText(file);
    };

    return (
        <div className="flex min-h-screen bg-neutral-50 dark:bg-slate-950 text-foreground transition-all duration-500">
            <Sidebar />

            <main className="flex-1 pl-64 flex flex-col">
                <header className="h-20 flex items-center px-10 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-neutral-50/80 dark:bg-slate-950/80 backdrop-blur-md z-30 justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                            <SettingsIcon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h1 className="font-bold text-lg tracking-tight">Settings</h1>
                            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">System Configuration</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        {showSuccess && (
                            <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold animate-in fade-in slide-in-from-right-2">
                                <CheckCircle2 className="h-4 w-4" /> Changes Saved
                            </div>
                        )}
                        {activeTab === 'general' && (
                            <Button
                                onClick={handleSaveGeneral}
                                disabled={isSaving}
                                className="h-10 px-6 rounded-xl font-bold shadow-sm min-w-[120px] animate-in fade-in zoom-in-95"
                            >
                                {isSaving ? "Saving..." : "Save Changes"}
                            </Button>
                        )}
                    </div>
                </header>

                <div className="p-10 max-w-5xl mx-auto w-full">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
                        <TabsList className="bg-transparent border-b border-slate-200 dark:border-slate-800 w-full justify-start rounded-none h-auto p-0 space-x-8">
                            <SettingsTabTrigger value="general" icon={User} label="General" />
                            <SettingsTabTrigger value="appearance" icon={Palette} label="Appearance" />
                            <SettingsTabTrigger value="data" icon={Database} label="Data Management" />
                            <SettingsTabTrigger value="security" icon={Shield} label="Security" />
                        </TabsList>

                        <TabsContent value="general" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                            <div className="grid gap-6">
                                <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 rounded-3xl overflow-hidden shadow-sm">
                                    <CardHeader className="p-8 border-b border-slate-100 dark:border-slate-800">
                                        <CardTitle className="text-xl font-bold">Workspace Profile</CardTitle>
                                        <CardDescription className="text-sm font-medium">Manage your personal and workspace identity.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-8 space-y-6">
                                        <div className="flex items-center gap-6 mb-8">
                                            <div className="h-20 w-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-4 border-white dark:border-slate-900 shadow-md overflow-hidden relative group cursor-pointer">
                                                <User className="h-8 w-8 text-muted-foreground" />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <span className="text-[10px] text-white font-bold uppercase">Change</span>
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <h4 className="font-bold text-lg">{formState.displayName || "Product Manager"}</h4>
                                                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Global Admin</p>
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Display Name</Label>
                                                <Input
                                                    value={formState.displayName}
                                                    onChange={(e) => setFormState({ ...formState, displayName: e.target.value })}
                                                    className="h-12 rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Organization</Label>
                                                <Input
                                                    value={formState.organization}
                                                    onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                                                    className="h-12 rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
                                                />
                                            </div>
                                            <div className="space-y-2 md:col-span-2">
                                                <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Email Address</Label>
                                                <Input
                                                    value={formState.email}
                                                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                                    className="h-12 rounded-xl border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
                                                />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 rounded-3xl overflow-hidden shadow-sm">
                                    <CardHeader className="p-8 border-b border-slate-100 dark:border-slate-800">
                                        <CardTitle className="text-xl font-bold text-amber-600 dark:text-amber-500 flex items-center gap-2">
                                            <Bell className="h-5 w-5" /> Notifications
                                        </CardTitle>
                                        <CardDescription className="text-sm font-medium">Configure how you want to be alerted for stage completions.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-8 space-y-4">
                                        <NotificationRow
                                            label="Stage Transition Alerts"
                                            description="Notify when a product moves to the next phase."
                                            checked={settings.notifications.stageTransitions}
                                            onChange={(val) => updateNotificationSetting('stageTransitions', val)}
                                        />
                                        <NotificationRow
                                            label="Criteria Breach Alerts"
                                            description="Alert when a signal card hits a 'Fail' state."
                                            checked={settings.notifications.criteriaBreach}
                                            onChange={(val) => updateNotificationSetting('criteriaBreach', val)}
                                        />
                                        <NotificationRow
                                            label="Data Persistence Sync"
                                            description="Weekly backup notifications for your local storage."
                                            checked={settings.notifications.dataSync}
                                            onChange={(val) => updateNotificationSetting('dataSync', val)}
                                        />
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>

                        <TabsContent value="appearance" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                            <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 rounded-3xl overflow-hidden shadow-sm">
                                <CardHeader className="p-8 border-b border-slate-100 dark:border-slate-800">
                                    <CardTitle className="text-xl font-bold">Interface Style</CardTitle>
                                    <CardDescription className="text-sm font-medium">Customize the look and feel of your workspace.</CardDescription>
                                </CardHeader>
                                <CardContent className="p-8 space-y-10">
                                    <div className="space-y-4">
                                        <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Color Mode</Label>
                                        <div className="grid grid-cols-3 gap-4">
                                            <ThemeButton
                                                active={settings.appearance.theme === 'light'}
                                                onClick={() => updateAppearanceSetting('theme', 'light')}
                                                icon={Sun}
                                                label="Light"
                                            />
                                            <ThemeButton
                                                active={settings.appearance.theme === 'dark'}
                                                onClick={() => updateAppearanceSetting('theme', 'dark')}
                                                icon={Moon}
                                                label="Dark"
                                            />
                                            <ThemeButton
                                                active={settings.appearance.theme === 'system'}
                                                onClick={() => updateAppearanceSetting('theme', 'system')}
                                                icon={Monitor}
                                                label="System"
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="data" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                            <div className="grid gap-6">
                                <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 rounded-3xl overflow-hidden shadow-sm">
                                    <CardHeader className="p-8 border-b border-slate-100 dark:border-slate-800">
                                        <CardTitle className="text-xl font-bold">Portability</CardTitle>
                                        <CardDescription className="text-sm font-medium">Export or import your entire product inventory.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-8 flex flex-col md:flex-row gap-4">
                                        <Button
                                            onClick={handleExport}
                                            variant="outline"
                                            className="h-14 flex-1 rounded-2xl gap-3 font-bold border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900"
                                        >
                                            <Download className="h-5 w-5 opacity-60" /> Export JSON
                                        </Button>
                                        <div className="flex-1 relative">
                                            <input
                                                type="file"
                                                accept=".json"
                                                onChange={handleImport}
                                                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                            />
                                            <Button variant="outline" className="h-14 w-full rounded-2xl gap-3 font-bold border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900">
                                                <Upload className="h-5 w-5 opacity-60" /> Import JSON
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-rose-200/50 dark:border-rose-900/30 bg-rose-50/30 dark:bg-rose-950/10 rounded-3xl overflow-hidden shadow-sm">
                                    <CardHeader className="p-8">
                                        <CardTitle className="text-xl font-bold text-rose-600 dark:text-rose-400">Danger Zone</CardTitle>
                                        <CardDescription className="text-sm font-medium text-rose-600/70 dark:text-rose-400/70">Irreversible actions that affect your entire workspace.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-8 flex justify-between items-center bg-rose-50/50 dark:bg-rose-950/20">
                                        <div className="space-y-1">
                                            <h4 className="font-bold text-sm text-rose-700 dark:text-rose-300">Destroy All Local Data</h4>
                                            <p className="text-xs font-medium text-rose-600/60 dark:text-rose-400/60 leading-relaxed">This will purge all products, stages, and stack items from your browser storage.</p>
                                        </div>
                                        <Button
                                            onClick={() => {
                                                if (confirm("Are you SURE? This will delete EVERYTHING.")) {
                                                    purgeData();
                                                }
                                            }}
                                            variant="destructive"
                                            className="h-12 px-6 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-rose-200 dark:shadow-none"
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" /> Purge OS
                                        </Button>
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>

                        <TabsContent value="security" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                            <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 rounded-3xl overflow-hidden shadow-sm">
                                <CardHeader className="p-8 border-b border-slate-100 dark:border-slate-800">
                                    <CardTitle className="text-xl font-bold">Authentication</CardTitle>
                                    <CardDescription className="text-sm font-medium">Protect your product roadmap with secure access.</CardDescription>
                                </CardHeader>
                                <CardContent className="p-8 space-y-8">
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-bold uppercase tracking-widest opacity-60">Current Key</Label>
                                        <div className="h-12 rounded-xl bg-slate-100 dark:bg-slate-800 px-4 flex items-center justify-between font-mono text-xs opacity-80 border border-slate-200/50 dark:border-slate-800/50">
                                            <span>••••••••••••••••••••••••••••••</span>
                                            <Badge variant="outline" className="text-[9px] font-black uppercase text-emerald-600 border-emerald-200 dark:border-emerald-800 py-0 h-5">Verified</Badge>
                                        </div>
                                    </div>
                                    <Button
                                        onClick={() => {
                                            if (confirm("Rotating your security key will sign out all other active sessions for this local instance. Proceed?")) {
                                                const btn = document.activeElement as HTMLButtonElement;
                                                const originalText = btn.innerText;
                                                btn.innerText = "Rotating...";
                                                btn.disabled = true;
                                                setTimeout(() => {
                                                    btn.innerText = "Success ✓";
                                                    setTimeout(() => {
                                                        btn.innerText = originalText;
                                                        btn.disabled = false;
                                                    }, 2000);
                                                }, 1500);
                                            }
                                        }}
                                        variant="ghost"
                                        className="h-12 w-full rounded-2xl font-bold text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-800"
                                    >
                                        Rotate Security Key
                                    </Button>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </main>
        </div>
    );
}

function SettingsTabTrigger({ value, icon: Icon, label }: { value: string, icon: any, label: string }) {
    return (
        <TabsTrigger
            value={value}
            className="group px-0 py-4 flex items-center gap-2.5 bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-primary transition-all overflow-hidden"
        >
            <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-slate-800 group-data-[state=active]:bg-primary/10 transition-colors">
                <Icon className="h-4 w-4 opacity-60 group-data-[state=active]:opacity-100 group-data-[state=active]:text-primary transition-colors" />
            </div>
            <span className="font-bold text-sm tracking-tight opacity-60 group-hover:opacity-100 group-data-[state=active]:opacity-100 transition-opacity">
                {label}
            </span>
        </TabsTrigger>
    );
}

function NotificationRow({ label, description, checked = false, onChange }: { label: string, description: string, checked?: boolean, onChange: (val: boolean) => void }) {
    return (
        <div className="flex items-center justify-between py-4 border-b border-slate-50 dark:border-slate-800/50 last:border-0 group">
            <div className="space-y-1">
                <h5 className="font-bold text-sm group-hover:text-primary transition-colors">{label}</h5>
                <p className="text-xs text-muted-foreground font-medium">{description}</p>
            </div>
            <div
                onClick={() => onChange(!checked)}
                className={cn(
                    "h-6 w-11 rounded-full p-1 cursor-pointer transition-colors duration-200",
                    checked ? "bg-primary" : "bg-slate-200 dark:bg-slate-800"
                )}>
                <div className={cn(
                    "h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200",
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
                "p-4 rounded-2xl border-2 cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-800 group flex flex-col items-center gap-2 relative",
                active ? "border-primary bg-primary/5 shadow-inner" : "border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex-1"
            )}>
            <Icon className={cn("h-6 w-6 mb-1", active ? "text-primary stroke-[2.5]" : "text-slate-400 opacity-60")} />
            <span className={cn("text-xs font-black uppercase tracking-widest", active ? "text-primary" : "text-slate-400")}>{label}</span>
            {active && <CheckCircle2 className="absolute top-2 right-2 h-3.5 w-3.5 text-primary" />}
        </div>
    );
}

function ColorCircle({ color, active = false, onClick }: { color: string, active?: boolean, onClick: () => void }) {
    const colorMap: Record<string, string> = {
        blue: "bg-blue-600",
        indigo: "bg-indigo-600",
        emerald: "bg-emerald-600",
        rose: "bg-rose-600",
        amber: "bg-amber-600",
        zinc: "bg-slate-900 dark:bg-white"
    };

    return (
        <div
            onClick={onClick}
            className={cn(
                "h-10 w-10 rounded-full cursor-pointer border-4 flex items-center justify-center transition-all hover:scale-110",
                active ? "border-primary/20 scale-110" : "border-transparent"
            )}>
            <div className={cn("h-full w-full rounded-full shadow-lg", colorMap[color])} />
        </div>
    );
}
