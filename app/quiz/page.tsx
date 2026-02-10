"use client";

import { useState, useEffect } from "react";
import { supabase, QuizQuestion } from "@/lib/supabase";
import { Loader2, Shield } from "lucide-react";
import { QuizCard } from "@/components/quiz/quiz-card";
import { QuizResults } from "@/components/quiz/quiz-results";
import { CountdownTimer } from "@/components/quiz/countdown-timer";

export default function QuizPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<
    "phishing" | "legitimate" | null
  >(null);
  const [userAnswers, setUserAnswers] = useState<
    Array<{ answer: "phishing" | "legitimate"; isCorrect: boolean }>
  >([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [startTime, setStartTime] = useState(0);
  const [timeTaken, setTimeTaken] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [trackingToken, setTrackingToken] = useState<string | null>(null);

  useEffect(() => {
    loadQuestions();
    
    // Check for tracking token from email campaign
    const urlParams = new URLSearchParams(window.location.search);
    const refToken = urlParams.get('ref');
    if (refToken) {
      setTrackingToken(refToken);
      // Record click for email campaign tracking
      recordCampaignClick(refToken);
    }
  }, []);

  const recordCampaignClick = async (token: string) => {
    try {
      // Update campaign_recipients table to record the click
      const { error } = await supabase
        .from("campaign_recipients")
        .update({ clicked_at: new Date().toISOString() })
        .eq("tracking_token", token);
      
      if (!error) {
        console.log("Campaign click recorded for token:", token);
      }
    } catch (error) {
      console.error("Error recording campaign click:", error);
    }
  };

  const loadQuestions = async () => {
    const { data, error } = await supabase
      .from("quiz_questions")
      .select("*")
      .order("order_number");

    if (error) {
      console.error("Greška pri učitavanju pitanja:", error);
    } else if (data) {
      // Shuffle questions randomly
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      setQuestions(shuffled);
    }
    setLoading(false);
  };

  const handleAnswerSelect = (answer: "phishing" | "legitimate") => {
    if (!showExplanation) {
      setSelectedAnswer(answer);
      handleSubmitAnswer(answer);
    }
  };

  const handleSubmitAnswer = (answer: "phishing" | "legitimate") => {
    setShowExplanation(true);
    setIsPaused(true); // Pause timer when answer is submitted
    const currentQuestion = questions[currentQuestionIndex];

    // Use the is_phishing field from the database to determine the correct answer
    // is_phishing: true means the example content IS a phishing attempt (correct answer is "phishing")
    // is_phishing: false means the example content is legitimate (correct answer is "legitimate")
    const correctAnswer = currentQuestion.is_phishing
      ? "phishing"
      : "legitimate";
    const isCorrect = answer === correctAnswer;

    if (isCorrect) {
      setScore(score + 1);
    }

    setUserAnswers([...userAnswers, { answer, isCorrect }]);
  };

  const handleTimeout = () => {
    // Auto-submit when time runs out - mark as incorrect
    if (!showExplanation) {
      const currentQuestion = questions[currentQuestionIndex];
      // Always mark timeout as incorrect regardless of correct answer
      const correctAnswer = currentQuestion.is_phishing ? "phishing" : "legitimate";
      const timeoutAnswer = currentQuestion.is_phishing ? "legitimate" : "phishing"; // Opposite of correct answer
      
      setShowExplanation(true);
      setIsPaused(true);
      
      // This will always be incorrect since we chose the opposite
      setUserAnswers([...userAnswers, { answer: timeoutAnswer, isCorrect: false }]);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimerKey(prev => prev + 1); // Reset timer for next question
      setIsPaused(false);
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
      user_answer: userAnswers[index]?.answer === "phishing" ? 0 : 1,
      correct: userAnswers[index]?.isCorrect || false,
    }));

    await supabase.from("quiz_attempts").insert({
      first_name: firstName.trim(),
      email: email.trim(),
      score,
      total_questions: questions.length,
      percentage,
      answers,
      time_taken_seconds: finalTimeTaken,
    });

    setQuizComplete(true);
  };

  // Loading state
  if (loading) {
    return (
      <div
        className="min-h-[calc(100vh-65px)] flex items-center justify-center"
        style={{
          background:
            "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
        }}
      >
        <div className="text-center space-y-6">
          <Loader2 className="w-14 h-14 text-google-blue animate-spin mx-auto" />
          <p className="text-google-text-secondary text-lg">
            Učitavanje pitanja...
          </p>
        </div>
      </div>
    );
  }

  // Name/Email collection form - Google style
  if (!quizStarted) {
    return (
      <div
        className="min-h-[calc(100vh-65px)] flex items-center justify-center px-4 py-12"
        style={{
          background:
            "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
        }}
      >
        <div className="max-w-md w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="space-y-4">
            <div className="flex items-center justify-center w-16 h-16 bg-google-blue/10 rounded-2xl mx-auto mb-6">
              <Shield className="w-8 h-8 text-google-blue" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-google-text-primary">
              Unesite ime i e-mail.
            </h1>
            <p className="text-google-text-secondary leading-relaxed">
              Unesite ime i e-mail — Ovi podaci neće napustiti vaš uređaj.{" "}
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Ime*"
                className="google-input"
                required
              />
            </div>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail*"
                className="google-input"
                required
              />
            </div>
          </div>

          <button
            onClick={handleStartQuiz}
            disabled={!firstName.trim() || !email.trim()}
            className="google-btn-primary text-base px-10 py-4 disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto"
          >
            Započni
          </button>
        </div>
      </div>
    );
  }

  // Quiz complete - show results
  if (quizComplete) {
    return (
      <div
        className="min-h-[calc(100vh-65px)] py-8"
        style={{
          background:
            "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
        }}
      >
        <QuizResults
          score={score}
          totalQuestions={questions.length}
          timeTaken={timeTaken}
          answers={userAnswers}
        />
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  if (!currentQuestion) {
    return (
      <div
        className="min-h-[calc(100vh-65px)] flex items-center justify-center"
        style={{
          background:
            "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
        }}
      >
        <div className="text-center space-y-4">
          <p className="text-google-red text-lg">Pitanja nisu pronađena.</p>
          <p className="text-google-text-secondary">
            Provjerite vezu s bazom podataka.
          </p>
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
      {/* Progress indicator and timer */}
      <div className="w-full py-4 px-6 flex justify-between items-center bg-transparent">
        {/* Timer */}
        <div className="flex justify-start">
          <CountdownTimer
            key={timerKey}
            duration={60} // 1 minute
            onTimeout={handleTimeout}
            isPaused={isPaused}
          />
        </div>
        
        {/* Progress indicator */}
        <div className="flex items-center gap-3 px-5 py-2.5 bg-white/80 backdrop-blur-sm rounded-full border border-google-border shadow-sm">
          <span className="text-google-text-secondary text-sm">
            Pitanje{" "}
            <span className="text-google-blue font-bold text-base">
              {currentQuestionIndex + 1}
            </span>
            <span className="text-google-text-secondary mx-1">/</span>
            <span className="font-medium">{questions.length}</span>
          </span>
        </div>
      </div>

      <QuizCard
        question={currentQuestion}
        selectedAnswer={selectedAnswer}
        onAnswerSelect={handleAnswerSelect}
        onNext={handleNextQuestion}
        showExplanation={showExplanation}
        isCorrect={userAnswers[currentQuestionIndex]?.isCorrect}
      />
    </div>
  );
}
