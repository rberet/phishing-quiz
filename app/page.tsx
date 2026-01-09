"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Brain,
  Award,
  Lock,
  Mail,
  Link as LinkIcon,
  MessageSquare,
  Phone,
  Users,
  ArrowRight,
  BookOpen,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const colorMap: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  purple: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  red: "bg-red-500/10 text-red-600 dark:text-red-400",
  amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  cyan: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  indigo: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
};

export default function Home() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative isolate overflow-hidden">
      {/* Custom cursor tooltip */}
      {isHovering && (
        <div
          className="fixed z-[100] pointer-events-none transition-opacity duration-300"
          style={{
            left: `${cursorPosition.x + 20}px`,
            top: `${cursorPosition.y + 20}px`,
          }}
        >
          <div className="glass-card px-3 py-2 rounded-lg shadow-xl">
            <p className="text-xs font-semibold text-primary whitespace-nowrap">
              🛡️ Zaštitite se od phishinga
            </p>
          </div>
        </div>
      )}
      {/* Background blobs */}
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[75vh]">
          {/* Hero Content */}
          <div 
            className="text-left space-y-8 animate-in fade-in slide-in-from-left duration-1000 flex flex-col justify-center"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-600 dark:text-blue-400 w-fit cursor-silk">
              <Sparkles className="h-4 w-4 animate-pulse" />
              Edukacija za digitalno doba
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-6xl lg:text-7xl leading-tight">
              Postanite <span className="text-gradient">otporniji</span> na
              phishing napade
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Provjerite svoju sposobnost prepoznavanja internetskih prijetnji
              kroz profesionalne simulacije i naučite kako zaštititi svoj
              digitalni identitet.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/quiz">
                <Button
                  size="lg"
                  className="h-12 px-8 text-base rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 shadow-xl shadow-blue-500/20 group cursor-hook"
                >
                  <Target className="mr-2 h-5 w-5" />
                  Pokrenite kviz
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/learn">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 text-base rounded-2xl glass hover:bg-white/50 dark:hover:bg-slate-900/50 cursor-silk"
                >
                  <BookOpen className="mr-2 h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  Saznajte više
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative animate-in fade-in slide-in-from-right duration-1000 flex items-center justify-center">
            <div className="relative aspect-square max-w-md w-full rounded-3xl overflow-hidden glass shadow-2xl animate-float lg:block hidden cursor-silk">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Shield className="h-72 w-72 text-blue-500/20 animate-pulse-slow" />
              </div>
              {/* Floating elements */}
              <div className="absolute top-10 right-10 p-5 glass-card rounded-2xl transition-transform hover:scale-110 cursor-hook">
                <Mail className="h-10 w-10 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="absolute bottom-20 left-10 p-5 glass-card rounded-2xl transition-transform hover:scale-110 cursor-hook">
                <Lock className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-10 glass rounded-full shadow-2xl border-white/40 transition-transform hover:scale-105 cursor-hook">
                <Award className="h-24 w-24 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            {/* Mobile Hero Visual */}
            <div className="lg:hidden relative w-full max-w-sm">
              <div className="relative aspect-square rounded-3xl glass shadow-xl animate-float">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield className="h-32 w-32 text-blue-500/30 animate-pulse-slow" />
                </div>
                <div className="absolute -top-2 -right-2 p-3 glass-card rounded-xl">
                  <Award className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="absolute -bottom-2 -left-2 p-3 glass-card rounded-xl">
                  <Lock className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Sections */}
        <div className="mt-16 md:mt-24 space-y-16 md:space-y-24">
          {/* Methodologies */}
          <div className="grid gap-6 sm:gap-7 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3 px-4 sm:px-0">
            {[
              {
                icon: Brain,
                title: "Realni scenariji",
                desc: "15 pažljivo koncipiranih primjera, temeljenih na stvarnim napadima koji su zahvatili tisuće korisnika.",
                colorClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
              },
              {
                icon: Award,
                title: "Analitika u stvarnom vremenu",
                desc: "Bez čekanja – svaki odgovor prati detaljno objašnjenje i profesionalni savjeti za prepoznavanje specifičnih taktika.",
                colorClass:
                  "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
              },
              {
                icon: Lock,
                title: "Vaš napredak",
                desc: "Pratite svoj rezultat i identificirajte područja za poboljšanje kako biste znali gdje trebate dodatnu pažnju.",
                colorClass:
                  "bg-purple-500/10 text-purple-600 dark:text-purple-400",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group glass-card p-6 sm:p-7 rounded-3xl hover:translate-y-[-4px] hover:shadow-2xl transition-all duration-300 h-full flex flex-col cursor-hook"
              >
                <div
                  className={cn(
                    "mb-5 inline-flex p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300",
                    feature.colorClass,
                  )}
                >
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed flex-grow text-base">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Detailed Coverage */}
          <div className="space-y-10 px-4 sm:px-0">
            <div className="text-center space-y-4 max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl text-gradient">
                Potpuna zaštita
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg px-4 sm:px-0 leading-relaxed">
                PhishShield obuhvata cijeli spektar savremenih phishing taktika
                koje napadači svakodnevno primjenjuju.
              </p>
            </div>

            <div className="grid gap-5 sm:gap-6 lg:gap-7 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {[
                {
                  icon: Mail,
                  color: "blue",
                  title: "E-mail fišing",
                  desc: "Sumnjive e-mail poruke i lažne adrese pošiljatelja",
                },
                {
                  icon: LinkIcon,
                  color: "emerald",
                  title: "Lažni URL-ovi",
                  desc: "Typosquatting i manipulacija internetskim poveznicama",
                },
                {
                  icon: MessageSquare,
                  color: "purple",
                  title: "SMS prevare",
                  desc: "Smishing i zlonamjerne SMS poruke",
                },
                {
                  icon: Phone,
                  color: "red",
                  title: "Vishing (telefonske prevare)",
                  desc: "Socijalni inženjering putem telefonskih poziva",
                },
                {
                  icon: Users,
                  color: "amber",
                  title: "Društvene mreže",
                  desc: "Lažni profili i fišing na društvenim mrežama",
                },
                {
                  icon: Lock,
                  color: "cyan",
                  title: "Sigurnosne prakse",
                  desc: "Provjera zahtjeva i zaštita putem dvostruke autentifikacije (2FA)",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-5 sm:p-6 glass-card rounded-2xl hover:bg-white/60 dark:hover:bg-slate-900/60 hover:shadow-xl transition-all duration-300 h-full cursor-silk"
                >
                  <div
                    className={cn(
                      "p-3 rounded-xl flex-shrink-0 transition-transform hover:scale-110 duration-300",
                      colorMap[item.color] || "bg-blue-500/10 text-blue-600 dark:text-blue-400",
                    )}
                  >
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-bold text-base mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard CTA */}
          <div className="rounded-[3rem] overflow-hidden bg-primary/5 border border-primary/10 p-8 sm:p-10 lg:p-16 text-center space-y-8 glass relative max-w-4xl mx-auto cursor-hook">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 -z-10" />
            <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-primary/10 mb-4">
              <Zap className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold">
              Jeste li spremni za profesionalni izazov?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto px-4 sm:px-0 leading-relaxed">
              Pridružite se ostalim sudionicima na ljestvici rezultata. Nije
              potrebna registracija – potrebno je samo znanje i koncentracija.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0 pt-2">
              <Link href="/quiz">
                <Button
                  size="lg"
                  className="w-full sm:w-auto px-10 h-12 rounded-2xl text-base font-semibold shadow-xl cursor-hook"
                >
                  <Target className="mr-2 h-5 w-5" />
                  Pokrenite kviz
                </Button>
              </Link>
              <Link href="/leaderboard">
                <Button
                  size="lg"
                  variant="ghost"
                  className="w-full sm:w-auto px-10 h-12 rounded-2xl text-base gap-2 text-primary font-semibold hover:bg-primary/10 cursor-silk"
                >
                  Pogledajte ljestvicu
                  <Trophy className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Trophy = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);
