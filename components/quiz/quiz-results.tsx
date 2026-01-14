"use client";

import Link from "next/link";
import { CheckCircle2, XCircle, RotateCcw, Share2 } from "lucide-react";

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  timeTaken: number;
  answers: Array<{ answer: "phishing" | "legitimate"; isCorrect: boolean }>;
}

export function QuizResults({
  score,
  totalQuestions,
  timeTaken,
  answers,
}: QuizResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;

  const getMessage = () => {
    if (percentage >= 90) {
      return {
        title: "Izvrsno!",
        subtitle: "Vi ste pravi stručnjak za prepoznavanje Phishinga.",
        color: "text-google-green",
      };
    } else if (percentage >= 70) {
      return {
        title: "Dobro!",
        subtitle: "Imate solidno znanje, ali još ima prostora za napredovanje.",
        color: "text-google-blue",
      };
    } else if (percentage >= 50) {
      return {
        title: "Prosječno",
        subtitle: "Trebalo bi da naučite više o prepoznavanju Phishing napada.",
        color: "text-google-yellow",
      };
    } else {
      return {
        title: "Potrebno je vježbati",
        subtitle: "Preporučujemo da proučite naše edukativne materijale.",
        color: "text-google-red",
      };
    }
  };

  const message = getMessage();

  return (
    <div className="max-w-2xl mx-auto px-4 text-center">
      {/* Score Display */}
      <div className="mb-8">
        <h1
          className={`text-4xl md:text-5xl font-normal mb-4 ${message.color}`}
        >
          {message.title}
        </h1>
        <p className="text-google-text-secondary text-lg mb-6">
          {message.subtitle}
        </p>

        <div className="inline-flex items-center justify-center gap-2 text-6xl font-light text-google-text-primary">
          <span className={message.color}>{score}</span>
          <span className="text-google-text-secondary text-4xl">/</span>
          <span>{totalQuestions}</span>
        </div>

        <p className="text-google-text-secondary mt-2">
          Tačnih odgovora ({percentage}%)
        </p>
      </div>

      {/* Answer Summary */}
      <div className="bg-white border border-google-border rounded-xl p-6 mb-8">
        <h3 className="text-sm font-medium text-google-text-secondary uppercase tracking-wide mb-4">
          Vaši odgovori
        </h3>
        <div className="flex flex-wrap justify-center gap-2">
          {answers.map((answer, index) => (
            <div
              key={index}
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                answer.isCorrect ? "bg-google-green/10" : "bg-google-red/10"
              }`}
            >
              {answer.isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-google-green" />
              ) : (
                <XCircle className="w-5 h-5 text-google-red" />
              )}
            </div>
          ))}
        </div>
        <p className="text-google-text-secondary text-sm mt-4">
          Vrijeme: {minutes}m {seconds}s
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={() => window.location.reload()}
          className="google-btn-primary flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Pokušaj ponovo
        </button>
        <button
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: "RTVL Sigurnost Rezultat",
                text: `Postigao sam ${score}/${totalQuestions} na RTVL Sigurnost Testu!`,
                url: window.location.origin,
              });
            }
          }}
          className="google-btn-secondary flex items-center gap-2"
        >
          <Share2 className="w-4 h-4" />
          Podijeli rezultat
        </button>
      </div>

      {/* Learn More Link */}
      <div className="mt-8 pt-8 border-t border-google-border">
        <p className="text-google-text-secondary mb-4">
          Želite da naučite više o zaštiti od Phishinga?
        </p>
        <Link
          href="/learn"
          className="text-google-blue hover:underline font-medium"
        >
          Baza znanja
        </Link>
      </div>
    </div>
  );
}
