'use client';

import { useState, useEffect } from 'react';
import { supabase, QuizQuestion } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Shield, Clock, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function QuizPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('*')
      .order('order_number');

    if (error) {
      console.error('Error loading questions:', error);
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

  const completeQuiz = async () => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const percentage = (score / questions.length) * 100;

    const answers = questions.map((q, index) => ({
      question_id: q.id,
      user_answer: userAnswers[index],
      correct: userAnswers[index] === q.correct_answer
    }));

    await supabase.from('quiz_attempts').insert({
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
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 mx-auto mb-4 text-blue-600 animate-pulse" />
          <p className="text-slate-600">Loading quiz...</p>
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
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
              <CardDescription>Here are your results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-6xl font-bold text-blue-600 mb-2">
                  {percentage.toFixed(0)}%
                </div>
                <p className="text-slate-600 text-lg">
                  You got {score} out of {questions.length} questions correct
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg text-center">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-slate-600" />
                  <p className="text-sm text-slate-600">Time Taken</p>
                  <p className="text-xl font-semibold">{minutes}m {seconds}s</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg text-center">
                  <CheckCircle2 className="w-6 h-6 mx-auto mb-2 text-green-600" />
                  <p className="text-sm text-slate-600">Accuracy</p>
                  <p className="text-xl font-semibold">{percentage.toFixed(0)}%</p>
                </div>
              </div>

              <Alert className={percentage >= 80 ? 'bg-green-50 border-green-200' : percentage >= 60 ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200'}>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  {percentage >= 80 && "Excellent! You have a strong understanding of phishing threats."}
                  {percentage >= 60 && percentage < 80 && "Good job! Consider reviewing common phishing tactics to improve."}
                  {percentage < 60 && "Keep learning! Phishing awareness is crucial for online safety."}
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Your Answers:</h3>
                {questions.map((q, index) => {
                  const userAnswer = userAnswers[index];
                  const isCorrect = userAnswer === q.correct_answer;
                  return (
                    <div key={q.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                      <span className="text-sm">Question {index + 1}</span>
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
            <CardFooter className="flex gap-3">
              <Button asChild className="flex-1">
                <Link href="/">Return Home</Link>
              </Button>
              <Button variant="outline" onClick={() => window.location.reload()} className="flex-1">
                Retake Quiz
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
    return <div>No questions available</div>;
  }

  const options = currentQuestion.options as unknown as string[];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-slate-600">
              {progress.toFixed(0)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {currentQuestion.difficulty.toUpperCase()}
              </span>
              <span className="text-xs px-2 py-1 rounded-full font-medium bg-blue-100 text-blue-700">
                {currentQuestion.category.toUpperCase()}
              </span>
            </div>
            <CardTitle className="text-xl">{currentQuestion.question_text}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-slate-50 p-4 rounded-lg border-2 border-slate-200">
              <p className="text-sm font-mono whitespace-pre-wrap text-slate-700">
                {currentQuestion.example_content}
              </p>
            </div>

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
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                        showCorrect ? 'bg-green-50 border-green-500' :
                        showIncorrect ? 'bg-red-50 border-red-500' :
                        isSelected ? 'bg-blue-50 border-blue-500' :
                        'bg-white border-slate-200 hover:border-slate-300'
                      } ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} disabled={showExplanation} />
                      <Label
                        htmlFor={`option-${index}`}
                        className="flex-1 cursor-pointer text-base leading-relaxed"
                      >
                        {option}
                      </Label>
                      {showCorrect && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                      {showIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
                    </div>
                  );
                })}
              </div>
            </RadioGroup>

            {showExplanation && (
              <Alert className="bg-blue-50 border-blue-200">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription className="text-sm leading-relaxed">
                  <strong>Explanation:</strong> {currentQuestion.explanation}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" asChild>
              <Link href="/">Exit Quiz</Link>
            </Button>
            {!showExplanation ? (
              <Button onClick={handleSubmitAnswer} disabled={selectedAnswer === null}>
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNextQuestion}>
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'View Results'}
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
