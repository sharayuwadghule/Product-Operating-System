'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function StagesPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/methodology');
    }, [router]);

    return null;
    return (
        <div className="min-h-screen bg-white text-black">
            <Navbar />
            {/* Hero Section */}
            <section className="relative pt-40 pb-20 px-6 bg-gradient-to-br from-purple-50 to-blue-50">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-block py-2 px-4 border border-purple-200 bg-purple-50 text-purple-600 text-sm font-bold uppercase tracking-widest rounded-lg mb-6">
                        The Journey
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
                        9 Stages to <span className="text-purple-600">Success</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-12">
                        Follow our proven step-by-step framework that transforms ideas into scalable businesses.
                    </p>
                    <Link href="/login">
                        <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg h-14 px-8 text-sm font-bold uppercase tracking-wider">
                            Begin Stage 1 <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Stage Overview */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight mb-4">Your Startup Journey</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Each stage builds upon the previous, creating a solid foundation for sustainable growth.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Connection line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-green-200 to-purple-200 hidden md:block"></div>

                        <div className="space-y-8">
                            {stages.map((stage, index) => (
                                <StageCard key={stage.number} stage={stage} index={index} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Phase Breakdown */}
            <section className="py-20 px-6 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold tracking-tight text-center mb-16">Three Critical Phases</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <PhaseCard
                            phase="Validation"
                            stages="1-3"
                            title="Prove It Before You Build"
                            description="Validate your problem, market, and solution hypothesis before investing in development."
                            color="blue"
                            icon={<Target className="h-8 w-8" />}
                        />
                        <PhaseCard
                            phase="Development"
                            stages="4-6"
                            title="Build With Evidence"
                            description="Create your product using real user feedback and data-driven iteration."
                            color="green"
                            icon={<Cog className="h-8 w-8" />}
                        />
                        <PhaseCard
                            phase="Scale"
                            stages="7-9"
                            title="Grow Systematically"
                            description="Scale your business using proven frameworks for team growth and market expansion."
                            color="purple"
                            icon={<TrendingUp className="h-8 w-8" />}
                        />
                    </div>
                </div>
            </section>

            {/* Current Stage Indicator */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-8 rounded-2xl">
                        <div className="text-center">
                            <h3 className="text-2xl font-bold mb-4">Where Are You In Your Journey?</h3>
                            <p className="text-purple-100 mb-6">
                                Take our quick assessment to determine which stage you're currently in and get personalized guidance.
                            </p>
                            <Button className="bg-white hover:bg-slate-100 text-purple-600 rounded-lg h-12 px-6 text-sm font-bold uppercase tracking-wider">
                                Take Stage Assessment
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 bg-purple-600 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold tracking-tight mb-6">Ready to Start Stage 1?</h2>
                    <p className="text-xl text-purple-100 mb-12 leading-relaxed">
                        Begin your systematic journey to startup success with our proven methodology.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/login">
                            <Button className="bg-white hover:bg-slate-100 text-purple-600 rounded-lg h-14 px-8 text-sm font-bold uppercase tracking-wider">
                                Start Stage 1 Now
                            </Button>
                        </Link>
                        <Button variant="outline" className="border-purple-300 text-white hover:bg-purple-700 rounded-lg h-14 px-8 text-sm font-bold uppercase tracking-wider">
                            Download Stage Guide
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}

function StageCard({ stage, index }: { stage: any, index: number }) {
    const colors = [
        'bg-blue-50 border-blue-200', // Validation phase
        'bg-blue-50 border-blue-200',
        'bg-blue-50 border-blue-200',
        'bg-green-50 border-green-200', // Development phase
        'bg-green-50 border-green-200',
        'bg-green-50 border-green-200',
        'bg-purple-50 border-purple-200', // Scale phase
        'bg-purple-50 border-purple-200',
        'bg-purple-50 border-purple-200'
    ];

    const phaseColors = [
        'text-blue-600', 'text-blue-600', 'text-blue-600',
        'text-green-600', 'text-green-600', 'text-green-600',
        'text-purple-600', 'text-purple-600', 'text-purple-600'
    ];

    return (
        <div className={`relative flex items-start gap-6 p-6 rounded-lg border ${colors[index]} group hover:shadow-md transition-shadow`}>
            {/* Stage number */}
            <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl ${phaseColors[index]} bg-white border-2 border-current shadow-sm`}>
                {stage.number}
            </div>

            {/* Content */}
            <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold tracking-tight">{stage.title}</h3>
                    <div className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${phaseColors[index]} bg-current bg-opacity-10`}>
                        {stage.phase}
                    </div>
                </div>
                <p className="text-slate-600 mb-4">{stage.description}</p>

                <div className="flex items-center gap-6 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{stage.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <CheckCircle className="h-4 w-4" />
                        <span>{stage.deliverables}</span>
                    </div>
                </div>
            </div>

            {/* Arrow */}
            <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-current group-hover:translate-x-1 transition-all" />
        </div>
    );
}

function PhaseCard({ phase, stages, title, description, color, icon }: {
    phase: string,
    stages: string,
    title: string,
    description: string,
    color: string,
    icon: React.ReactNode
}) {
    const colorClasses = {
        blue: 'bg-blue-50 border-blue-200 text-blue-600',
        green: 'bg-green-50 border-green-200 text-green-600',
        purple: 'bg-purple-50 border-purple-200 text-purple-600'
    };

    return (
        <div className={`p-8 rounded-lg border ${colorClasses[color as keyof typeof colorClasses]} text-center`}>
            <div className="flex justify-center mb-4">{icon}</div>
            <div className="text-sm font-bold uppercase tracking-widest mb-2">{phase}</div>
            <div className="text-xs text-slate-500 mb-4">Stages {stages}</div>
            <h3 className="text-xl font-bold tracking-tight mb-4">{title}</h3>
            <p className="text-slate-600">{description}</p>
        </div>
    );
}

const stages = [
    {
        number: 1,
        title: "Problem Reality Stage",
        phase: "Problem Reality",
        description: "Prove painful, frequent problems exist through evidence collection and validation. Define ICP, create problem statements, collect evidence, and score problems.",
        duration: "2-4 weeks",
        deliverables: "ICP profile, 10-20 validated problem statements, evidence collection, problem scorecard ≥18"
    },
    {
        number: 2,
        title: "Solution Framing Stage",
        phase: "Solution Framing",
        description: "Design narrow, testable solution blueprint focused on core job-to-be-done. Define outcome mapping, core JTBD, solution boundaries, and MVP feature list.",
        duration: "1-3 weeks",
        deliverables: "Problem-outcome map, core JTBD defined, solution boundaries, MVP scope ≤5 features, assumption list"
    },
    {
        number: 3,
        title: "Validation Proof Stage",
        phase: "Validation Proof",
        description: "Obtain commitment signals without building product using landing pages, prototypes, or concierge testing. Get real user commitment before coding.",
        duration: "2-4 weeks",
        deliverables: "Validation asset (landing/demo), traffic source, commitment signals, validation scorecard, objection analysis"
    },
    {
        number: 4,
        title: "MVP Construction Stage",
        phase: "MVP Construction",
        description: "Build smallest real product testing highest-risk assumptions with real users. Focus on learning machine, not feature showcase.",
        duration: "1-3 weeks",
        deliverables: "MVP scope lock, user flow map, build checklist, live MVP, usage tracking, 5+ real users tested"
    },
    {
        number: 5,
        title: "User Activation Stage",
        phase: "User Activation",
        description: "Ensure users reach real value quickly without hand-holding. Measure activation event, time-to-value, and friction points.",
        duration: "1-2 weeks",
        deliverables: "Activation event defined, TTV measurement, friction map, activation rate ≥40%, onboarding optimization"
    },
    {
        number: 6,
        title: "Revenue Confirmation Stage",
        phase: "Revenue Confirmation",
        description: "Prove economic validation by getting first paying users. Test pricing hypothesis and payment friction with real transactions.",
        duration: "1-3 weeks",
        deliverables: "Pricing hypothesis, payment system live, revenue event tracked, conversion measured, paying user interviews"
    },
    {
        number: 7,
        title: "Growth & Retention Stage",
        phase: "Growth & Retention",
        description: "Build repeatable user acquisition channel and retention system. Focus on one growth channel and measure weekly metrics.",
        duration: "4-8 weeks",
        deliverables: "Primary growth channel, acquisition funnel metrics, retention metrics, churn diagnosis, weekly growth dashboard"
    },
    {
        number: 8,
        title: "Decision Stage",
        phase: "Decision",
        description: "Make data-driven decision to Scale, Optimize, Pivot, or Kill based on performance summary and decision matrix.",
        duration: "1-2 weeks",
        deliverables: "Performance summary sheet, decision matrix, strategic path chosen, 90-day action plan"
    },
    {
        number: 9,
        title: "Systemization & Product Factory Stage",
        phase: "Systemization",
        description: "Transform from single product to repeatable machine. Document entire cycle, establish operating rhythm, build delegation readiness.",
        duration: "4-12 weeks",
        deliverables: "POS playbook documented, weekly operating rhythm, metrics dashboard, product backlog system, next product pipeline"
    }
];