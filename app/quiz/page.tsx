'use client';

import { useState, useEffect } from 'react';
import { supabase, QuizQuestion } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Shield, Clock, CheckCircle2, XCircle, AlertTriangle, Home, RotateCcw, ArrowRight, Lightbulb, User } from 'lucide-react';
import Link from 'next/link';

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

export default function QuizPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [startTime, setStartTime] = useState(Date.now());

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('*')
      .order('order_number');

    if (error) {
      console.error('Greška pri učitavanju pitanja:', error);
    } else if (data) {
      setQuestions(data);
    }
    setLoading(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (!showExplanation) {
      setSelectedAnswer(answerIndex);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    setShowExplanation(true);
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correct_answer;

    if (isCorrect) {
      setScore(score + 1);
    }

    const newAnswers = [...userAnswers, selectedAnswer];
    setUserAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      completeQuiz();
    }
  };

  const handleStartQuiz = () => {
    if (firstName.trim() && lastName.trim()) {
      setStartTime(Date.now());
      setQuizStarted(true);
    }
  };

  const completeQuiz = async () => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const percentage = (score / questions.length) * 100;

    const answers = questions.map((q, index) => ({
      question_id: q.id,
      user_answer: userAnswers[index],
      correct: userAnswers[index] === q.correct_answer
    }));

    await supabase.from('quiz_attempts').insert({
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      score,
      total_questions: questions.length,
      percentage,
      answers,
      time_taken_seconds: timeTaken
    });

    setQuizComplete(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 flex items-center justify-center">
        <div className="space-y-4 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-600" />
          <p className="text-sm text-gray-600 dark:text-gray-400">Učitavanje kviza...</p>
        </div>
      </div>
    );
  }

  // Name collection form before quiz starts
  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto space-y-6">
          <Card className="border-0 bg-white/60 shadow-xl backdrop-blur-xl dark:bg-slate-900/60 overflow-hidden">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-4 shadow-lg">
                <User className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-2xl font-normal text-gray-900 dark:text-gray-100">Prije početka</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">Molimo unesite svoje podatke</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-gray-700 dark:text-gray-300">Ime</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Unesite vaše ime"
                  className="border-gray-200 bg-white/70 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/70"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-gray-700 dark:text-gray-300">Prezime</Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Unesite vaše prezime"
                  className="border-gray-200 bg-white/70 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/70"
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col-reverse sm:flex-row gap-3 p-6 pt-0">
              <Link href="/" className="w-full sm:flex-1">
                <Button variant="outline" className="w-full gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
                  <Home className="h-4 w-4" />
                  Odustani
                </Button>
              </Link>
              <Button 
                onClick={handleStartQuiz}
                disabled={!firstName.trim() || !lastName.trim()}
                className="w-full sm:flex-1 gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-blue-500 hover:to-blue-400 disabled:opacity-50"
              >
                Započni kviz
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            Vaši podaci bit će vidljivi samo administratorima
          </p>
        </div>
      </div>
    );
  }

  if (quizComplete) {
    const percentage = (score / questions.length) * 100;
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;

    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Results Card */}
          <Card className="border-0 bg-white/60 shadow-xl backdrop-blur-xl dark:bg-slate-900/60 overflow-hidden">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-4 shadow-lg">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-2xl font-normal text-gray-900 dark:text-gray-100">Kviz završen!</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">Evo vaših rezultata</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              {/* Score Display */}
              <div className="text-center space-y-2">
                <div className="text-6xl font-light text-gray-900 dark:text-gray-100">
                  {percentage.toFixed(0)}%
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Točno ste odgovorili na {score} od {questions.length} pitanja
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-gray-100 bg-white/50 p-4 text-center backdrop-blur-sm dark:border-gray-800 dark:bg-gray-800/50">
                  <div className="mx-auto mb-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-2 w-fit">
                    <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Vrijeme</p>
                  <p className="text-xl font-light text-gray-900 dark:text-gray-100">{minutes}m {seconds}s</p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-white/50 p-4 text-center backdrop-blur-sm dark:border-gray-800 dark:bg-gray-800/50">
                  <div className="mx-auto mb-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-green-500/20 p-2 w-fit">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Točnost</p>
                  <p className="text-xl font-light text-gray-900 dark:text-gray-100">{percentage.toFixed(0)}%</p>
                </div>
              </div>

              {/* Feedback Alert */}
              <div className={`rounded-xl p-4 ${
                percentage >= 80 ? 'bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-200/50 dark:border-emerald-800/50' : 
                percentage >= 60 ? 'bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-200/50 dark:border-amber-800/50' : 
                'bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-200/50 dark:border-red-800/50'
              }`}>
                <div className="flex items-start gap-3">
                  <Lightbulb className={`h-5 w-5 mt-0.5 ${
                    percentage >= 80 ? 'text-emerald-600 dark:text-emerald-400' :
                    percentage >= 60 ? 'text-amber-600 dark:text-amber-400' :
                    'text-red-600 dark:text-red-400'
                  }`} />
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    {percentage >= 80 && "Izvrsno! Imate odlično razumijevanje phishing prijetnji."}
                    {percentage >= 60 && percentage < 80 && "Dobar posao! Razmislite o pregledu uobičajenih phishing taktika za poboljšanje."}
                    {percentage < 60 && "Nastavite učiti! Svijest o phishingu ključna je za online sigurnost."}
                  </p>
                </div>
              </div>

              {/* Answers Summary */}
              <div className="space-y-3">
                <h3 className="font-normal text-gray-900 dark:text-gray-100">Vaši odgovori</h3>
                <div className="space-y-2">
                  {questions.map((q, index) => {
                    const userAnswer = userAnswers[index];
                    const isCorrect = userAnswer === q.correct_answer;
                    return (
                      <div key={q.id} className="flex items-center justify-between rounded-lg border border-gray-100 bg-white/50 p-3 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-800/50">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Pitanje {index + 1}</span>
                        {isCorrect ? (
                          <div className="rounded-full bg-gradient-to-r from-emerald-500 to-green-500 p-1">
                            <CheckCircle2 className="h-4 w-4 text-white" />
                          </div>
                        ) : (
                          <div className="rounded-full bg-gradient-to-r from-red-500 to-rose-500 p-1">
                            <XCircle className="h-4 w-4 text-white" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col-reverse sm:flex-row gap-3 p-6 pt-0">
              <Link href="/" className="w-full sm:flex-1">
                <Button variant="outline" className="w-full gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
                  <Home className="h-4 w-4" />
                  Početna
                </Button>
              </Link>
              <Button onClick={() => window.location.reload()} className="w-full sm:flex-1 gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-blue-500 hover:to-blue-400">
                <RotateCcw className="h-4 w-4" />
                Ponovi kviz
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="mx-auto rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 p-4 w-fit">
            <AlertTriangle className="h-8 w-8 text-amber-600 dark:text-amber-400" />
          </div>
          <p className="font-normal text-gray-900 dark:text-gray-100">Nema dostupnih pitanja</p>
          <Link href="/">
            <Button variant="outline" className="border-gray-200 bg-white/70 font-normal backdrop-blur-sm">Povratak</Button>
          </Link>
        </div>
      </div>
    );
  }

  const options = currentQuestion.options as unknown as string[];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Progress Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Pitanje {currentQuestionIndex + 1} od {questions.length}
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {progress.toFixed(0)}% Završeno
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="border-0 bg-white/60 shadow-xl backdrop-blur-xl dark:bg-slate-900/60 overflow-hidden">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2 mb-3">
              <span className={`border-0 px-2.5 py-1 rounded-full text-xs font-normal shadow-sm ${
                currentQuestion.difficulty === 'easy' ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white' :
                currentQuestion.difficulty === 'medium' ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white' :
                'bg-gradient-to-r from-red-500 to-rose-500 text-white'
              }`}>
                {difficultyLabels[currentQuestion.difficulty] || currentQuestion.difficulty}
              </span>
              <span className="border-0 px-2.5 py-1 rounded-full text-xs font-normal shadow-sm bg-gradient-to-r from-blue-600 to-blue-500 text-white">
                {categoryLabels[currentQuestion.category] || currentQuestion.category}
              </span>
            </div>
            <CardTitle className="text-lg font-normal text-gray-900 dark:text-gray-100 leading-relaxed">{currentQuestion.question_text}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-6 pt-0">
            {/* Example Content */}
            <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3 sm:p-4 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/50 overflow-x-auto">
              <p className="text-xs sm:text-sm font-mono whitespace-pre-wrap text-gray-700 dark:text-gray-300 break-words">
                {currentQuestion.example_content}
              </p>
            </div>

            {/* Answer Options */}
            <RadioGroup value={selectedAnswer?.toString()} onValueChange={(val) => handleAnswerSelect(parseInt(val))}>
              <div className="space-y-3">
                {options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === currentQuestion.correct_answer;
                  const showCorrect = showExplanation && isCorrect;
                  const showIncorrect = showExplanation && isSelected && !isCorrect;

                  return (
                    <div
                      key={index}
                      className={`flex items-start sm:items-center space-x-3 p-3 sm:p-4 rounded-xl border transition-all duration-200 ${
                        showCorrect ? 'bg-gradient-to-r from-emerald-500/10 to-green-500/10 border-emerald-300 dark:border-emerald-700' :
                        showIncorrect ? 'bg-gradient-to-r from-red-500/10 to-rose-500/10 border-red-300 dark:border-red-700' :
                        isSelected ? 'bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-blue-300 dark:border-blue-700' :
                        'bg-white/50 border-gray-200 hover:border-gray-300 hover:bg-white/80 dark:bg-gray-800/50 dark:border-gray-700 dark:hover:border-gray-600'
                      } ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} disabled={showExplanation} />
                      <Label
                        htmlFor={`option-${index}`}
                        className="flex-1 cursor-pointer text-sm font-normal leading-relaxed text-gray-900 dark:text-gray-100"
                      >
                        {option}
                      </Label>
                      {showCorrect && (
                        <div className="rounded-full bg-gradient-to-r from-emerald-500 to-green-500 p-1">
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </div>
                      )}
                      {showIncorrect && (
                        <div className="rounded-full bg-gradient-to-r from-red-500 to-rose-500 p-1">
                          <XCircle className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </RadioGroup>

            {/* Explanation */}
            {showExplanation && (
              <div className="rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-200/50 dark:border-blue-800/50 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-2">
                    <Lightbulb className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-normal text-gray-900 dark:text-gray-100">Objašnjenje</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{currentQuestion.explanation}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col-reverse sm:flex-row justify-between gap-3 p-4 sm:p-6 pt-0">
            <Link href="/" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
                <Home className="h-4 w-4" />
                Izađi
              </Button>
            </Link>
            {!showExplanation ? (
              <Button 
                onClick={handleSubmitAnswer} 
                disabled={selectedAnswer === null}
                className="w-full sm:w-auto gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-blue-500 hover:to-blue-400 disabled:opacity-50"
              >
                Potvrdi odgovor
              </Button>
            ) : (
              <Button 
                onClick={handleNextQuestion}
                className="w-full sm:w-auto gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-blue-500 hover:to-blue-400"
              >
                {currentQuestionIndex < questions.length - 1 ? 'Sljedeće' : 'Rezultati'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
