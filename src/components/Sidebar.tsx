'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Layers,
    Settings,
    BarChart3,
    Zap,
    LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useProductStore } from '@/lib/store';

export function Sidebar() {
    const pathname = usePathname();
    const logout = useProductStore((state) => state.logout);
    const settings = useProductStore((state) => state.settings);

    const navItems = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Tech Stack', href: '/stack', icon: Zap },
        { name: 'Summary', href: '/summary', icon: BarChart3 },
        { name: 'Settings', href: '/settings', icon: Settings },
    ];

    return (
        <aside className="w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen fixed left-0 top-0 z-40 transition-colors duration-300">
            <div className="p-8">
                <div className="flex items-center gap-3 mb-8">
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                        <Layers className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="font-black text-xl tracking-tighter text-slate-900 dark:text-white uppercase"><span className="text-primary">POS</span></h1>
                        <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">Operating System</p>
                    </div>
                </div>

                <nav className="space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900"
                                )}
                            >
                                {isActive && (
                                    <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full" />
                                )}
                                <item.icon className={cn(
                                    "h-5 w-5 transition-transform duration-200 group-hover:scale-110",
                                    isActive ? "text-primary" : "text-slate-400"
                                )} />
                                <span className="font-bold text-sm tracking-tight">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-auto p-6 border-t border-slate-100 dark:border-slate-900">
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-primary">
                            {settings.displayName?.[0] || 'U'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-bold truncate text-slate-900 dark:text-white">{settings.displayName || "User"}</p>
                            <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500 truncate uppercase tracking-widest">{settings.organization || "Indie Studio"}</p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => logout()}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all font-bold text-sm"
                >
                    <LogOut className="h-5 w-5" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
