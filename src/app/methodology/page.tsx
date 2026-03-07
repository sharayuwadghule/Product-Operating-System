'use client';

import { Button } from '@/components/ui/button';
import {
    ArrowRight,
    CheckCircle2,
    Target,
    Zap,
    Layers,
    ChevronRight,
    TrendingUp,
    ShieldCheck,
    Cpu,
    Activity,
    Factory
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { motion, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function MethodologyPage() {
    const containerVariants: Variants = {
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

    return (
        <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-green-100 selection:text-green-900">
            <Navbar />

            {/* Hero Section - Industrial Grade */}
            <section className="relative pt-40 pb-32 px-8 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.08),transparent)] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        className="text-center space-y-8"
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                    >
                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center gap-2 py-2 px-5 border-2 border-green-100 bg-green-50/50 text-green-600 text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-sm"
                        >
                            <ShieldCheck className="h-3.5 w-3.5" /> Governance Framework v1.0
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-slate-900 uppercase"
                        >
                            The Science of <br />
                            <span className="text-green-500 underline underline-offset-[12px] decoration-8 decoration-green-500/20">Product Market Fit</span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-xl md:text-2xl font-bold text-slate-500 max-w-3xl mx-auto leading-relaxed italic"
                        >
                            "Building is expensive. Validation is cheap. Our 9-stage industrial protocol ensures you only build what the market demands."
                        </motion.p>

                        <motion.div variants={itemVariants} className="pt-8">
                            <Link href="/login">
                                <Button className="bg-slate-900 hover:bg-green-600 text-white rounded-2xl h-16 px-12 text-xs font-black uppercase tracking-[0.2em] shadow-2xl hover:shadow-green-500/40 transition-all duration-500 group">
                                    Initiate Operating System <ArrowRight className="ml-4 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                                </Button>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Industrial Pillar Section */}
            <section className="py-32 px-8 border-t border-slate-100 bg-slate-50/30">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
                        <div className="space-y-4">
                            <div className="h-1 w-24 bg-green-500 rounded-full" />
                            <h2 className="text-4xl font-black uppercase tracking-tighter text-slate-900">System Pillars</h2>
                            <p className="text-lg font-bold text-slate-500">A three-phase approach to industrial-grade product mining.</p>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">Phase Architecture</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        <FrameworkCard
                            stage="01 - 03"
                            title="Reality Alignment"
                            description="Prove agonizing pain exists through empirical evidence and market response scorecards before a single line of code is committed."
                            icon={<Target className="h-7 w-7" />}
                            theme="emerald"
                            steps={[
                                "Problem Reality Matrix",
                                "Target Persona Logic",
                                "Commitment Signal Proof"
                            ]}
                        />
                        <FrameworkCard
                            stage="04 - 06"
                            title="Activation Engine"
                            description="Construct high-velocity learning machines (MVPs) and measure the exact time-to-value for accelerated user activation."
                            icon={<Cpu className="h-7 w-7" />}
                            theme="emerald"
                            steps={[
                                "MVP Construction Rhythm",
                                "Activation Friction Maps",
                                "Economic Validity Checks"
                            ]}
                        />
                        <FrameworkCard
                            stage="07 - 09"
                            title="Growth Factory"
                            description="Transition from single products to a repeatable product factory using automated governance and decision matrices."
                            icon={<Factory className="h-7 w-7" />}
                            theme="emerald"
                            steps={[
                                "Retention Diagnostic",
                                "Scale/Pivot Decision Gate",
                                "Systematized Operating Rhythm"
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* The Ledger - Detailed Stages */}
            <section className="py-32 px-8 bg-white overflow-hidden relative">
                <div className="absolute right-0 top-0 w-1/2 h-full bg-slate-50/50 -skew-x-12 translate-x-1/4 pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-24 space-y-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-green-600 block">The Infrastructure</span>
                        <h2 className="text-5xl font-black uppercase tracking-tighter">Full Methodology Ledger</h2>
                    </div>

                    <div className="grid gap-1 relative">
                        {/* Connecting Line */}
                        <div className="absolute left-12 top-0 bottom-0 w-0.5 bg-slate-100 hidden md:block" />

                        {[
                            { num: "01", title: "Problem Reality Stage", phase: "Validation", desc: "Prove painful, frequent problems exist through evidence collection and validation. Deep ICP definitions and problem scoring.", criteria: "Scorecard ≥18, Evidence Log >10" },
                            { num: "02", title: "Solution Framing Stage", phase: "Validation", desc: "Design narrow, testable solution blueprint focused on the core Job-to-be-Done. Defining the absolute minimum footprint.", criteria: "MVP scope ≤5 features, JTBD Map" },
                            { num: "03", title: "Validation Proof Stage", phase: "Validation", desc: "Obtain high-friction commitment signals without building product. User commitment as the only valid currency.", criteria: "Commitment signals verified" },
                            { num: "04", title: "MVP Construction Stage", phase: "Construction", desc: "Build smallest real product testing highest-risk assumptions with real users. Focus on telemetry and learning speed.", criteria: "MVP Live, Risk Tracker Green" },
                            { num: "05", title: "User Activation Stage", phase: "Construction", desc: "Ensure users reach real value quickly without hand-holding. Measuring Time-to-Value (TTV) with industrial precision.", criteria: "Activation Rate ≥40%, TTV Audit" },
                            { num: "06", title: "Revenue Confirmation Stage", phase: "Construction", desc: "Prove economic validation by getting real paying users. Testing pricing hypothesis against friction points.", criteria: "Real Transactions, Price Elasticity" },
                            { num: "07", title: "Growth & Retention Stage", phase: "Governance", desc: "Build repeatable user acquisition channels and retention systems. Stabilizing the churn-to-growth ratio.", criteria: "Predictable CAC, 30D Retention" },
                            { num: "08", title: "Decision Gate Stage", phase: "Governance", desc: "Make hard data-driven decisions: Scale, Optimize, Pivot, or Kill. Governance override of emotional attachment.", criteria: "Decision Matrix Commitment" },
                            { num: "09", title: "Product Factory Stage", phase: "Governance", desc: "Transform into a repeatable machine. Establish the 9-stage operating rhythm for the next asset pipeline.", criteria: "Full POS Playbook, Rhythm Synced" }
                        ].map((stage, idx) => (
                            <motion.div
                                key={stage.num}
                                whileHover={{ x: 10 }}
                                className="group bg-white hover:bg-slate-50 border-y border-slate-100 transition-all p-8 md:pl-28 relative"
                            >
                                <div className="absolute left-8 top-10 h-10 w-10 rounded-xl bg-white border-2 border-slate-100 text-slate-400 group-hover:border-green-500 group-hover:bg-green-500 group-hover:text-white transition-all flex items-center justify-center font-black text-xs z-10 hidden md:flex">
                                    {stage.num}
                                </div>

                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
                                    <div className="space-y-3 flex-1">
                                        <div className="flex items-center gap-4">
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600">{stage.phase} Protocol</span>
                                            {idx % 3 === 0 && <Badge className="bg-green-50 text-green-600 border-green-100 text-[8px] font-black uppercase">Phase Lock</Badge>}
                                        </div>
                                        <h3 className="text-3xl font-black uppercase tracking-tight text-slate-900 group-hover:text-green-600 transition-colors">{stage.title}</h3>
                                        <p className="text-base font-bold text-slate-500 leading-relaxed max-w-2xl">{stage.desc}</p>
                                    </div>

                                    <div className="flex flex-col md:items-end gap-3 shrink-0">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Min. Success Criteria</span>
                                        <div className="px-6 py-3 bg-slate-50 border border-slate-100 rounded-xl font-mono text-[11px] font-bold text-slate-600">
                                            {stage.criteria}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industrial CTA Section */}
            <section className="py-40 px-8 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(16,185,129,0.15),transparent)] pointer-events-none" />
                <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
                    <div className="inline-flex items-center gap-4 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-[10px] font-black uppercase tracking-widest text-green-400">
                        <TrendingUp className="h-3.5 w-3.5" /> High Performance Output
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
                        Stop guessing. <br />
                        <span className="text-green-400">Start Operating.</span>
                    </h2>
                    <p className="text-xl text-slate-400 font-bold leading-relaxed italic max-w-2xl mx-auto">
                        The Product Operating System is more than a template. It is your competitive advantage in an era of capital efficiency.
                    </p>
                    <div className="pt-8 flex flex-col sm:flex-row gap-6 justify-center">
                        <Link href="/login">
                            <Button className="bg-green-500 hover:bg-green-600 text-white rounded-2xl h-16 px-12 text-xs font-black uppercase tracking-[0.2em] shadow-xl hover:shadow-green-500/30 transition-all scale-110 active:scale-100">
                                Get Started
                            </Button>
                        </Link>
                        <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-2xl h-16 px-12 text-xs font-black uppercase tracking-[0.2em] transition-all">
                            Methodology Whitepaper
                        </Button>
                    </div>
                </div>
            </section>

            <footer className="py-20 px-8 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex items-center gap-3 opacity-40 grayscale">
                        <div className="h-8 w-8 bg-slate-900 flex items-center justify-center rounded-lg">
                            <Layers className="h-4 w-4 text-white" />
                        </div>
                        <span className="font-black text-lg tracking-tighter uppercase text-slate-900">POS</span>
                    </div>
                    <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                        <a href="#" className="hover:text-green-600 transition-colors">Twitter</a>
                        <a href="#" className="hover:text-green-600 transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-green-600 transition-colors">Privacy</a>
                    </div>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">© 2026 Industrial Product Engine</p>
                </div>
            </footer>
        </div>
    );
}

function FrameworkCard({ stage, title, description, icon, steps, theme }: { stage: string, title: string, description: string, icon: React.ReactNode, steps: string[], theme: string }) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="group bg-white p-10 rounded-[2.5rem] border-2 border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500 flex flex-col h-full"
        >
            <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-black tracking-[0.3em] text-slate-400 uppercase">Stage Group {stage}</span>
                <div className="h-14 w-14 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-green-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-green-500/20 transition-all duration-500 group-hover:rotate-6">
                    {icon}
                </div>
            </div>

            <h3 className="text-2xl font-black uppercase tracking-tight mb-4 group-hover:text-green-600 transition-colors">{title}</h3>
            <p className="text-sm font-bold text-slate-500 leading-relaxed mb-8 flex-1 italic">&ldquo;{description}&rdquo;</p>

            <div className="space-y-3 pt-6 border-t border-slate-50 group-hover:border-green-100 transition-colors">
                {steps.map((step, index) => (
                    <div key={index} className="flex items-center gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-slate-200 group-hover:bg-green-500 transition-colors" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-600 transition-colors">{step}</span>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}