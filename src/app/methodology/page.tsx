'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, Target, Zap, Layers, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function MethodologyPage() {
    return (
        <div className="min-h-screen bg-white text-black">
            <Navbar />
            {/* Hero Section */}
            <section className="relative pt-40 pb-20 px-6 bg-gradient-to-br from-slate-50 to-green-50">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-block py-2 px-4 border border-green-200 bg-green-50 text-green-600 text-sm font-bold uppercase tracking-widest rounded-lg mb-6">
                        Complete Framework
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
                        9 Stages to <span className="text-green-600">Product Success</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-12">
                        From problem validation to revenue generation, our systematic Product Operating System provides a scientific, repeatable process for building successful companies.
                    </p>
                    <Link href="/login">
                        <Button className="bg-green-600 hover:bg-green-700 text-white rounded-lg h-14 px-8 text-sm font-bold uppercase tracking-wider">
                            Begin Framework <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Framework Overview */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight mb-4">The Complete Framework</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            From problem validation to market domination, our 9-stage methodology covers every aspect of startup success.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FrameworkCard
                            stage="1-3"
                            title="Problem Reality & Validation"
                            description="Rigorous problem discovery, market validation, and value proposition framing before coding begins."
                            icon={<Target className="h-8 w-8 text-green-600" />}
                            color="blue"
                            phases={[
                                "Problem Reality Stage - Prove pain exists",
                                "Solution Framing Stage - Define narrow solution",
                                "Validation Proof Stage - Get commitment signals"
                            ]}
                        />
                        <FrameworkCard
                            stage="4-6"
                            title="MVP Construction & Activation"
                            description="Build testable MVP, ensure user activation, and confirm revenue willingness."
                            icon={<Zap className="h-8 w-8 text-green-600" />}
                            color="green"
                            phases={[
                                "MVP Construction Stage - Build learning machine",
                                "User Activation Stage - Measure time-to-value",
                                "Revenue Confirmation Stage - First paying users"
                            ]}
                        />
                        <FrameworkCard
                            stage="7-9"
                            title="Growth & Systemization"
                            description="Scale acquisition, optimize retention, and build repeatable product factory."
                            icon={<Layers className="h-8 w-8 text-purple-600" />}
                            color="purple"
                            phases={[
                                "Growth & Retention Stage - Predictable acquisition",
                                "Decision Stage - Scale/Pivot/Kill analysis",
                                "Systemization Stage - Product factory engine"
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* Detailed Stages */}
            <section className="py-20 px-6 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold tracking-tight text-center mb-16">Stage Breakdown</h2>

                    <div className="grid gap-6">
                        {[
                            { num: "01", title: "Problem Reality Stage", desc: "Prove painful, frequent problems exist through evidence collection and validation. Define ICP, create problem statements, collect evidence, and score problems.", criteria: "ICP defined, problem statements validated, evidence collected, scorecard ≥18", duration: "2-4 weeks", phase: "Validation" },
                            { num: "02", title: "Solution Framing Stage", desc: "Design narrow, testable solution blueprint focused on core job-to-be-done. Define outcome mapping, core JTBD, solution boundaries, and MVP feature list.", criteria: "Core JTBD defined, MVP scope ≤5 features, solution boundaries set", duration: "1-3 weeks", phase: "Validation" },
                            { num: "03", title: "Validation Proof Stage", desc: "Obtain commitment signals without building product using landing pages, prototypes, or concierge testing. Get real user commitment before coding.", criteria: "Commitment signals collected, validation scorecard passed, objections analyzed", duration: "2-4 weeks", phase: "Validation" },
                            { num: "04", title: "MVP Construction Stage", desc: "Build smallest real product testing highest-risk assumptions with real users. Focus on learning machine, not feature showcase.", criteria: "MVP live, 5+ users tested, usage data collected, assumptions tested", duration: "1-3 weeks", phase: "Development" },
                            { num: "05", title: "User Activation Stage", desc: "Ensure users reach real value quickly without hand-holding. Measure activation event, time-to-value, and friction points.", criteria: "Activation event defined, TTV measurement, friction map, activation rate ≥40%, onboarding optimization", duration: "1-2 weeks", phase: "Development" },
                            { num: "06", title: "Revenue Confirmation Stage", desc: "Prove economic validation by getting first paying users. Test pricing hypothesis and payment friction with real transactions.", criteria: "Pricing hypothesis, payment system live, revenue event tracked, conversion measured, paying user interviews", duration: "1-3 weeks", phase: "Development" },
                            { num: "07", title: "Growth & Retention Stage", desc: "Build repeatable user acquisition channel and retention system. Focus on one growth channel and measure weekly metrics.", criteria: "Primary growth channel, acquisition funnel metrics, retention metrics, churn diagnosis, weekly growth dashboard", duration: "4-8 weeks", phase: "Scale" },
                            { num: "08", title: "Decision Stage", desc: "Make data-driven decision to Scale, Optimize, Pivot, or Kill based on performance summary and decision matrix.", criteria: "Performance summary sheet, decision matrix, strategic path chosen, 90-day action plan", duration: "1-2 weeks", phase: "Scale" },
                            { num: "09", title: "Systemization & Product Factory Stage", desc: "Transform from single product to repeatable machine. Document entire cycle, establish operating rhythm, build delegation readiness.", criteria: "POS playbook documented, weekly operating rhythm, metrics dashboard, product backlog system, next product pipeline", duration: "4-12 weeks", phase: "Scale" }
                        ].map((stage, index) => (
                            <div key={stage.num} className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 group hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs font-bold text-green-600 tracking-widest">STAGE {stage.num}</span>
                                        <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${stage.phase === 'Validation' ? 'bg-green-100 text-green-700' : stage.phase === 'Development' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>
                                            {stage.phase}
                                        </div>
                                        <span className="text-xs text-slate-500">{stage.duration}</span>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
                                </div>
                                <h3 className="text-2xl font-bold tracking-tight mb-2">{stage.title}</h3>
                                <p className="text-slate-600 mb-4">{stage.description}</p>
                                <div className="text-sm">
                                    <span className="font-semibold text-slate-700">Success Criteria: </span>
                                    <span className="text-slate-600">{stage.criteria}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 bg-black text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold tracking-tight mb-6">Ready to Apply the Methodology?</h2>
                    <p className="text-xl text-slate-300 mb-12 leading-relaxed">
                        Join hundreds of founders who have used POS to build successful startups systematically.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/login">
                            <Button className="bg-green-600 hover:bg-green-700 text-white rounded-lg h-14 px-8 text-sm font-bold uppercase tracking-wider">
                                Get Started Now
                            </Button>
                        </Link>
                        <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 rounded-lg h-14 px-8 text-sm font-bold uppercase tracking-wider">
                            Download Framework PDF
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}

function FrameworkCard({ stage, title, description, icon, color, phases }: { stage: string, title: string, description: string, icon: React.ReactNode, color: string, phases?: string[] }) {
    return (
        <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow group">
            <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-bold text-slate-500">Stages {stage}</span>
                {icon}
            </div>
            <h3 className="text-xl font-bold tracking-tight mb-4">{title}</h3>
            <p className="text-slate-600 leading-relaxed mb-4">{description}</p>
            {phases && (
                <div className="space-y-2">
                    {phases.map((phase, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                            <div className="w-1 h-1 bg-slate-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-slate-600">{phase}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}