"use client";

import { useState, useEffect } from "react";
import { supabase, QuizAttempt } from "@/lib/supabase";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Trophy,
  Clock,
  Target,
  Award,
  Medal,
  User,
  Sparkles,
} from "lucide-react";
import { format } from "date-fns";
import { hr } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const colorMap: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  purple: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
};

export default function LeaderboardPage() {
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalAttempts: 0,
    averageScore: 0,
    highestScore: 0,
    averageTime: 0,
  });

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    const { data, error } = await supabase
      .from("quiz_attempts")
      .select("*")
      .order("percentage", { ascending: false })
      .limit(50);

    if (error) {
      console.error("Greška pri učitavanju ljestvice:", error);
    } else if (data) {
      setAttempts(data);
      calculateStats(data);
    }
    setLoading(false);
  };

  const calculateStats = (data: QuizAttempt[]) => {
    if (data.length === 0) return;
    const totalAttempts = data.length;
    const averageScore =
      data.reduce((acc, curr) => acc + curr.percentage, 0) / totalAttempts;
    const highestScore = Math.max(...data.map((a) => a.percentage));
    const averageTime =
      data.reduce((acc, curr) => acc + curr.time_taken_seconds, 0) /
      totalAttempts;
    setStats({ totalAttempts, averageScore, highestScore, averageTime });
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="space-y-6 text-center animate-pulse">
          <div className="mx-auto h-16 w-16 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
          <p className="text-xl font-bold tracking-tight text-indigo-900 dark:text-indigo-100">
            Učitavanje ranga...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      {/* Empty State */}
      {attempts.length === 0 && (
        <div className="text-center space-y-2 animate-in fade-in duration-700">
          <div className="inline-flex items-center justify-center rounded-3xl bg-amber-500 p-4 shadow-2xl shadow-amber-500/20 rotate-3 mb-2">
            <Trophy className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient uppercase">
            Dvorana slavnih
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto font-medium">
            Najbolji rezultati u prepoznavanju i prevenciji phishing napada.
          </p>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Sparkles,
            label: "Ukupno pokušaja",
            value: stats.totalAttempts,
            color: "blue",
          },
          {
            icon: Target,
            label: "Prosječni rezultat",
            value: `${stats.averageScore.toFixed(0)}%`,
            color: "emerald",
          },
          {
            icon: Award,
            label: "Najbolji rezultat",
            value: `${stats.highestScore.toFixed(0)}%`,
            color: "amber",
          },
          {
            icon: Clock,
            label: "Prosječno vrijeme",
            value: `${Math.floor(stats.averageTime / 60)}m ${Math.floor(stats.averageTime % 60)}s`,
            color: "purple",
          },
        ].map((stat, i) => (
          <Card
            key={i}
            className="border-0 glass overflow-hidden rounded-[2rem] group hover:translate-y-[-4px] transition-all"
          >
            <CardContent className="p-8 pb-4">
              <div
                className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110",
                  colorMap[stat.color] || "bg-blue-500/10 text-blue-600 dark:text-blue-400",
                )}
              >
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                {stat.label}
              </p>
              <h3 className="text-lg font-semibold">{stat.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Leaderboard Table */}
      <Card className="border-0 glass shadow-xl rounded-2xl p-5">
        <div className="overflow-x-auto custom-scrollbar">
          <Table>
            <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
              <TableRow className="border-border hover:bg-transparent">
                <TableCell className="py-4 px-6 text-base font-semibold">
                  Rang
                </TableCell>
                <TableCell className="font-semibold uppercase tracking-widest py-6">
                  Ispitanik
                </TableCell>
                <TableCell className="text-right font-semibold uppercase tracking-widest py-6">
                  Rezultat
                </TableCell>
                <TableCell className="text-right font-semibold uppercase tracking-widest py-6">
                  Vrijeme
                </TableCell>
                <TableCell className="text-right font-semibold uppercase tracking-widest py-6">
                  Datum
                </TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attempts.map((attempt, index) => {
                const isTopThree = index < 3;
                const minutes = Math.floor(attempt.time_taken_seconds / 60);
                const seconds = attempt.time_taken_seconds % 60;

                return (
                  <motion.tr
                    key={attempt.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      "hover:bg-slate-100 dark:hover:bg-slate-900/30 transition-colors",
                      isTopThree && "bg-amber-500/5 dark:bg-amber-500/10",
                    )}
                  >
                    <TableCell className="text-center py-6">
                      {index === 0 ? (
                        <div className="flex justify-center">
                          <div className="p-3 rounded-xl bg-emerald-500/10" />
                        </div>
                      ) : index === 1 ? (
                        <div className="flex justify-center">
                          <Sparkles className="h-8 w-8 text-slate-500 dark:text-slate-400" />
                        </div>
                      ) : index === 2 ? (
                        <div className="flex justify-center">
                          <Medal className="h-8 w-8 text-amber-600 dark:text-amber-400" />
                        </div>
                      ) : (
                        <span className="text-lg font-semibold text-muted-foreground">
                          #{index + 1}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="py-4 px-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shadow-lg",
                            isTopThree ? "bg-amber-500" : "bg-slate-400",
                          )}
                        >
                          {attempt.first_name[0]}
                          {attempt.email[0]?.toUpperCase() || "E"}
                        </div>
                        <div>
                          <p className="font-semibold text-lg">
                            {attempt.first_name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {attempt.email}
                          </p>
                          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                            Čuvar
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right py-6">
                      <div className="inline-flex flex-col items-end">
                        <span
                          className={cn(
                            "text-2xl font-semibold",
                            attempt.percentage >= 80
                              ? "text-emerald-600 dark:text-emerald-400"
                              : attempt.percentage >= 50
                                ? "text-blue-600 dark:text-blue-400"
                                : "text-rose-600 dark:text-rose-400",
                          )}
                        >
                          {attempt.percentage.toFixed(0)}%
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                          {attempt.score}/{attempt.total_questions} točnih
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right py-6">
                      <div className="inline-flex items-center gap-2 text-muted-foreground font-medium">
                        <Clock className="h-4 w-4" />
                        {minutes}m {seconds}s
                      </div>
                    </TableCell>
                    <TableCell className="py-4 px-6 text-sm text-muted-foreground">
                      {format(new Date(attempt.completed_at), "d. MMM yyyy.", {
                        locale: hr,
                      })}
                    </TableCell>
                  </motion.tr>
                );
              })}
              {attempts.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-20 text-center">
                    <div className="space-y-1">
                      <div className="mx-auto w-16 h-16 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <User className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <p className="text-2xl font-bold text-foreground">
                        Još nema rezultata. Budite prvi koji će ostvariti
                        plasman!
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
