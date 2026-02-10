"use client";

import { useState, useEffect } from "react";
import { supabase, QuizAttempt } from "@/lib/supabase";
import { Trophy, Clock, Target, Award, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { srLatn } from "date-fns/locale";
import Link from "next/link";

export default function LeaderboardPage() {
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalAttempts: 0,
    averageScore: 0,
    highestScore: 0,
    averageTime: 0,
    categorySuccess: {
      email: { correct: 0, total: 0, percentage: 0 },
      social: { correct: 0, total: 0, percentage: 0 },
      message: { correct: 0, total: 0, percentage: 0 },
      url: { correct: 0, total: 0, percentage: 0 },
      phone: { correct: 0, total: 0, percentage: 0 },
    },
    phishingDetectionRate: 0,
    legitimateRecognitionRate: 0,
    difficultySuccess: {
      easy: { correct: 0, total: 0, percentage: 0 },
      medium: { correct: 0, total: 0, percentage: 0 },
      hard: { correct: 0, total: 0, percentage: 0 },
    },
    fastestCompletionTime: 0,
    totalParticipants: 0,
  });

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async (): Promise<void> => {
    const { data, error } = await supabase
      .from("quiz_attempts")
      .select("*")
      .order("percentage", { ascending: false })
      .limit(50);

    if (error) {
      console.error("Greška pri učitavanju rang-liste:", error);
    } else if (data) {
      setAttempts(data);
      calculateStats(data);
    }
    setLoading(false);
  };

  const calculateStats = async (data: QuizAttempt[]) => {
    if (data.length === 0) return;
    
    // Basic stats
    const totalAttempts = data.length;
    const averageScore = data.reduce((acc, curr) => acc + curr.percentage, 0) / totalAttempts;
    const highestScore = Math.max(...data.map((a) => a.percentage));
    const averageTime = data.reduce((acc, curr) => acc + curr.time_taken_seconds, 0) / totalAttempts;
    const fastestCompletionTime = Math.min(...data.map((a) => a.time_taken_seconds));
    
    // Get unique participants count
    const uniqueParticipants = new Set(data.map((a) => a.email)).size;
    
    // Initialize category and difficulty tracking
    const categorySuccess = {
      email: { correct: 0, total: 0, percentage: 0 },
      social: { correct: 0, total: 0, percentage: 0 },
      message: { correct: 0, total: 0, percentage: 0 },
      url: { correct: 0, total: 0, percentage: 0 },
      phone: { correct: 0, total: 0, percentage: 0 },
    };
    
    const difficultySuccess = {
      easy: { correct: 0, total: 0, percentage: 0 },
      medium: { correct: 0, total: 0, percentage: 0 },
      hard: { correct: 0, total: 0, percentage: 0 },
    };
    
    // Track phishing vs legitimate success
    let phishingCorrect = 0;
    let phishingTotal = 0;
    let legitimateCorrect = 0;
    let legitimateTotal = 0;
    
    // Get question details for each attempt's answers
    const { data: questions } = await supabase.from("quiz_questions").select("*");
    if (!questions) return;
    
    // Process all answers to get detailed stats
    for (const attempt of data) {
      for (const answer of attempt.answers) {
        const question = questions.find(q => q.id === answer.question_id);
        if (!question) continue;
        
        // Track by category
        const category = question.category as keyof typeof categorySuccess;
        if (categorySuccess[category]) {
          categorySuccess[category].total++;
          if (answer.correct) {
            categorySuccess[category].correct++;
          }
        }
        
        // Track by difficulty
        const difficulty = question.difficulty as keyof typeof difficultySuccess;
        if (difficultySuccess[difficulty]) {
          difficultySuccess[difficulty].total++;
          if (answer.correct) {
            difficultySuccess[difficulty].correct++;
          }
        }
        
        // Track phishing vs legitimate
        if (question.is_phishing) {
          phishingTotal++;
          if (answer.correct) phishingCorrect++;
        } else {
          legitimateTotal++;
          if (answer.correct) legitimateCorrect++;
        }
      }
    }
    
    // Calculate percentages
    Object.keys(categorySuccess).forEach(key => {
      const category = categorySuccess[key as keyof typeof categorySuccess];
      category.percentage = category.total > 0 ? (category.correct / category.total) * 100 : 0;
    });
    
    Object.keys(difficultySuccess).forEach(key => {
      const difficulty = difficultySuccess[key as keyof typeof difficultySuccess];
      difficulty.percentage = difficulty.total > 0 ? (difficulty.correct / difficulty.total) * 100 : 0;
    });
    
    const phishingDetectionRate = phishingTotal > 0 ? (phishingCorrect / phishingTotal) * 100 : 0;
    const legitimateRecognitionRate = legitimateTotal > 0 ? (legitimateCorrect / legitimateTotal) * 100 : 0;
    
    // Set complete stats
    setStats({
      totalAttempts,
      averageScore,
      highestScore,
      averageTime,
      categorySuccess,
      phishingDetectionRate,
      legitimateRecognitionRate,
      difficultySuccess,
      fastestCompletionTime,
      totalParticipants: uniqueParticipants,
    });
  };

  if (loading) {
    return (
      <div
        className="min-h-[calc(100vh-65px)] flex items-center justify-center"
        style={{
          background:
            "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
        }}
      >
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 text-google-blue animate-spin mx-auto" />
          <p className="text-google-text-secondary">Učitavanje rang-liste...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-[calc(100vh-65px)] py-8"
      style={{
        background: "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
      }}
    >
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-google-yellow mb-4">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-normal text-google-text-primary mb-2">
            Rang-lista rezultata
          </h1>
          <p className="text-google-text-secondary">
            Najbolji rezultati u prepoznavanju Phishing napada
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              icon: Trophy,
              label: "Ukupno pokušaja",
              value: stats.totalAttempts.toString(),
              color: "#4285F4",
            },
            {
              icon: Target,
              label: "Prosječni rezultat",
              value: `${stats.averageScore.toFixed(0)}%`,
              color: "#34A853",
            },
            {
              icon: Award,
              label: "Najbolji rezultat",
              value: `${stats.highestScore.toFixed(0)}%`,
              color: "#FBBC05",
            },
            {
              icon: Clock,
              label: "Prosječno vrijeme",
              value: `${Math.floor(stats.averageTime / 60)}m ${Math.floor(stats.averageTime % 60)}s`,
              color: "#EA4335",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white border border-google-border rounded-xl p-4 text-center"
            >
              <div
                className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}20` }}
              >
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <p className="text-xs text-google-text-secondary uppercase tracking-wide mb-1">
                {stat.label}
              </p>
              <p className="text-xl font-medium text-google-text-primary">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
        
        {/* Enhanced Analytics Section */}
        <div className="mb-8">
          <h2 className="text-xl font-medium text-google-text-primary mb-4">
            Detaljne analitike testiranja
          </h2>
          
          {/* Phishing Detection Stats */}
          <div className="bg-white border border-google-border rounded-xl p-6 mb-6">
            <h3 className="text-lg font-medium text-google-text-primary mb-4">
              Stope detekcije phishinga
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-google-text-secondary mb-2">
                  Detekcija phishing pokušaja
                </h4>
                <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-google-blue" 
                    style={{ width: `${stats.phishingDetectionRate.toFixed(0)}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-google-text-secondary">0%</span>
                  <span className="text-sm font-medium text-google-text-primary">
                    {stats.phishingDetectionRate.toFixed(1)}%
                  </span>
                  <span className="text-xs text-google-text-secondary">100%</span>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-google-text-secondary mb-2">
                  Prepoznavanje legitimnih poruka
                </h4>
                <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-google-green" 
                    style={{ width: `${stats.legitimateRecognitionRate.toFixed(0)}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-google-text-secondary">0%</span>
                  <span className="text-sm font-medium text-google-text-primary">
                    {stats.legitimateRecognitionRate.toFixed(1)}%
                  </span>
                  <span className="text-xs text-google-text-secondary">100%</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Category Success Rates */}
          <div className="bg-white border border-google-border rounded-xl p-6 mb-6">
            <h3 className="text-lg font-medium text-google-text-primary mb-4">
              Uspješnost po kategorijama
            </h3>
            <div className="space-y-4">
              {Object.entries(stats.categorySuccess).map(([category, data]) => (
                data.total > 0 && (
                  <div key={category} className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-google-text-primary capitalize">
                        {category === 'email' ? 'Email poruke' : 
                         category === 'social' ? 'Društvene mreže' :
                         category === 'message' ? 'SMS poruke' :
                         category === 'url' ? 'Web adrese' :
                         category === 'phone' ? 'Telefonski pozivi' : category}
                      </span>
                      <span className="text-sm text-google-text-secondary">
                        {data.correct}/{data.total} ({data.percentage.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          data.percentage >= 70 ? 'bg-google-green' : 
                          data.percentage >= 50 ? 'bg-google-yellow' : 'bg-google-red'
                        }`}
                        style={{ width: `${data.percentage.toFixed(0)}%` }}
                      />
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
          
          {/* Difficulty Success Rates */}
          <div className="bg-white border border-google-border rounded-xl p-6">
            <h3 className="text-lg font-medium text-google-text-primary mb-4">
              Uspješnost po težini
            </h3>
            <div className="space-y-4">
              {Object.entries(stats.difficultySuccess).map(([difficulty, data]) => (
                data.total > 0 && (
                  <div key={difficulty} className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-google-text-primary capitalize">
                        {difficulty === 'easy' ? 'Lagano' : 
                         difficulty === 'medium' ? 'Srednje' :
                         difficulty === 'hard' ? 'Teško' : difficulty}
                      </span>
                      <span className="text-sm text-google-text-secondary">
                        {data.correct}/{data.total} ({data.percentage.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          data.percentage >= 70 ? 'bg-google-green' : 
                          data.percentage >= 50 ? 'bg-google-yellow' : 'bg-google-red'
                        }`}
                        style={{ width: `${data.percentage.toFixed(0)}%` }}
                      />
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-white border border-google-border rounded-xl overflow-hidden">
          {attempts.length === 0 ? (
            <div className="p-12 text-center">
              <Trophy className="w-12 h-12 text-google-border mx-auto mb-4" />
              <p className="text-google-text-primary text-lg font-medium mb-2">
                Još nema rezultata
              </p>
              <p className="text-google-text-secondary mb-4">
                Budite prvi koji će ostvariti plasman!
              </p>
              <Link href="/quiz">
                <button className="google-btn-primary">Pokreni test</button>
              </Link>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-google-border">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-google-text-secondary uppercase tracking-wide">
                    Rang
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-google-text-secondary uppercase tracking-wide">
                    Ime
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-google-text-secondary uppercase tracking-wide">
                    Rezultat
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-google-text-secondary uppercase tracking-wide hidden md:table-cell">
                    Vrijeme
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-google-text-secondary uppercase tracking-wide hidden md:table-cell">
                    Datum
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-google-border">
                {attempts.map((attempt, index) => {
                  const minutes = Math.floor(attempt.time_taken_seconds / 60);
                  const seconds = attempt.time_taken_seconds % 60;
                  const isTopThree = index < 3;

                  return (
                    <tr
                      key={attempt.id}
                      className={`hover:bg-gray-50 transition-colors ${isTopThree ? "bg-google-yellow/5" : ""}`}
                    >
                      <td className="px-6 py-4">
                        {index === 0 ? (
                          <span className="text-2xl">🥇</span>
                        ) : index === 1 ? (
                          <span className="text-2xl">🥈</span>
                        ) : index === 2 ? (
                          <span className="text-2xl">🥉</span>
                        ) : (
                          <span className="text-google-text-secondary font-medium">
                            #{index + 1}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-medium"
                            style={{
                              backgroundColor: isTopThree
                                ? "#FBBC05"
                                : ["#4285F4", "#34A853", "#EA4335", "#9334E6"][
                                    index % 4
                                  ],
                            }}
                          >
                            {attempt.first_name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-medium text-google-text-primary">
                              {attempt.first_name}
                            </p>
                            <p className="text-sm text-google-text-secondary truncate max-w-[150px]">
                              {attempt.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`text-lg font-medium ${
                            attempt.percentage >= 80
                              ? "text-google-green"
                              : attempt.percentage >= 50
                                ? "text-google-blue"
                                : "text-google-red"
                          }`}
                        >
                          {attempt.percentage.toFixed(0)}%
                        </span>
                        <span className="text-sm text-google-text-secondary ml-1">
                          ({attempt.score}/{attempt.total_questions})
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-google-text-secondary hidden md:table-cell">
                        {minutes}m {seconds}s
                      </td>
                      <td className="px-6 py-4 text-right text-google-text-secondary text-sm hidden md:table-cell">
                        {format(
                          new Date(attempt.completed_at),
                          "d. MMM yyyy.",
                          { locale: srLatn },
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link
            href="/"
            className="text-google-text-secondary hover:text-google-text-primary text-sm"
          >
            ← Povratak na početnu stranicu
          </Link>
        </div>
      </div>
    </div>
  );
}
