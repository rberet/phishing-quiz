'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Clock, CheckCircle2, Target, Share2, RotateCcw, Home, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { QuizQuestion } from '@/lib/supabase';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface QuizResultsProps {
    score: number;
    totalQuestions: number;
    timeTaken: number;
    questions: QuizQuestion[];
    userAnswers: number[];
}

export function QuizResults({
    score,
    totalQuestions,
    timeTaken,
    questions,
    userAnswers
}: QuizResultsProps) {
    const percentage = (score / totalQuestions) * 100;
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;

    const getRank = () => {
        if (percentage >= 90) return { label: 'Cyber Guardian', color: 'text-emerald-500', desc: 'Imate izuzetnu sposobnost prepoznavanja prijetnji!' };
        if (percentage >= 70) return { label: 'Sigurnosni Analitičar', color: 'text-blue-500', desc: 'Dobro se snalazite, uz malu pažnju bit ćete nepobjedivi.' };
        if (percentage >= 50) return { label: 'Oprezni Korisnik', color: 'text-amber-500', desc: 'Na dobrom ste putu, ali napadači još uvijek mogu naći prostor.' };
        return { label: 'Početnik u sigurnosti', color: 'text-rose-500', desc: 'Svakako nastavite s edukacijom, sigurnost je proces!' };
    };

    const rank = getRank();

    return (
        <div className="max-w-4xl mx-auto space-y-12 animate-in slide-in-from-bottom duration-700">
            {/* Hero Results Section */}
            <div className="text-center space-y-4">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="inline-flex items-center justify-center p-6 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 shadow-2xl shadow-blue-500/40 mb-6"
                >
                    <Shield className="h-16 w-16 text-white" />
                </motion.div>
                <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-gradient uppercase">Rezultati misije</h1>
                <p className="text-xl text-muted-foreground">Uspješno ste završili provjeru digitalne otpornosti.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Score Card */}
                <Card className="lg:col-span-2 border-0 glass overflow-hidden rounded-[3rem]">
                    <CardHeader className="p-10 pb-0 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-semibold">Vaš učinak</CardTitle>
                            <CardDescription className="text-lg">Detaljan pregled rezultata</CardDescription>
                        </div>
                        <div className="p-4 rounded-3xl bg-blue-500/10">
                            <Target className="h-8 w-8 text-blue-600" />
                        </div>
                    </CardHeader>
                    <CardContent className="p-10 space-y-12">
                        {/* Circular Progress (simplified) */}
                        <div className="flex flex-col items-center justify-center space-y-4 py-8">
                            <div className="relative flex items-center justify-center h-48 w-48">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="96"
                                        cy="96"
                                        r="88"
                                        stroke="currentColor"
                                        strokeWidth="12"
                                        fill="transparent"
                                        className="text-secondary/30"
                                    />
                                    <circle
                                        cx="96"
                                        cy="96"
                                        r="88"
                                        stroke="currentColor"
                                        strokeWidth="12"
                                        fill="transparent"
                                        strokeDasharray={553}
                                        strokeDashoffset={553 - (553 * percentage) / 100}
                                        className={cn(
                                            "transition-all duration-1000 ease-out",
                                            percentage >= 80 ? 'text-emerald-500' :
                                                percentage >= 50 ? 'text-blue-500' : 'text-rose-500'
                                        )}
                                    />
                                </svg>
                                <div className="absolute flex flex-col items-center">
                                    <span className="text-5xl font-semibold">{percentage.toFixed(0)}%</span>
                                    <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Točnost</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <h3 className={cn("text-3xl font-semibold uppercase tracking-tight mb-2", rank.color)}>{rank.label}</h3>
                                <p className="text-muted-foreground font-medium max-w-sm">{rank.desc}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-border">
                                <div className="flex items-center gap-3 mb-2">
                                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                    <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Točni odgovori</span>
                                </div>
                                <p className="text-3xl font-semibold">{score} <span className="text-lg text-muted-foreground">/ {totalQuestions}</span></p>
                            </div>
                            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-border">
                                <div className="flex items-center gap-3 mb-2">
                                    <Clock className="h-5 w-5 text-indigo-500" />
                                    <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Vrijeme</span>
                                </div>
                                <p className="text-3xl font-semibold">{minutes}m <span className="text-lg text-muted-foreground">{seconds}s</span></p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="p-10 bg-slate-50 dark:bg-slate-900/50 gap-4">
                        <Button size="lg" className="w-full h-14 rounded-2xl text-lg gap-2 shadow-xl shadow-blue-500/20" onClick={() => window.location.reload()}>
                            <RotateCcw className="h-5 w-5" />
                            Pokušaj ponovno
                        </Button>
                        <Button size="lg" variant="outline" className="w-full h-14 rounded-2xl text-lg gap-2 glass">
                            <Share2 className="h-5 w-5" />
                            Podijeli rezultat
                        </Button>
                    </CardFooter>
                </Card>

                {/* Sidebar Info/Next Steps */}
                <div className="space-y-8">
                    <Card className="border-0 bg-primary text-primary-foreground overflow-hidden rounded-[3rem] shadow-2xl">
                        <CardHeader className="p-8">
                            <div className="p-3 bg-white/10 rounded-2xl w-fit mb-4">
                                <Sparkles className="h-6 w-6 text-yellow-400" />
                            </div>
                            <CardTitle className="text-2xl font-semibold">Što dalje?</CardTitle>
                            <CardDescription className="text-primary-foreground/70">Poboljšajte svoje znanje</CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 pt-0 space-y-6">
                            <p className="text-lg leading-relaxed opacity-90">
                                Sigurnost je vještina koja se stalno brusi. Preporučujemo da prođete kroz naše teoretske lekcije za dublje razumijevanje napada.
                            </p>
                            <Link href="/learn" className="block">
                                <Button className="w-full h-14 bg-white text-primary hover:bg-slate-100 rounded-2xl text-lg font-semibold">
                                    Istraži lekcije
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    <Link href="/" className="block">
                        <Button size="lg" variant="ghost" className="w-full h-16 rounded-[2rem] text-lg font-medium glass">
                            <Home className="mr-2 h-6 w-6" />
                            Povratak na početnu
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
