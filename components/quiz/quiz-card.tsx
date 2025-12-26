'use client';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, XCircle, Lightbulb, ArrowRight, Home } from 'lucide-react';
import { QuizQuestion } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface QuizCardProps {
    question: QuizQuestion;
    currentQuestionIndex: number;
    totalQuestions: number;
    selectedAnswer: number | null;
    onAnswerSelect: (index: number) => void;
    onSubmit: () => void;
    onNext: () => void;
    showExplanation: boolean;
}

const difficultyLabels: Record<string, string> = {
    easy: 'Lagano',
    medium: 'Srednje',
    hard: 'Teško'
};

const categoryLabels: Record<string, string> = {
    email: 'E-mail',
    url: 'URL',
    message: 'Poruka',
    social: 'Društvene mreže',
    phone: 'Telefon'
};

export function QuizCard({
    question,
    currentQuestionIndex,
    totalQuestions,
    selectedAnswer,
    onAnswerSelect,
    onSubmit,
    onNext,
    showExplanation
}: QuizCardProps) {
    const options = question.options as unknown as string[];
    const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Progress Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Pitanje {currentQuestionIndex + 1} od {totalQuestions}</p>
                        <h3 className="text-2xl font-semibold">Napredak kviza</h3>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-semibold text-primary">{progress.toFixed(0)}%</p>
                        <p className="text-sm text-muted-foreground font-medium">Završeno</p>
                    </div>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary/50">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            <Card className="border-0 glass shadow-2xl overflow-hidden rounded-[2rem]">
                <CardHeader className="p-8 sm:p-10 pb-4">
                    <div className="flex flex-wrap items-center gap-2 mb-6">
                        <span className={cn(
                            "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-tight shadow-sm text-white",
                            question.difficulty === 'easy' ? 'bg-emerald-500' :
                                question.difficulty === 'medium' ? 'bg-amber-500' :
                                    'bg-rose-500'
                        )}>
                            {difficultyLabels[question.difficulty] || question.difficulty}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-tight shadow-sm bg-blue-600 text-white">
                            {categoryLabels[question.category] || question.category}
                        </span>
                    </div>
                    <CardTitle className="text-2xl sm:text-3xl font-semibold leading-tight text-gray-900 dark:text-gray-100 italic">
                        "{question.question_text}"
                    </CardTitle>
                </CardHeader>

                <CardContent className="p-8 sm:p-10 pt-0 space-y-8">
                    {/* Example Content Container */}
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
                        <div className="relative rounded-2xl border border-border bg-white dark:bg-slate-900 p-6 sm:p-8 overflow-x-auto shadow-inner">
                            <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                                <div className="flex gap-1">
                                    <div className="w-3 h-3 rounded-full bg-rose-500/20" />
                                    <div className="w-3 h-3 rounded-full bg-amber-500/20" />
                                    <div className="w-3 h-3 rounded-full bg-emerald-500/20" />
                                </div>
                                <span className="text-xs font-mono uppercase">Scenarij napada</span>
                            </div>
                            <p className="text-sm sm:text-base font-mono whitespace-pre-wrap text-gray-700 dark:text-gray-300 break-words leading-relaxed">
                                {question.example_content}
                            </p>
                        </div>
                    </div>

                    {/* Answer Options */}
                    <RadioGroup
                        value={selectedAnswer?.toString()}
                        onValueChange={(val) => onAnswerSelect(parseInt(val))}
                        className="grid gap-4"
                    >
                        {options.map((option, index) => {
                            const isSelected = selectedAnswer === index;
                            const isCorrect = index === question.correct_answer;
                            const showCorrect = showExplanation && isCorrect;
                            const showIncorrect = showExplanation && isSelected && !isCorrect;

                            return (
                                <div key={index} className="relative group">
                                    <div className={cn(
                                        "absolute -inset-1 rounded-2xl blur opacity-0 transition duration-300",
                                        showCorrect ? "bg-emerald-500 opacity-20" :
                                            showIncorrect ? "bg-rose-500 opacity-20" :
                                                isSelected ? "bg-blue-500 opacity-20" : "group-hover:opacity-10 bg-slate-500"
                                    )} />
                                    <div
                                        className={cn(
                                            "relative flex items-center p-4 sm:p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer bg-white dark:bg-slate-950",
                                            showCorrect ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-500/10' :
                                                showIncorrect ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-500/10' :
                                                    isSelected ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-500/10' :
                                                        'border-border hover:border-slate-300 dark:hover:border-slate-700'
                                        )}
                                        onClick={() => !showExplanation && onAnswerSelect(index)}
                                    >
                                        <RadioGroupItem value={index.toString()} id={`option-${index}`} className="hidden" disabled={showExplanation} />
                                        <div className={cn(
                                            "w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-all",
                                            isSelected || showCorrect || showIncorrect ? "scale-110" : "scale-100",
                                            showCorrect ? "border-emerald-500 bg-emerald-500" :
                                                showIncorrect ? "border-rose-500 bg-rose-500" :
                                                    isSelected ? "border-blue-500 bg-blue-500" : "border-border"
                                        )}>
                                            {showCorrect && <CheckCircle2 className="h-4 w-4 text-white" />}
                                            {showIncorrect && <XCircle className="h-4 w-4 text-white" />}
                                            {isSelected && !showExplanation && <div className="w-2 h-2 rounded-full bg-white" />}
                                        </div>
                                        <Label
                                            htmlFor={`option-${index}`}
                                            className="flex-1 cursor-pointer text-base sm:text-lg font-medium leading-relaxed"
                                        >
                                            {option}
                                        </Label>
                                    </div>
                                </div>
                            );
                        })}
                    </RadioGroup>

                    {/* Explanation */}
                    {showExplanation && (
                        <div className="rounded-[2rem] bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/20 p-8 sm:p-10 animate-in slide-in-from-bottom duration-500">
                            <div className="flex items-start gap-4">
                                <div className="rounded-2xl bg-blue-600 p-3 shadow-lg shadow-blue-500/30">
                                    <Lightbulb className="h-6 w-6 text-white" />
                                </div>
                                <div className="space-y-2">
                                    <p className="text-lg font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Objašnjenje</p>
                                    <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                                        {question.explanation}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </CardContent>

                <CardFooter className="p-8 sm:p-10 bg-slate-50 dark:bg-slate-900/50 flex flex-col sm:flex-row justify-between gap-4">
                    <Link href="/" className="w-full sm:w-auto">
                        <Button variant="ghost" className="w-full sm:w-auto h-12 rounded-xl text-lg hover:bg-white dark:hover:bg-slate-800 transition-colors">
                            <Home className="mr-2 h-5 w-5" />
                            Prekini
                        </Button>
                    </Link>

                    {!showExplanation ? (
                        <Button
                            onClick={onSubmit}
                            disabled={selectedAnswer === null}
                            size="lg"
                            className="w-full sm:w-auto h-14 rounded-2xl text-lg px-10 shadow-xl shadow-blue-500/20"
                        >
                            Potvrdi odgovor
                        </Button>
                    ) : (
                        <Button
                            onClick={onNext}
                            size="lg"
                            className="w-full sm:w-auto h-14 rounded-2xl text-lg px-10 shadow-xl shadow-blue-500/20 group"
                        >
                            {currentQuestionIndex < totalQuestions - 1 ? 'Sljedeće pitanje' : 'Vidi rezultate'}
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
