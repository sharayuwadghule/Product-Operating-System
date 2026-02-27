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
import { useSettings } from '@/lib/hooks/useSettings';
import { createBrowserClient } from '@supabase/ssr'
import { useState } from 'react';

export function Sidebar() {
    const pathname = usePathname();
    const { settings } = useSettings();
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))

    const handleLogout = async () => {
        await supabase.auth.signOut();
        window.location.href = '/login';
    };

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
                    <div className="h-10 w-10 rounded-xl bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/20">
                        <Layers className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="font-black text-xl tracking-tighter text-slate-900 dark:text-white uppercase"><span className="text-green-500">POS</span></h1>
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
                                        ? "bg-green-50 text-green-600"
                                        : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900"
                                )}
                            >
                                {isActive && (
                                    <div className="absolute left-0 w-1 h-6 bg-green-500 rounded-r-full" />
                                )}
                                <item.icon className={cn(
                                    "h-5 w-5 transition-transform duration-200 group-hover:scale-110",
                                    isActive ? "text-green-600" : "text-slate-400"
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
                        <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-green-600">
                            {settings?.displayName?.[0] || 'U'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-bold truncate text-slate-900 dark:text-white">{settings?.displayName || "User"}</p>
                            <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500 truncate uppercase tracking-widest">{settings?.organization || "Indie Studio"}</p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all font-bold text-sm"
                >
                    <LogOut className="h-5 w-5" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
