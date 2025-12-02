'use client';

import { useState, useEffect } from 'react';
import { supabase, QuizAttempt } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trophy, Medal, Award, Clock, Target, TrendingUp } from 'lucide-react';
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
      console.error('Error loading leaderboard:', error);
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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 mb-4 shadow-lg">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Leaderboard</h1>
          <p className="text-slate-600">Top performers in phishing awareness</p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                Total Attempts
              </CardDescription>
              <CardTitle className="text-3xl">{stats.totalAttempts}</CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Average Score
              </CardDescription>
              <CardTitle className="text-3xl">{stats.averageScore.toFixed(0)}%</CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                Highest Score
              </CardDescription>
              <CardTitle className="text-3xl">{stats.highestScore.toFixed(0)}%</CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Avg. Time
              </CardDescription>
              <CardTitle className="text-3xl">{formatTime(Math.floor(stats.averageTime))}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Top Scores</CardTitle>
            <CardDescription>Recent quiz attempts ranked by performance</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-slate-600">Loading leaderboard...</div>
            ) : attempts.length === 0 ? (
              <div className="text-center py-8 text-slate-600">
                <p className="mb-4">No attempts yet. Be the first to take the quiz!</p>
                <Button asChild>
                  <Link href="/quiz">Start Quiz</Link>
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">Rank</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Correct Answers</TableHead>
                      <TableHead>Percentage</TableHead>
                      <TableHead>Time Taken</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attempts.map((attempt, index) => (
                      <TableRow key={attempt.id} className={index < 3 ? 'bg-slate-50' : ''}>
                        <TableCell className="font-medium">
                          <div className="flex items-center justify-center">
                            {getMedalIcon(index)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                              attempt.percentage >= 80 ? 'bg-green-100 text-green-700' :
                              attempt.percentage >= 60 ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {attempt.percentage.toFixed(0)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-medium">{attempt.score}</span> / {attempt.total_questions}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-full bg-slate-200 rounded-full h-2 max-w-[100px]">
                              <div
                                className={`h-2 rounded-full ${
                                  attempt.percentage >= 80 ? 'bg-green-600' :
                                  attempt.percentage >= 60 ? 'bg-yellow-600' :
                                  'bg-red-600'
                                }`}
                                style={{ width: `${attempt.percentage}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{attempt.percentage.toFixed(0)}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-slate-600">
                            <Clock className="w-4 h-4" />
                            <span>{formatTime(attempt.time_taken_seconds)}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {new Date(attempt.completed_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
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

        <div className="text-center mt-8">
          <Button asChild variant="outline" size="lg">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
