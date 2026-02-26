'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useProductStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Quote } from 'lucide-react';

interface ProblemStatementToolProps {
    productId: string;
    stageId: number;
    artifactId: string;
}

export function ProblemStatementTool({ productId, stageId, artifactId }: ProblemStatementToolProps) {
    const { productProgress, updateArtifact } = useProductStore();
    const progress = productProgress[productId]?.[stageId];
    const savedContent = progress?.artifacts[artifactId] || '';

    // Parse saved JSON or use default
    let initialData = { target: '', context: '', problem: '', impact: '' };
    try {
        if (savedContent && savedContent.startsWith('{')) {
            initialData = JSON.parse(savedContent);
        } else if (savedContent) {
            // Legacy/Text support
            initialData.problem = savedContent;
        }
    } catch (e) {
        console.error("Failed to parse statement data", e);
    }

    const [data, setData] = useState(initialData);

    const updateField = (field: string, value: string) => {
        const newData = { ...data, [field]: value };
        setData(newData);
        updateArtifact(productId, stageId, artifactId, JSON.stringify(newData));
    };

    const finalStatement =
        data.target && data.context && data.problem && data.impact
            ? `${data.target} struggle to ${data.context} because of ${data.problem}, which results in ${data.impact}.`
            : "Complete the fields below to generate your one-sentence problem statement.";

    return (
        <Card className="border-2 border-slate-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Quote className="h-5 w-5 text-primary" />
                    One-Sentence Problem Statement
                </CardTitle>
                <CardDescription>A precise definition is 50% of the solution.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="p-4 bg-muted/50 rounded-xl border-2 border-dashed border-muted text-center italic text-lg text-slate-700">
                    &ldquo;{finalStatement}&rdquo;
                </div>

                <div className="grid gap-4">
                    <div className="grid gap-2">
                        <Label className="font-bold">The Target (Who?)</Label>
                        <Input
                            placeholder="e.g. Sales Managers at SaaS companies"
                            value={data.target}
                            onChange={(e) => updateField('target', e.target.value)}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label className="font-bold">The Context (When?)</Label>
                        <Input
                            placeholder="e.g. when trying to predict quarterly revenue"
                            value={data.context}
                            onChange={(e) => updateField('context', e.target.value)}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label className="font-bold">The Root Problem (What?)</Label>
                        <Textarea
                            placeholder="e.g. incomplete data in the CRM"
                            value={data.problem}
                            onChange={(e) => updateField('problem', e.target.value)}
                            rows={2}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label className="font-bold">The Negative Impact (So what?)</Label>
                        <Input
                            placeholder="e.g. they miss their targets by 20%"
                            value={data.impact}
                            onChange={(e) => updateField('impact', e.target.value)}
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
