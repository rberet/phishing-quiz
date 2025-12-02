'use client';

import { useState, useEffect } from 'react';
import { supabase, QuizAttempt } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trophy, Medal, Award, Clock, Target, TrendingUp, Home, Play } from 'lucide-react';
import Link from 'next/link';

export default function LeaderboardPage() {
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalAttempts: 0,
    averageScore: 0,
    highestScore: 0,
    averageTime: 0
  });

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    const { data, error } = await supabase
      .from('quiz_attempts')
      .select('*')
      .order('percentage', { ascending: false })
      .limit(50);

    if (error) {
      console.error('Greška pri učitavanju ljestvice:', error);
    } else if (data) {
      setAttempts(data);
      calculateStats(data);
    }
    setLoading(false);
  };

  const calculateStats = (data: QuizAttempt[]) => {
    if (data.length === 0) return;

    const totalAttempts = data.length;
    const averageScore = data.reduce((acc, curr) => acc + curr.percentage, 0) / totalAttempts;
    const highestScore = Math.max(...data.map(a => a.percentage));
    const averageTime = data.reduce((acc, curr) => acc + curr.time_taken_seconds, 0) / totalAttempts;

    setStats({
      totalAttempts,
      averageScore,
      highestScore,
      averageTime
    });
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const getMedalIcon = (index: number) => {
    if (index === 0) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (index === 1) return <Medal className="w-6 h-6 text-slate-400" />;
    if (index === 2) return <Award className="w-6 h-6 text-amber-600" />;
    return <span className="text-slate-500 font-medium">{index + 1}</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-4 shadow-xl">
            <Trophy className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-gray-900 dark:text-gray-100">Ljestvica rezultata</h1>
          <p className="text-gray-600 dark:text-gray-400">Najbolji rezultati u prepoznavanju phishing napada</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <Card className="group border-0 bg-white/60 shadow-lg backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl dark:bg-slate-900/60">
            <CardContent className="p-3 sm:p-6">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <div className="rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-2 sm:p-3 transition-all duration-300 group-hover:from-blue-500/30 group-hover:to-cyan-500/30">
                  <Target className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="space-y-0.5 text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Pokušaji</p>
                  <p className="text-xl sm:text-2xl font-light text-gray-900 dark:text-gray-100">{stats.totalAttempts}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 bg-white/60 shadow-lg backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl dark:bg-slate-900/60">
            <CardContent className="p-3 sm:p-6">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <div className="rounded-xl bg-gradient-to-br from-emerald-500/20 to-green-500/20 p-2 sm:p-3 transition-all duration-300 group-hover:from-emerald-500/30 group-hover:to-green-500/30">
                  <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-600 dark:text-emerald-400 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="space-y-0.5 text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Prosjek</p>
                  <p className="text-xl sm:text-2xl font-light text-gray-900 dark:text-gray-100">{stats.averageScore.toFixed(0)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 bg-white/60 shadow-lg backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl dark:bg-slate-900/60">
            <CardContent className="p-3 sm:p-6">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <div className="rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 p-2 sm:p-3 transition-all duration-300 group-hover:from-amber-500/30 group-hover:to-orange-500/30">
                  <Trophy className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600 dark:text-amber-400 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="space-y-0.5 text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Najbolji</p>
                  <p className="text-xl sm:text-2xl font-light text-gray-900 dark:text-gray-100">{stats.highestScore.toFixed(0)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 bg-white/60 shadow-lg backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl dark:bg-slate-900/60">
            <CardContent className="p-3 sm:p-6">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <div className="rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 p-2 sm:p-3 transition-all duration-300 group-hover:from-purple-500/30 group-hover:to-violet-500/30">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 dark:text-purple-400 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="space-y-0.5 text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Vrijeme</p>
                  <p className="text-xl sm:text-2xl font-light text-gray-900 dark:text-gray-100">{formatTime(Math.floor(stats.averageTime))}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard Table */}
        <Card className="border-0 bg-white/60 shadow-xl backdrop-blur-xl dark:bg-slate-900/60 overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-3 text-lg font-normal text-gray-900 dark:text-gray-100">
              <div className="rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 p-2">
                <Trophy className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              Najbolji rezultati
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Nedavni pokušaji kviza rangirani po uspješnosti</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {loading ? (
              <div className="flex h-32 items-center justify-center">
                <div className="space-y-3 text-center">
                  <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-600" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">Učitavanje ljestvice...</p>
                </div>
              </div>
            ) : attempts.length === 0 ? (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-4 w-fit">
                  <Play className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <p className="font-normal text-gray-900 dark:text-gray-100">Još nema pokušaja</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Budite prvi koji će riješiti kviz!</p>
                <Link href="/quiz">
                  <Button className="gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-blue-500 hover:to-blue-400">
                    <Play className="h-4 w-4" />
                    Započni kviz
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white/50 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-800/50">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-100 dark:border-gray-800">
                      <TableHead className="w-16 text-gray-600 dark:text-gray-400">Rang</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400">Rezultat</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400">Točni odgovori</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400">Postotak</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400">Vrijeme</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400">Datum</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attempts.map((attempt, index) => (
                      <TableRow key={attempt.id} className={`border-gray-100 dark:border-gray-800 ${index < 3 ? 'bg-gradient-to-r from-amber-500/5 to-orange-500/5' : ''}`}>
                        <TableCell>
                          <div className="flex items-center justify-center">
                            {getMedalIcon(index)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-light ${
                            attempt.percentage >= 80 ? 'bg-gradient-to-br from-emerald-500/20 to-green-500/20 text-emerald-700 dark:text-emerald-300' :
                            attempt.percentage >= 60 ? 'bg-gradient-to-br from-amber-500/20 to-yellow-500/20 text-amber-700 dark:text-amber-300' :
                            'bg-gradient-to-br from-red-500/20 to-rose-500/20 text-red-700 dark:text-red-300'
                          }`}>
                            {attempt.percentage.toFixed(0)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-normal text-gray-900 dark:text-gray-100">{attempt.score}</span>
                          <span className="text-gray-500 dark:text-gray-400"> / {attempt.total_questions}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                              <div
                                className={`h-full rounded-full ${
                                  attempt.percentage >= 80 ? 'bg-gradient-to-r from-emerald-500 to-green-500' :
                                  attempt.percentage >= 60 ? 'bg-gradient-to-r from-amber-500 to-yellow-500' :
                                  'bg-gradient-to-r from-red-500 to-rose-500'
                                }`}
                                style={{ width: `${attempt.percentage}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{attempt.percentage.toFixed(0)}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm">{formatTime(attempt.time_taken_seconds)}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(attempt.completed_at).toLocaleDateString('hr-HR', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Back Button */}
        <div className="text-center">
          <Link href="/">
            <Button variant="outline" size="lg" className="gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
              <Home className="h-4 w-4" />
              Povratak na početnu
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
