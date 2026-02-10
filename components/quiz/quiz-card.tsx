"use client";

import { QuizQuestion } from "@/lib/supabase";
import { ChevronDown } from "lucide-react";

interface QuizCardProps {
  question: QuizQuestion;
  selectedAnswer: "phishing" | "legitimate" | null;
  onAnswerSelect: (answer: "phishing" | "legitimate") => void;
  onNext: () => void;
  showExplanation: boolean;
  isCorrect?: boolean;
}

// Generate a color based on the first letter
const getAvatarColor = (name: string) => {
  const colors = [
    "#1A73E8",
    "#EA4335",
    "#34A853",
    "#FBBC05",
    "#9334E6",
    "#E91E63",
    "#00BCD4",
    "#FF5722",
    "#795548",
    "#607D8B",
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export function QuizCard({
  question,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  showExplanation,
  isCorrect,
}: QuizCardProps) {
  // Parse the example content to extract sender info
  // Format expected: "Od: Name <email@example.com>\n\nContent..."
  const parseEmailContent = (content: string) => {
    const lines = content.split("\n");
    let senderName = "Pošiljalac";
    let senderEmail = "sender@example.com";
    let subject = "";
    let body = content;

    for (const line of lines) {
      if (
        line.toLowerCase().startsWith("od:") ||
        line.toLowerCase().startsWith("from:")
      ) {
        // Handle format: "Od: Name <email@domain.com>" or "Od: email@domain.com"
        const emailMatch = line.match(/(?:od|from):\s*(.+?)\s*<([^>]+@[^>]+)>/i);
        const simpleMatch = line.match(/(?:od|from):\s*([^<\s]+@[^<\s]+)/i);
        
        if (emailMatch) {
          // Format: "Od: Name <email@domain.com>"
          senderName = emailMatch[1]?.trim() || "Pošiljatelj";
          senderEmail = emailMatch[2]?.trim() || "";
        } else if (simpleMatch) {
          // Format: "Od: email@domain.com"
          senderEmail = simpleMatch[1]?.trim() || "";
          senderName = senderEmail.split('@')[0] || "Pošiljatelj";
        }
      } else if (
        line.toLowerCase().startsWith("predmet:") ||
        line.toLowerCase().startsWith("subject:")
      ) {
        subject = line.replace(/^(predmet|subject):\s*/i, "").trim();
      }
    }

    // Remove headers from body
    body = content
      .replace(/^(od|from):.*$/gim, "")
      .replace(/^(predmet|subject):.*$/gim, "")
      .trim();

    return { senderName, senderEmail, subject, body };
  };

  const emailData = parseEmailContent(question.example_content);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Result and Explanation (shown after answer) */}
      {showExplanation && (
        <div className="text-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="inline-flex items-center gap-3 mb-6">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center ${
                isCorrect ? "bg-google-green/10" : "bg-google-red/10"
              }`}
            >
              {isCorrect ? (
                <svg
                  className="w-8 h-8 text-google-green"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                <svg
                  className="w-8 h-8 text-google-red"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span
              className={isCorrect ? "text-google-green" : "text-google-red"}
            >
              {isCorrect ? "Tačno!" : "Netačno!"}
            </span>{" "}
            <span className="text-google-text-primary">
              {question.is_phishing
                ? "Ovo je Phishing."
                : "Ovo je legitimna poruka."}
            </span>
          </h2>
          <p className="text-google-text-secondary text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            {question.explanation}
          </p>
        </div>
      )}

      {/* Question Prompt (shown before answer) */}
      {!showExplanation && (
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-google-text-primary mb-6">
            {question.question_text}
          </h2>
          <p className="text-google-text-secondary mb-8 text-base leading-relaxed">
            Provjerite URL-ove tako što zadržite pokazivač iznad veza. Ne
            brinite, nijedna veza neće raditi.
          </p>

          {/* Answer Buttons */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => onAnswerSelect("phishing")}
              disabled={showExplanation}
              className={`google-btn-primary px-8 py-3.5 text-base transition-all ${
                selectedAnswer === "phishing"
                  ? "ring-4 ring-google-blue/30 scale-105"
                  : "hover:scale-105"
              }`}
            >
              Phishing
            </button>
            <button
              onClick={() => onAnswerSelect("legitimate")}
              disabled={showExplanation}
              className={`google-btn-primary px-8 py-3.5 text-base transition-all ${
                selectedAnswer === "legitimate"
                  ? "ring-4 ring-google-blue/30 scale-105"
                  : "hover:scale-105"
              }`}
            >
              Legitimno
            </button>
          </div>
        </div>
      )}

      {/* Email Simulation Card */}
      <div className="email-card shadow-xl max-w-3xl mx-auto">
        {/* Email Header */}
        <div className="email-header">
          <div
            className="email-avatar"
            style={{ backgroundColor: getAvatarColor(emailData.senderName) }}
          >
            {emailData.senderName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-google-text-primary truncate">
                {emailData.senderName}
              </span>
              <span className="text-google-text-secondary text-sm truncate">
                &lt;{emailData.senderEmail}&gt;
              </span>
            </div>
            <div className="flex items-center gap-1 text-google-text-secondary text-sm">
              <span>meni</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
          <span className="text-google-text-secondary text-sm whitespace-nowrap">
            10:25
          </span>
        </div>

        {/* Email Body */}
        <div className="email-body">
          {emailData.subject && (
            <h3 className="text-xl font-semibold text-google-text-primary mb-4">
              {emailData.subject}
            </h3>
          )}
          <div className="text-google-text-primary whitespace-pre-wrap leading-relaxed text-base">
            {emailData.body.split("\n").map((line, i) => (
              <p key={i} className="mb-3">
                {/* Highlight URLs */}
                {line.split(/(https?:\/\/[^\s]+)/g).map((part, j) =>
                  /^https?:\/\//.test(part) ? (
                    <span
                      key={j}
                      className="text-google-blue hover:underline cursor-pointer font-medium transition-colors"
                      title={part}
                    >
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Next Button (shown after explanation) */}
      {showExplanation && (
        <div className="text-center mt-10">
          <button
            onClick={onNext}
            className="google-btn-secondary px-8 py-3.5 text-base"
          >
            Dalje
          </button>
        </div>
      )}
    </div>
  );
}
