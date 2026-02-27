'use client';

import { createBrowserClient } from '@supabase/ssr'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Layers, ArrowRight, Quote } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const [supabase] = useState(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ))
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setIsLoading(false);
        } else {
            router.push('/dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white flex flex-col lg:flex-row overflow-hidden font-sans text-black">
            {/* Left Side - The Brand Narrative (Premium Style) */}
            <div className="relative w-full lg:w-1/2 bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 flex flex-col p-10 lg:p-20 text-white overflow-hidden">
                {/* Premium Background Elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-green-500/30 to-transparent transform skew-x-12 translate-x-32 hidden lg:block" />
                <div className="absolute bottom-0 left-0 w-1/4 h-full bg-gradient-to-t from-green-500/20 to-transparent transform -skew-y-12 -translate-y-32 hidden lg:block" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(34,197,94,0.1),transparent_50%)] hidden lg:block" />

                <Link href="/" className="relative z-20 flex items-center gap-3 group self-start">
                    <div className="h-11 w-11 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center rounded-lg shadow-lg transition-all duration-300 group-hover:rotate-6 group-hover:shadow-green-400/50">
                        <Layers className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex flex-col -space-y-0.5">
                        <h1 className="font-black text-2xl tracking-tight uppercase text-white">
                            POS
                        </h1>
                        <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-green-300">Product Operating System</span>
                    </div>
                </Link>

                <div className="relative z-20 mt-16 max-w-xl">
                    <div className="h-1 w-12 bg-gradient-to-r from-green-400 to-green-500 mb-6 rounded-full" />
                    <Quote className="h-12 w-12 text-green-400/10 absolute -top-6 -left-6 -z-10" />
                    <blockquote className="space-y-6">
                        <p className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                            "The difference between a <span className="text-transparent bg-gradient-to-r from-green-400 to-green-500 bg-clip-text">feature</span> and a <span className="text-transparent bg-gradient-to-r from-green-400 to-green-500 bg-clip-text underline decoration-4 underline-offset-4">company</span> is the operating system behind it."
                        </p>
                        <footer className="flex flex-col gap-1">
                            <span className="text-xs font-black uppercase tracking-[0.3em] text-white">9-Stage Product Operating System</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Validated Framework for Serious Founders</span>
                        </footer>
                    </blockquote>
                </div>

                {/* Enhanced Stats with better positioning */}
                <div className="absolute bottom-8 right-8 flex gap-8 opacity-70">
                    <div className="flex flex-col text-right">
                        <span className="text-2xl font-bold tracking-tight leading-none text-white">6,500+</span>
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Validated Alumni</span>
                    </div>
                    <div className="flex flex-col text-right">
                        <span className="text-2xl font-bold tracking-tight leading-none text-white">$1.8B+</span>
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Capital Raised</span>
                    </div>
                    <div className="flex flex-col text-right">
                        <span className="text-2xl font-bold tracking-tight leading-none text-white">200+</span>
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Global Cities</span>
                    </div>
                </div>
            </div>

            {/* Right Side - Login Form (Premium Layout) */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-20 bg-gradient-to-br from-white to-slate-50/50">
                <div className="w-full max-w-[480px] space-y-16">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 border border-green-200 bg-green-50 text-green-600 text-xs font-bold uppercase tracking-widest rounded-full">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                            Secure Access Portal
                        </div>
                        <h2 className="text-5xl font-bold tracking-tight leading-tight">
                            Access Your <span className="text-transparent bg-gradient-to-r from-green-600 to-green-700 bg-clip-text">Framework</span>
                        </h2>
                        <p className="text-slate-600 font-medium text-base leading-relaxed max-w-lg">
                            Join 6,500+ founders using the most systematic approach to building successful products.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-10">
                        <div className="space-y-8">
                            <div className="space-y-3 group">
                                <Label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 group-focus-within:text-green-600 transition-colors">
                                    Professional Email
                                </Label>
                                <Input
                                    id="email"
                                    placeholder="founder@company.com"
                                    type="email"
                                    autoCapitalize="none"
                                    autoComplete="email"
                                    autoCorrect="off"
                                    disabled={isLoading}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="h-16 bg-white border border-slate-200 rounded-lg focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:border-green-500 transition-all font-medium placeholder:text-slate-300 shadow-sm hover:shadow-md"
                                />
                            </div>
                            <div className="space-y-3 group">
                                <Label htmlFor="password" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 group-focus-within:text-green-600 transition-colors flex justify-between">
                                    Access Code
                                    <span className="text-xs text-slate-400 hover:text-green-600 cursor-pointer transition-colors">Forgot?</span>
                                </Label>
                                <Input
                                    id="password"
                                    placeholder="Enter your secure code"
                                    type="password"
                                    autoCapitalize="none"
                                    disabled={isLoading}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="h-16 bg-white border border-slate-200 rounded-lg focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:border-green-500 transition-all font-medium placeholder:text-slate-300 shadow-sm hover:shadow-md"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-6 pt-6">
                            <Button
                                disabled={isLoading}
                                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg h-16 text-sm font-bold uppercase tracking-wider transition-all duration-200 group overflow-hidden shadow-lg hover:shadow-xl"
                            >
                                {isLoading ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Authenticating...
                                    </div>
                                ) : (
                                    <span className="flex items-center">
                                        Access Framework <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                )}
                            </Button>

                            <div className="relative py-4">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-slate-200" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase font-bold tracking-wider">
                                    <span className="bg-gradient-to-r from-white to-slate-50 px-6 text-slate-400">
                                        Or explore without commitment
                                    </span>
                                </div>
                            </div>

                            <Button
                                variant="outline"
                                type="button"
                                disabled={isLoading}
                                onClick={handleLogin}
                                className="border-2 border-slate-300 hover:border-green-400 hover:bg-green-50 rounded-lg h-14 text-sm font-bold uppercase tracking-wider transition-all duration-200"
                            >
                                Try Demo Experience
                            </Button>
                        </div>
                    </form>

                    <div className="pt-16 border-t border-slate-200 flex flex-col gap-6">
                        <div className="flex items-center justify-center gap-8 text-xs">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="font-medium text-slate-600">Framework Online</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span className="font-medium text-slate-600">Encrypted Connection</span>
                            </div>
                        </div>
                        <p className="text-xs font-medium text-slate-500 leading-relaxed text-center max-w-md mx-auto">
                            By accessing this framework, you agree to our <Link href="#" className="text-green-600 hover:text-green-700 font-semibold underline underline-offset-2">Terms of Systematic Engagement</Link> and <Link href="#" className="text-green-600 hover:text-green-700 font-semibold underline underline-offset-2">Privacy Framework</Link>.
                        </p>
                        <div className="flex items-center justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                            <span>POS v3.0</span>
                            <div className="h-1 w-1 bg-slate-300 rounded-full" />
                            <span>Enterprise Security</span>
                            <div className="h-1 w-1 bg-slate-300 rounded-full" />
                            <span>Framework Ready</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
