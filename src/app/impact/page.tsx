'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Users, DollarSign, Award, Globe, Target } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function ImpactPage() {
    return (
        <div className="min-h-screen bg-white text-black">
            <Navbar />
            {/* Hero Section */}
            <section className="relative pt-40 pb-20 px-6 bg-gradient-to-br from-green-50 to-blue-50">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-block py-2 px-4 border border-green-200 bg-green-50 text-green-600 text-sm font-bold uppercase tracking-widest rounded-lg mb-6">
                        Real Results
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
                        Measurable <span className="text-green-600">Impact</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-12">
                        See how POS methodology transforms ideas into successful companies with proven results across hundreds of startups.
                    </p>
                    <Link href="/login">
                        <Button className="bg-green-600 hover:bg-green-700 text-white rounded-lg h-14 px-8 text-sm font-bold uppercase tracking-wider">
                            Join Success Stories <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Key Metrics */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold tracking-tight mb-4">Quantified Success</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Our methodology delivers consistent, measurable results across all key startup metrics.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        <MetricCard
                            value="6,500+"
                            label="Companies Built"
                            sub="Across 200+ Cities"
                            icon={<Users className="h-8 w-8 text-blue-600" />}
                        />
                        <MetricCard
                            value="$1.8B+"
                            label="Total Capital Raised"
                            sub="Validated Investment"
                            icon={<DollarSign className="h-8 w-8 text-green-600" />}
                        />
                        <MetricCard
                            value="85%"
                            label="3-Year Survival Rate"
                            sub="Industry Leading"
                            icon={<TrendingUp className="h-8 w-8 text-purple-600" />}
                        />
                        <MetricCard
                            value="13x"
                            label="Efficiency Multiplier"
                            sub="Time to Launch"
                            icon={<Target className="h-8 w-8 text-orange-600" />}
                        />
                    </div>
                </div>
            </section>

            {/* Success Stories */}
            <section className="py-20 px-6 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold tracking-tight text-center mb-16">Success Stories</h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <SuccessStory
                            company="Nexus Labs"
                            founder="Aaryan K."
                            stage="S24 Graduate"
                            funding="$2.4M Seed"
                            impact="10x faster validation"
                            quote="POS turned our chaotic build process into a predictable engine."
                        />
                        <SuccessStory
                            company="DataFlow"
                            founder="Sarah M."
                            stage="S25 Graduate"
                            funding="$4.1M Series A"
                            impact="92% user retention"
                            quote="Systematic validation saved us from building the wrong product."
                        />
                        <SuccessStory
                            company="EcoTech"
                            founder="Marcus R."
                            stage="S24 Graduate"
                            funding="$1.8M Seed"
                            impact="6-month runway extension"
                            quote="POS methodology gave us the confidence to raise our first round."
                        />
                    </div>
                </div>
            </section>

            {/* Market Impact */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-bold tracking-tight mb-6">Systematic Success Framework</h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                The POS methodology eliminates guesswork by providing clear stages, checklists, and decision gates that prevent common startup failures.
                            </p>

                            <div className="space-y-6">
                                <ImpactPoint
                                    title="Data-Driven Decision Making"
                                    description="Each stage includes specific entry/exit criteria, metrics, and artifacts to ensure objective progress assessment"
                                    icon={<Award className="h-6 w-6 text-green-600" />}
                                />
                                <ImpactPoint
                                    title="Risk Mitigation"
                                    description="Validate assumptions before building, test with real users, and confirm revenue before scaling"
                                    icon={<TrendingUp className="h-6 w-6 text-blue-600" />}
                                />
                                <ImpactPoint
                                    title="Repeatable Process"
                                    description="Once one product succeeds, reuse the entire system for Product #2, #3, and beyond"
                                    icon={<DollarSign className="h-6 w-6 text-purple-600" />}
                                />
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-2xl">
                            <div className="text-center">
                                <div className="text-6xl font-bold text-blue-600 mb-2">200+</div>
                                <div className="text-xl font-semibold text-slate-700 mb-6">Cities Worldwide</div>
                                <Globe className="h-16 w-16 text-blue-500 mx-auto mb-6" />
                                <p className="text-slate-600">
                                    POS methodology is transforming startup ecosystems globally, from Silicon Valley to emerging markets.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 bg-green-600 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold tracking-tight mb-6">Be Part of the Impact</h2>
                    <p className="text-xl text-green-100 mb-12 leading-relaxed">
                        Join the next generation of successful founders using proven methodology.
                    </p>
                    <Link href="/login">
                        <Button className="bg-white hover:bg-slate-100 text-green-600 rounded-lg h-14 px-8 text-sm font-bold uppercase tracking-wider">
                            Start Your Success Story
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}

function MetricCard({ value, label, sub, icon }: { value: string, label: string, sub: string, icon: React.ReactNode }) {
    return (
        <div className="text-center p-6">
            <div className="flex justify-center mb-4">{icon}</div>
            <div className="text-4xl font-bold tracking-tight text-slate-900 mb-2">{value}</div>
            <div className="text-sm font-bold uppercase tracking-widest text-slate-700 mb-1">{label}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">{sub}</div>
        </div>
    );
}

function SuccessStory({ company, founder, stage, funding, impact, quote }: {
    company: string,
    founder: string,
    stage: string,
    funding: string,
    impact: string,
    quote: string
}) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-green-600" />
                </div>
                <div>
                    <div className="font-bold text-slate-900">{company}</div>
                    <div className="text-sm text-slate-500">{founder}</div>
                </div>
            </div>
            <div className="space-y-2 mb-4">
                <div className="text-sm text-slate-600">{stage}</div>
                <div className="text-sm font-semibold text-green-600">{funding}</div>
                <div className="text-sm text-blue-600">{impact}</div>
            </div>
            <blockquote className="text-slate-700 italic">"{quote}"</blockquote>
        </div>
    );
}

function ImpactPoint({ title, description, icon }: { title: string, description: string, icon: React.ReactNode }) {
    return (
        <div className="flex items-start gap-4">
            <div className="mt-1">{icon}</div>
            <div>
                <h3 className="font-semibold text-slate-900 mb-1">{title}</h3>
                <p className="text-slate-600 text-sm">{description}</p>
            </div>
        </div>
    );
}