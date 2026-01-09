"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Clock,
  CheckCircle2,
  Target,
  Share2,
  RotateCcw,
  Home,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  timeTaken: number;
}

export function QuizResults({
  score,
  totalQuestions,
  timeTaken,
}: QuizResultsProps) {
  const percentage = (score / totalQuestions) * 100;
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;

  const getRank = () => {
    if (percentage >= 90)
      return {
        label: "Kibernetički stručnjak",
        color: "text-emerald-600 dark:text-emerald-400",
        desc: "Vaše znanje o sigurnosti je izvanredno.",
      };
    if (percentage >= 70)
      return {
        label: "Sigurnosni analitičar",
        color: "text-blue-600 dark:text-blue-400",
        desc: "Vaše znanje o sigurnosti je dobro, ali postoje prostor za poboljšanje.",
      };
    if (percentage >= 50)
      return {
        label: "Oprezan korisnik",
        color: "text-amber-600 dark:text-amber-400",
        desc: "Vaše znanje o sigurnosti je osnovno, ali postoje prostor za poboljšanje.",
      };
    return {
      label: "Početnik u sigurnosti",
      color: "text-rose-600 dark:text-rose-400",
      desc: "Vaše znanje o sigurnosti je ograničeno, ali možete ga poboljšati.",
    };
  };

  const rank = getRank();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom duration-700">
      {/* Hero Results Section */}
      <div className="text-center space-y-3">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center justify-center p-5 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 shadow-2xl shadow-blue-500/40 mb-4"
        >
          <Shield className="h-14 w-14 text-white" />
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient uppercase">
          Rezultati testiranja
        </h1>
        <p className="text-lg text-muted-foreground">
          Uspješno ste završili procjenu digitalne otpornosti.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Score Card */}
        <Card className="lg:col-span-2 border-0 glass overflow-hidden rounded-[2.5rem]">
          <CardHeader className="p-8 pb-0 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-semibold">
                Vaš rezultat
              </CardTitle>
              <CardDescription className="text-base">
                Detaljan prikaz rezultata
              </CardDescription>
            </div>
            <div className="p-3 rounded-3xl bg-blue-500/10">
              <Target className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            {/* Circular Progress (simplified) */}
            <div className="flex flex-col items-center justify-center space-y-3 py-6">
              <div className="relative flex items-center justify-center h-40 w-40">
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
                      percentage >= 80
                        ? "text-emerald-600 dark:text-emerald-400"
                        : percentage >= 50
                          ? "text-blue-600 dark:text-blue-400"
                          : "text-rose-600 dark:text-rose-400",
                    )}
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-semibold">
                    {percentage.toFixed(0)}%
                  </span>
                  <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                    Točnost
                  </span>
                </div>
              </div>
              <div className="text-center">
                <h3
                  className={cn(
                    "text-2xl font-semibold uppercase tracking-tight mb-1",
                    rank.color,
                  )}
                >
                  {rank.label}
                </h3>
                <p className="text-muted-foreground font-medium max-w-sm">
                  {rank.desc}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                    Tačni odgovori
                  </span>
                </div>
                <p className="text-3xl font-semibold">
                  {score}{" "}
                  <span className="text-lg text-muted-foreground">
                    / {totalQuestions}
                  </span>
                </p>
              </div>
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-border">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                    Vrijeme
                  </span>
                </div>
                <p className="text-3xl font-semibold">
                  {minutes}m{" "}
                  <span className="text-lg text-muted-foreground">
                    {seconds}s
                  </span>
                </p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="p-6 bg-slate-50 dark:bg-slate-900/50 gap-3">
            <Button
              size="lg"
              className="w-full h-10 rounded-2xl text-sm gap-2 shadow-xl shadow-blue-500/20"
              onClick={() => window.location.reload()}
            >
              <RotateCcw className="h-5 w-5" />
              Ponovite test
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full h-10 rounded-2xl text-sm gap-2 glass"
            >
              <Share2 className="h-5 w-5" />
              Podijelite rezultat
            </Button>
          </CardFooter>
        </Card>

        {/* Sidebar Info/Next Steps */}
        <div className="space-y-6">
          <Card className="border-0 bg-primary text-primary-foreground overflow-hidden rounded-[2.5rem] shadow-2xl">
            <CardHeader className="p-6">
              <div className="p-2.5 bg-white/10 rounded-2xl w-fit mb-3">
                <Sparkles className="h-5 w-5 text-yellow-500 dark:text-yellow-400" />
              </div>
              <CardTitle className="text-2xl font-semibold">
                Što dalje?
              </CardTitle>
              <CardDescription className="text-primary-foreground/70">
                Nadogradite svoje znanje
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-4">
              <p className="text-base leading-relaxed opacity-90">
                Sigurnost je vještina koju treba stalno usavršavati.
                Preporučujemo da proučite naše teorijske lekcije za dublje
                razumijevanje prijetnji.
              </p>
              <Link href="/learn" className="block">
                <Button className="w-full h-10 bg-white text-primary hover:bg-slate-100 rounded-2xl text-sm font-semibold">
                  Proučite lekcije
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Link href="/" className="block">
            <Button
              size="lg"
              variant="ghost"
              className="w-full h-16 rounded-[2rem] text-lg font-medium glass"
            >
              <Home className="mr-2 h-6 w-6" />
              Povratak na početnu stranicu
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
