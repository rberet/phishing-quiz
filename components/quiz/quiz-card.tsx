"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  Home,
} from "lucide-react";
import { QuizQuestion } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import Link from "next/link";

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
  easy: "Lagano",
  medium: "Srednje",
  hard: "Teško",
};

const categoryLabels: Record<string, string> = {
  email: "E-mail",
  url: "URL",
  message: "Poruka",
  social: "Društvene mreže",
  phone: "Telefon",
};

export function QuizCard({
  question,
  currentQuestionIndex,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onSubmit,
  onNext,
  showExplanation,
}: QuizCardProps) {
  const options = question.options as unknown as string[];
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      {/* Progress Section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
              Pitanje {currentQuestionIndex + 1} od {totalQuestions}
            </p>
            <h4 className="text-lg font-semibold uppercase tracking-tight">
              Napredak testa
            </h4>
          </div>
          <div className="text-right">
            <p className="text-xl font-semibold text-primary">
              {progress.toFixed(0)}%
            </p>
            <p className="text-base leading-relaxed text-foreground">
              Završeno
            </p>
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
        <CardHeader className="p-6 sm:p-8 pb-3">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span
              className={cn(
                "px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-tight shadow-sm text-white",
                question.difficulty === "easy"
                  ? "bg-emerald-500"
                  : question.difficulty === "medium"
                    ? "bg-amber-500"
                    : "bg-rose-500",
              )}
            >
              {difficultyLabels[question.difficulty] || question.difficulty}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-tight shadow-sm bg-blue-600 text-white">
              {categoryLabels[question.category] || question.category}
            </span>
          </div>
          <CardTitle className="text-xl sm:text-2xl font-semibold leading-relaxed">
            "{question.question_text}"
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6 sm:p-8 pt-2 space-y-4">
          {/* Example Content Container */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-border p-6 mb-6">
              <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                <div className="flex gap-1">
                  <div className="w-3 h-3 rounded-full bg-rose-500/20" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/20" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/20" />
                </div>
                <span className="text-xs font-mono uppercase">
                  Primjer napada
                </span>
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
            className="space-y-3"
          >
            {options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correct_answer;
              const showCorrect = showExplanation && isCorrect;
              const showIncorrect = showExplanation && isSelected && !isCorrect;

              return (
                <div key={index} className="relative group">
                  <div
                    className={cn(
                      "absolute -inset-1 rounded-2xl blur opacity-0 transition duration-300",
                      showCorrect
                        ? "bg-emerald-500 opacity-20"
                        : showIncorrect
                          ? "bg-rose-500 opacity-20"
                          : isSelected
                            ? "bg-blue-500 opacity-20"
                            : "group-hover:opacity-10 bg-slate-500",
                    )}
                  />
                  <div
                    role="radio"
                    aria-checked={isSelected}
                    aria-disabled={showExplanation}
                    tabIndex={showExplanation ? -1 : 0}
                    className={cn(
                      "flex items-center space-x-3 p-4 rounded-2xl border-2 transition-all cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50",
                      "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                      showCorrect
                        ? "border-emerald-500 bg-emerald-50/50 dark:bg-emerald-500/10"
                        : showIncorrect
                          ? "border-rose-500 bg-rose-50/50 dark:bg-rose-500/10"
                          : isSelected
                            ? "border-blue-500 bg-blue-50/50 dark:bg-blue-500/10"
                            : "border-border hover:border-slate-300 dark:hover:border-slate-700",
                    )}
                    onClick={() => !showExplanation && onAnswerSelect(index)}
                    onKeyDown={(e) => {
                      if (
                        !showExplanation &&
                        (e.key === "Enter" || e.key === " ")
                      ) {
                        e.preventDefault();
                        onAnswerSelect(index);
                      }
                    }}
                  >
                    <RadioGroupItem
                      value={index.toString()}
                      id={`option-${index}`}
                      className="h-5 w-5"
                    />
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-all",
                        isSelected || showCorrect || showIncorrect
                          ? "scale-110"
                          : "scale-100",
                        showCorrect
                          ? "border-emerald-500 bg-emerald-500"
                          : showIncorrect
                            ? "border-rose-500 bg-rose-500"
                            : isSelected
                              ? "border-blue-500 bg-blue-500"
                              : "border-border",
                      )}
                    >
                      {showCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-white" />
                      )}
                      {showIncorrect && (
                        <XCircle className="h-4 w-4 text-white" />
                      )}
                      {isSelected && !showExplanation && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <Label
                      htmlFor={`option-${index}`}
                      className="flex-1 cursor-pointer text-base font-medium"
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
              <div className="flex items-start gap-3 mb-4">
                <div className="rounded-2xl bg-blue-600 p-3 shadow-lg shadow-blue-500/30">
                  <Lightbulb className="h-6 w-6 text-amber-500 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                </div>
                <div className="space-y-2">
                  <p className="text-base leading-relaxed text-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                    Objašnjenje
                  </p>
                  <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                    {question.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>

        <CardFooter className="p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/50 flex flex-col sm:flex-row justify-between gap-3">
          <Link href="/" className="flex-1">
            <Button
              variant="ghost"
              className="w-full h-10 rounded-2xl text-sm font-medium"
            >
              <Home className="mr-2 h-5 w-5" />
              Prekinite
            </Button>
          </Link>

          {!showExplanation ? (
            <Button
              onClick={onSubmit}
              disabled={selectedAnswer === null}
              className="h-10 px-6 rounded-2xl text-sm font-semibold shadow-xl shadow-primary/20"
            >
              Potvrdite odgovor
            </Button>
          ) : (
            <Button
              onClick={onNext}
              size="lg"
              className="w-full sm:w-auto h-10 rounded-2xl text-sm px-6 shadow-xl shadow-blue-500/20 group"
            >
              {currentQuestionIndex < totalQuestions - 1
                ? "Sljedeće pitanje"
                : "Pogledajte rezultate"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
