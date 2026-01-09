"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface NavbarProps {
  currentQuestion?: number;
  totalQuestions?: number;
}

export function Navbar({ currentQuestion, totalQuestions }: NavbarProps) {
  const pathname = usePathname();
  const isQuizPage = pathname === "/quiz";

  return (
    <header className="w-full py-4 px-6 lg:px-8 flex items-center justify-between bg-white border-b border-google-border shadow-sm sticky top-0 z-50">
      {/* Left: Logo */}
      <Link
        href="/"
        className="flex items-center gap-3 hover:opacity-80 transition-opacity"
      >
        <Image
          src="/logo-footer-retina-1.png"
          alt="RTVL Logo"
          width={120}
          height={40}
          className="h-10 w-auto"
          priority
        />
      </Link>

      {/* Right: Progress indicator (on quiz page) or navigation */}
      <div className="flex items-center gap-6">
        {isQuizPage && currentQuestion && totalQuestions ? (
          <div className="flex items-center gap-2 px-4 py-2 bg-google-blue/10 rounded-full">
            <span className="text-google-text-secondary text-sm">
              Pitanje{" "}
              <span className="text-google-blue font-semibold">
                {currentQuestion}
              </span>
              /{totalQuestions}
            </span>
          </div>
        ) : (
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/quiz"
              className={`text-sm font-medium transition-all duration-200 pb-1 border-b-2 ${
                pathname === "/quiz"
                  ? "text-google-blue border-google-blue"
                  : "text-google-text-secondary border-transparent hover:text-google-text-primary hover:border-google-text-secondary"
              }`}
            >
              Test
            </Link>
            <Link
              href="/learn"
              className={`text-sm font-medium transition-all duration-200 pb-1 border-b-2 ${
                pathname === "/learn"
                  ? "text-google-blue border-google-blue"
                  : "text-google-text-secondary border-transparent hover:text-google-text-primary hover:border-google-text-secondary"
              }`}
            >
              Nauči
            </Link>
            <Link
              href="/leaderboard"
              className={`text-sm font-medium transition-all duration-200 pb-1 border-b-2 ${
                pathname === "/leaderboard"
                  ? "text-google-blue border-google-blue"
                  : "text-google-text-secondary border-transparent hover:text-google-text-primary hover:border-google-text-secondary"
              }`}
            >
              Ljestvica
            </Link>
            <Link
              href="/admin"
              className={`text-sm font-medium transition-all duration-200 pb-1 border-b-2 ${
                pathname === "/admin"
                  ? "text-google-blue border-google-blue"
                  : "text-google-text-secondary border-transparent hover:text-google-text-primary hover:border-google-text-secondary"
              }`}
            >
              Admin
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
