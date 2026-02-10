"use client";

import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface CountdownTimerProps {
  duration: number; // in seconds
  onTimeout: () => void;
  isPaused?: boolean;
}

export function CountdownTimer({
  duration,
  onTimeout,
  isPaused = false,
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  // Reset timer when component is remounted (via key prop)
  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (isPaused || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Call onTimeout asynchronously to avoid setState during render
          setTimeout(() => onTimeout(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isPaused, onTimeout]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  // Determine warning colors
  const getTimerColor = () => {
    if (timeLeft <= 10) return "text-google-red";
    if (timeLeft <= 30) return "text-google-yellow";
    return "text-google-blue";
  };

  const getBackgroundColor = () => {
    if (timeLeft <= 10) return "bg-google-red/10 border-google-red/20";
    if (timeLeft <= 30) return "bg-google-yellow/10 border-google-yellow/20";
    return "bg-google-blue/10 border-google-blue/20";
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 ${getBackgroundColor()}`}
    >
      <Clock className={`w-4 h-4 ${getTimerColor()}`} />
      <span className={`font-mono text-lg font-semibold ${getTimerColor()}`}>
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
}
