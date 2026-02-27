'use client';

import { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowRight, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { stages } from '@/lib/stages_data';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const currentStage = stages.find(s => s.id === product.currentStage);
    const progress = (product.currentStage / 9) * 100;

    return (
        <Link href={`/products/${product.id}`}>
            <Card className="group border-slate-200 dark:border-slate-800 hover:border-green-500/50 dark:hover:border-green-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/5 dark:bg-slate-950/50 rounded-3xl overflow-hidden backdrop-blur-sm cursor-pointer h-full flex flex-col">
                <CardContent className="p-6 flex flex-col h-full">
                    {/* Phase Header */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <span className={cn(
                                "h-2 w-2 rounded-full",
                                product.currentStage <= 3 ? "bg-green-500 animate-pulse" :
                                    product.currentStage <= 6 ? "bg-amber-500" : "bg-green-400"
                            )} />
                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">
                                {product.currentStage <= 3 ? "Validation" :
                                    product.currentStage <= 6 ? "Build" : "Scale"}
                            </span>
                        </div>
                        <Badge variant="outline" className="text-[10px] font-bold border-slate-200 dark:border-slate-800">
                            Stage {product.currentStage}
                        </Badge>
                    </div>

                    <div className="mb-4">
                        <h3 className="font-bold text-lg group-hover:text-green-600 transition-colors line-clamp-1">{product.name}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-1 leading-relaxed min-h-[32px]">
                            {product.description || "No description provided."}
                        </p>
                    </div>

                    {/* Progress Dots Component */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-900 mt-auto">
                        <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-900/50 p-3 rounded-2xl">
                                <div className="space-y-0.5">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Active Stage</p>
                                    <p className="font-bold text-xs truncate max-w-[140px]">{currentStage?.name}</p>
                                </div>
                                <div className="h-8 w-8 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                                    <ArrowRight className="h-4 w-4 text-green-600 group-hover:translate-x-0.5 transition-transform" />
                                </div>
                            </div>

                            {/* Dot Stepper */}
                            <div className="flex justify-between px-1">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((s) => (
                                    <div
                                        key={s}
                                        className={cn(
                                            "h-1.5 w-1.5 rounded-full transition-all duration-300",
                                            s === product.currentStage ? "bg-green-500 scale-150 shadow-[0_0_8px_rgba(0,0,0,0.1)] dark:shadow-green-500/50" :
                                                s < product.currentStage ? "bg-green-500/40" : "bg-slate-200 dark:bg-slate-800"
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
