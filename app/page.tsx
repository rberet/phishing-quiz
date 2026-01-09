"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Shield,
  Mail,
  Lock,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Target,
  TrendingUp,
} from "lucide-react";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="min-h-[calc(100vh-65px)] flex flex-col items-center justify-center px-4 py-16 md:py-24 relative overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-google-blue/5 rounded-full blur-3xl"
          style={{
            left: `${mousePosition.x * 0.02}px`,
            top: `${mousePosition.y * 0.02}px`,
            transition: "all 0.3s ease-out",
          }}
        />
        <div
          className="absolute w-96 h-96 bg-google-green/5 rounded-full blur-3xl"
          style={{
            right: `${mousePosition.x * 0.015}px`,
            bottom: `${mousePosition.y * 0.015}px`,
            transition: "all 0.5s ease-out",
          }}
        />
      </div>

      {/* Cursor Hook Tooltip */}
      {isHovering && (
        <div
          className="fixed z-50 pointer-events-none transition-all duration-200"
          style={{
            left: `${mousePosition.x + 20}px`,
            top: `${mousePosition.y + 20}px`,
          }}
        >
          <div className="bg-google-blue text-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium animate-in fade-in slide-in-from-bottom-2">
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Zaštitite se od phishinga!
            </span>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto text-center space-y-12 relative z-10">
        {/* Main Title */}
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-google-blue/10 rounded-full border border-google-blue/20 mb-6">
            <Shield className="w-4 h-4 text-google-blue" />
            <span className="text-google-blue text-sm font-medium">
              RTVL Cyber Sigurnost
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-google-text-primary leading-tight">
            Možete li prepoznati kada vas neko pokušava{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-blue to-blue-600 relative">
              prevariti?
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="8"
                viewBox="0 0 300 8"
                fill="none"
              >
                <path
                  d="M1 4C50 2 100 6 150 4C200 2 250 6 299 4"
                  stroke="#0B57D0"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-google-text-secondary max-w-3xl mx-auto leading-relaxed">
            Phishing je metoda kojom napadači pokušavaju ukrasti vaše osobne
            podatke predstavljajući se kao legitimne organizacije. Testirajte
            svoje znanje!
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-in fade-in slide-in-from-bottom-5 duration-1000">
          <div
            className="bg-white/80 backdrop-blur-sm border border-google-border rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="flex items-center justify-center w-14 h-14 bg-google-blue/10 rounded-xl mb-4 mx-auto">
              <Target className="w-7 h-7 text-google-blue" />
            </div>
            <h3 className="text-google-text-primary font-semibold text-lg mb-2">
              Realni scenariji
            </h3>
            <p className="text-google-text-secondary text-sm leading-relaxed">
              Vježbajte na realnim primjerima phishing napada i naučite ih
              prepoznati
            </p>
          </div>

          <div
            className="bg-white/80 backdrop-blur-sm border border-google-border rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="flex items-center justify-center w-14 h-14 bg-google-green/10 rounded-xl mb-4 mx-auto">
              <CheckCircle2 className="w-7 h-7 text-google-green" />
            </div>
            <h3 className="text-google-text-primary font-semibold text-lg mb-2">
              Instant povratna informacija
            </h3>
            <p className="text-google-text-secondary text-sm leading-relaxed">
              Dobijte detaljne objašnjenje nakon svakog pitanja i naučite iz
              grešaka
            </p>
          </div>

          <div
            className="bg-white/80 backdrop-blur-sm border border-google-border rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="flex items-center justify-center w-14 h-14 bg-google-yellow/10 rounded-xl mb-4 mx-auto">
              <TrendingUp className="w-7 h-7 text-google-yellow" />
            </div>
            <h3 className="text-google-text-primary font-semibold text-lg mb-2">
              Praćenje napretka
            </h3>
            <p className="text-google-text-secondary text-sm leading-relaxed">
              Uporedite svoje rezultate s drugima i pratite svoj napredak
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-1200">
          <Link href="/quiz">
            <button className="google-btn-primary text-base px-10 py-4 shadow-lg hover:shadow-xl flex items-center gap-3 mx-auto group">
              <span>Pokreni test</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mt-8 text-sm text-google-text-secondary">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-google-green rounded-full animate-pulse" />
              <span>10+ pitanja</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-google-blue rounded-full animate-pulse" />
              <span>5 min prosječno</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-google-yellow rounded-full animate-pulse" />
              <span>Besplatno</span>
            </div>
          </div>
        </div>

        {/* Additional links */}
        <div className="flex items-center justify-center gap-8 pt-6 animate-in fade-in slide-in-from-bottom-7 duration-1400">
          <Link
            href="/learn"
            className="text-google-blue text-sm font-medium hover:underline flex items-center gap-2 group"
          >
            <span>Saznaj više o phishingu</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/leaderboard"
            className="text-google-text-secondary text-sm font-medium hover:text-google-text-primary transition-colors"
          >
            Pogledaj ljestvicu
          </Link>
        </div>
      </div>
    </div>
  );
}
