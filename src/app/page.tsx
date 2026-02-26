'use client';

import { Button } from '@/components/ui/button';
import {
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
    Zap,
    Layers,
    ChevronRight,
    Globe,
    Scale,
    Target,
    LucideIcon
} from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white text-black selection:bg-green-400 selection:text-white font-sans">
            <Navbar />

            <main>
                {/* Hero Section - The "Hard Truths" FI Style */}
                <section className="relative pt-24 pb-40 px-6 overflow-hidden border-b border-slate-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-20 items-center">
                            <div className="space-y-10">
                                <div className="space-y-4">
                                    <div className="inline-block py-1 px-3 border border-green-200 bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-sm">
                                        The Founder's Operating System
                                    </div>
                                    <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9] text-black">
                                        Validated <br />
                                        Ideas <span className="text-green-500 underline decoration-4 underline-offset-8">Scale.</span>
                                    </h1>
                                    <p className="text-xl text-slate-500 font-medium max-w-xl leading-relaxed pt-4">
                                        POS is the world's most disciplined framework for building startups. We replace guesswork with a meticulous 9-stage verification cycle.
                                    </p>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                    <Link href="/login">
                                        <Button className="bg-black hover:bg-green-500 text-white rounded-none h-20 px-12 text-sm font-black uppercase tracking-[0.3em] w-full sm:w-auto transition-colors group">
                                            Try Now <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                            {/* Hero Dashboard Preview */}
                            <div className="relative group perspective-1000 hidden lg:block">
                                <div className="bg-white border-[12px] border-slate-100/50 rounded-2xl shadow-2xl overflow-hidden transform rotate-2 transition-transform duration-500 group-hover:rotate-0">
                                    <div className="bg-slate-50 h-8 flex items-center px-4 gap-1.5 border-b border-slate-100">
                                        <div className="h-2 w-2 rounded-full bg-slate-200" />
                                        <div className="h-2 w-2 rounded-full bg-slate-200" />
                                        <div className="h-2 w-2 rounded-full bg-slate-200" />
                                    </div>
                                    <div className="p-8 space-y-8 bg-white h-[450px]">
                                        <div className="flex justify-between items-end">
                                            <div className="space-y-1.5">
                                                <div className="h-4 w-32 bg-slate-100 rounded-sm" />
                                                <div className="h-2.5 w-48 bg-slate-50 rounded-sm" />
                                            </div>
                                            <div className="h-10 w-10 bg-green-400 rounded-sm" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            {[1, 2, 3, 4].map(i => (
                                                <div key={i} className="h-24 bg-slate-50/50 border border-slate-100 rounded-lg p-4 space-y-3">
                                                    <div className="h-2 w-2/3 bg-slate-200 rounded-full" />
                                                    <div className="h-1.5 w-full bg-slate-100 rounded-full" />
                                                    <div className="h-1.5 w-full bg-slate-100 rounded-full" />
                                                </div>
                                            ))}
                                        </div>
                                        <div className="pt-4 border-t border-slate-50">
                                            <div className="flex justify-between items-center bg-black p-4 rounded-sm text-white">
                                                <span className="text-[10px] font-black uppercase tracking-widest">Active Stage: Validation II</span>
                                                <ChevronRight className="h-4 w-4 text-green-400" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -left-6 bg-green-400 text-white p-6 shadow-xl font-bold text-3xl tracking-tight z-10">
                                    92% Done
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section - Clean FI Style */}
                <section id="impact" className="py-24 border-b border-slate-100 bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                            <CountUpStat value="6,500+" label="Companies Built" sub="Across 200+ Cities" />
                            <CountUpStat value="$1.8B+" label="Total Capital Raised" sub="Validated Investment" />
                            <CountUpStat value="85%" label="Survivor Rate" sub="3 Years Post-Launch" />
                            <CountUpStat value="13x" label="Developer Efficiency" sub="Framework Multiplier" />
                        </div>
                    </div>
                </section>

                {/* Testimonial Section - The "Founder Story" */}
                <section className="py-32 px-6 bg-white overflow-hidden">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-20 items-center">
                            <div className="relative">
                                <div className="absolute -top-10 -left-10 text-[200px] font-black pointer-events-none text-slate-50 italic -z-10 leading-none">"</div>
                                <blockquote className="space-y-8">
                                    <p className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">
                                        "POS turned our chaotic build process into a <span className="text-green-400 underline decoration-4 underline-offset-4">scientific predictable engine.</span> We validated in 2 weeks what used to take 3 months."
                                    </p>
                                    <footer className="flex items-center gap-4">
                                        <div className="h-14 w-14 bg-slate-100 rounded-none border border-slate-200 overflow-hidden">
                                            <div className="h-full w-full bg-slate-200 animate-pulse" />
                                        </div>
                                        <div>
                                            <div className="text-[11px] font-black uppercase tracking-widest text-black">Aaryan K.</div>
                                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Founder, Nexus Labs (S24)</div>
                                        </div>
                                    </footer>
                                </blockquote>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4 pt-12">
                                    <div className="aspect-[4/5] bg-slate-50 border border-slate-100 p-8 flex flex-col justify-end">
                                        <div className="text-2xl font-bold tracking-tight">10X</div>
                                        <div className="text-[10px] font-black uppercase tracking-widest text-green-400">Speed Boost</div>
                                    </div>
                                    <div className="aspect-square bg-black p-8 flex flex-col justify-between text-white">
                                        <Zap className="h-8 w-8 text-green-400" />
                                        <div className="text-[10px] font-black uppercase tracking-widest">Validated at Stage 3</div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="aspect-square bg-green-400 p-8 flex flex-col justify-between text-white">
                                        <ShieldCheck className="h-8 w-8" />
                                        <div className="text-[10px] font-black uppercase tracking-widest">Governance Ready</div>
                                    </div>
                                    <div className="aspect-[4/5] bg-slate-50 border border-slate-100 p-8 flex flex-col justify-end">
                                        <div className="text-2xl font-bold tracking-tight">$2.4M</div>
                                        <div className="text-[10px] font-black uppercase tracking-widest text-green-400">Seed Raised</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Methodology / Steps Section */}
                <section id="stages" className="py-32 px-6 bg-slate-50/50">
                    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
                        <div className="lg:w-1/3 space-y-8">
                            <h2 className="text-4xl font-bold tracking-tight uppercase leading-none">
                                The 9 Stages of <br /><span className="text-green-400 underline decoration-4 underline-offset-4">Discipline.</span>
                            </h2>
                            <p className="text-slate-500 font-medium leading-relaxed">
                                Most startups fail because they build before they validate. POS enforces a strict sequential flow that removes market risk before a single line of production code is written.
                            </p>
                            <Button className="bg-black hover:bg-green-500 text-white rounded-none h-14 px-8 text-[11px] font-black uppercase tracking-widest">
                                Download Framework PDF
                            </Button>
                        </div>

                        <div className="lg:w-2/3 grid gap-px bg-slate-200 border border-slate-200">
                            <MethodologyStep num="01" title="Problem Thesis" desc="Rigorous deconstruction of the 'Pain Point' through 50+ user interviews." />
                            <MethodologyStep num="02" title="Market Gravity" desc="Assessing the intensity of demand and total addressable 'Desperation'." />
                            <MethodologyStep num="03" title="Value Proposition" desc="Meticulous definition of the 'Unfair Advantage' and core differentiation." />
                            <MethodologyStep num="04" title="Feedback Loops" desc="Establishing high-velocity cycles to iterate on solution-market alignment." />
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bg-black text-white py-20 px-6 border-t border-slate-900">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-12 border-b border-slate-800 pb-20">
                        <div className="col-span-2 space-y-6">
                            <div className="flex items-center gap-2">
                                <div className="h-8 w-8 bg-green-400 flex items-center justify-center rounded-sm">
                                    <Layers className="h-5 w-5 text-white" />
                                </div>
                                <span className="font-black text-xl tracking-tighter uppercase text-green-400">POS</span>
                            </div>
                            <p className="max-w-sm text-slate-500 text-sm font-medium leading-relaxed">
                                Building the world's most disciplined founders. Our mission is to standardize startup success through a scientific, repeatable framework.
                            </p>
                        </div>
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-green-400">Foundation</h4>
                            <ul className="space-y-3 text-sm font-bold text-slate-400">
                                <li className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest text-[9px]">About the OS</li>
                                <li className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest text-[9px]">Framework Docs</li>
                                <li className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest text-[9px]">Alumni Success</li>
                            </ul>
                        </div>
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-green-400">Support</h4>
                            <ul className="space-y-3 text-sm font-bold text-slate-400">
                                <li className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest text-[9px]">Methodology Support</li>
                                <li className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest text-[9px]">Network Access</li>
                                <li className="hover:text-white cursor-pointer transition-colors uppercase tracking-widest text-[9px]">Privacy Policy</li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                        <span className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-600">© 2024 POS. All Rights Reserved.</span>
                        <div className="flex gap-6">
                            <div className="h-8 w-8 rounded-full border border-slate-800 flex items-center justify-center text-slate-500 hover:text-white hover:border-green-400 transition-all cursor-pointer">
                                <Globe className="h-4 w-4" />
                            </div>
                            <div className="h-8 w-8 rounded-full border border-slate-800 flex items-center justify-center text-slate-500 hover:text-white hover:border-green-400 transition-all cursor-pointer">
                                <Scale className="h-4 w-4" />
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div >
    );
}

function CountUpStat({ value, label, sub }: { value: string, label: string, sub: string }) {
    return (
        <div className="space-y-1">
            <div className="text-4xl font-bold tracking-tight text-black">{value}</div>
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-black pt-1">{label}</div>
            <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">{sub}</div>
        </div>
    );
}

function MethodologyStep({ num, title, desc }: { num: string, title: string, desc: string }) {
    return (
        <div className="bg-white p-10 group hover:bg-black transition-colors duration-500 cursor-default">
            <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-black text-green-400 tracking-[0.3em]">STAGE {num}</span>
                <ChevronRight className="h-5 w-5 text-slate-200 group-hover:text-green-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-2xl font-bold tracking-tight uppercase mb-4 text-black group-hover:text-white transition-colors">{title}</h3>
            <p className="text-sm font-medium text-slate-500 group-hover:text-slate-400 leading-relaxed transition-colors">{desc}</p>
            <div className="mt-8">
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 group-hover:text-green-400 underline underline-offset-4 cursor-pointer">View Criteria</span>
            </div>
        </div>
    );
}
