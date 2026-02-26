'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useProductStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Info, AlertCircle, CheckCircle2 } from 'lucide-react';

interface ScorecardToolProps {
    productId: string;
    stageId: number;
    artifactId: string;
}

const CRITERIA = [
    { id: 'pain', label: 'Pain Level', desc: 'Is it a "hair on fire" problem (5) or a minor annoyance (1)?' },
    { id: 'frequency', label: 'Frequency', desc: 'Does it happen daily/weekly (5) or once a year (1)?' },
    { id: 'specificity', label: 'Specificity', desc: 'Can you define EXACTLY when it happens (5) or is it vague (1)?' },
    { id: 'knowledge', label: 'Knowledge', desc: 'Do you deeply understand the workflow (5) or are you guessing (1)?' },
    { id: 'icp', label: 'ICP Clarity', desc: 'Can you name 10 people today who have this (5) or just "small biz" (1)?' },
];

export function ScorecardTool({ productId, stageId, artifactId }: ScorecardToolProps) {
    const { productProgress, updateArtifact } = useProductStore();
    const progress = productProgress[productId]?.[stageId];
    const savedContent = progress?.artifacts[artifactId] || '';

    // Parse saved JSON or use default
    let initialScores = { pain: 0, frequency: 0, specificity: 0, knowledge: 0, icp: 0 };
    try {
        if (savedContent) {
            initialScores = JSON.parse(savedContent);
        }
    } catch (e) {
        console.error("Failed to parse scorecard data", e);
    }

    const [scores, setScores] = useState(initialScores);

    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const isReady = totalScore >= 18;

    const updateScore = (id: string, value: number) => {
        const newScores = { ...scores, [id]: value };
        setScores(newScores);
        updateArtifact(productId, stageId, artifactId, JSON.stringify(newScores));
    };

    return (
        <Card className={cn("border-2 transition-all", isReady ? "border-green-200" : "border-slate-200")}>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle className="text-xl">Problem Scorecard</CardTitle>
                        <CardDescription>Target Score: ≥ 18 points</CardDescription>
                    </div>
                    <div className={cn(
                        "text-3xl font-black px-4 py-2 rounded-xl",
                        isReady ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
                    )}>
                        {totalScore}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-6">
                    {CRITERIA.map((item) => (
                        <div key={item.id} className="space-y-3">
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <Label className="text-base font-bold">{item.label}</Label>
                                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                                </div>
                                <span className="text-lg font-bold text-primary">{scores[item.id as keyof typeof scores] || '-'}</span>
                            </div>
                            <div className="flex justify-between gap-1">
                                {[1, 2, 3, 4, 5].map((val) => (
                                    <button
                                        key={val}
                                        onClick={() => updateScore(item.id, val)}
                                        className={cn(
                                            "flex-1 h-10 rounded-md text-sm font-bold transition-all border",
                                            scores[item.id as keyof typeof scores] === val
                                                ? "bg-primary text-primary-foreground border-primary shadow-md scale-105"
                                                : "bg-white hover:bg-slate-50 border-slate-200"
                                        )}
                                    >
                                        {val}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="pt-4 border-t">
                    {isReady ? (
                        <div className="bg-green-50 border border-green-200 p-4 rounded-lg flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-bold text-green-800">Ready to Proceed</h4>
                                <p className="text-sm text-green-700">The problem intensity is high enough to justify building. Make sure you have the evidence to back these scores.</p>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-bold text-amber-800">Below Threshold</h4>
                                <p className="text-sm text-amber-700">A score below 18 usually means the problem isn't painful or frequent enough. Consider pivoting or narrowing your ICP.</p>
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
