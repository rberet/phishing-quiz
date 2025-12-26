'use client';

import { useState, useEffect } from 'react';
import { supabase, QuizQuestion } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Shield, ArrowRight, User, AlertTriangle, Home, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { QuizCard } from '@/components/quiz/quiz-card';
import { QuizResults } from '@/components/quiz/quiz-results';

export default function QuizPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [startTime, setStartTime] = useState(0);
  const [timeTaken, setTimeTaken] = useState(0);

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
    if (firstName.trim() && email.trim()) {
      setStartTime(Date.now());
      setQuizStarted(true);
    }
  };

  const completeQuiz = async () => {
    const finalTimeTaken = Math.floor((Date.now() - startTime) / 1000);
    setTimeTaken(finalTimeTaken);
    const percentage = (score / questions.length) * 100;

    const answers = questions.map((q, index) => ({
      question_id: q.id,
      user_answer: userAnswers[index],
      correct: userAnswers[index] === q.correct_answer
    }));

    await supabase.from('quiz_attempts').insert({
      first_name: firstName.trim(),
      email: email.trim(),
      score,
      total_questions: questions.length,
      percentage,
      answers,
      time_taken_seconds: finalTimeTaken
    });

    setQuizComplete(true);
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="space-y-6 text-center animate-pulse">
          <div className="mx-auto h-16 w-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          <p className="text-xl font-semibold tracking-tight">Priprema sigurnosnih scenarija...</p>
        </div>
      </div>
    );
  }

  // Name collection form
  if (!quizStarted) {
    return (
      <div className="container max-w-2xl py-12 px-4 animate-in slide-in-from-bottom duration-700">
        <Card className="border-0 shadow-2xl glass overflow-hidden rounded-[3rem]">
          <CardHeader className="text-center p-10 pb-6">
            <div className="mx-auto mb-6 rounded-3xl bg-primary p-6 shadow-xl shadow-primary/20 rotate-3">
              <User className="h-12 w-12 text-primary-foreground" />
            </div>
            <CardTitle className="text-3xl font-semibold uppercase tracking-tight">Identifikacija sudionika</CardTitle>
            <CardDescription className="text-lg">Unesite svoje podatke za početak procjene</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 p-10 pt-0">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-sm font-semibold uppercase tracking-widest text-muted-foreground ml-1">Ime</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Unesite ime"
                  className="h-14 rounded-2xl border-2 border-border focus:border-primary transition-all text-lg px-6"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold uppercase tracking-widest text-muted-foreground ml-1">Email adresa</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Unesite email adresu"
                  className="h-14 rounded-2xl border-2 border-border focus:border-primary transition-all text-lg px-6"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/50 p-6 border border-border mt-8">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-500/10 rounded-xl">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-gray-900 dark:text-gray-100">Napomena o privatnosti</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Vaše ime i email adresa bit će vidljivi na ljestvici rezultata.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col-reverse sm:flex-row gap-4 p-10 bg-slate-50 dark:bg-slate-900/50">
            <Link href="/" className="w-full sm:flex-1">
              <Button variant="ghost" className="w-full h-14 rounded-2xl text-lg font-medium">
                Odustani
              </Button>
            </Link>
            <Button
              onClick={handleStartQuiz}
              disabled={!firstName.trim() || !email.trim()}
              className="w-full sm:flex-1 h-14 rounded-2xl text-lg font-semibold shadow-xl shadow-primary/20 gap-2"
            >
              Započni misiju
              <ArrowRight className="h-5 w-5" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (quizComplete) {
    return (
      <div className="container py-12 px-4">
        <QuizResults
          score={score}
          totalQuestions={questions.length}
          timeTaken={timeTaken}
          questions={questions}
          userAnswers={userAnswers}
        />
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  if (!currentQuestion) {
    return (
      <div className="container max-w-lg py-20 text-center space-y-8 animate-in fade-in duration-500">
        <div className="mx-auto rounded-[2rem] bg-rose-500/10 p-10 w-fit">
          <AlertTriangle className="h-16 w-16 text-rose-500" />
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold uppercase tracking-tight">Pitanja nisu pronađena</h2>
          <p className="text-lg text-muted-foreground">Došlo je do pogreške pri učitavanju baze podataka.</p>
        </div>
        <Link href="/">
          <Button size="lg" className="h-14 px-10 rounded-2xl text-lg font-semibold shadow-xl shadow-primary/20">
            Povratak na bazu
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container max-w-5xl py-12 px-4">
      <QuizCard
        question={currentQuestion}
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={questions.length}
        selectedAnswer={selectedAnswer}
        onAnswerSelect={handleAnswerSelect}
        onSubmit={handleSubmitAnswer}
        onNext={handleNextQuestion}
        showExplanation={showExplanation}
      />
    </div>
  );
}

