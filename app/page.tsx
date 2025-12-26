'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Brain, Award, Lock, Mail, Link as LinkIcon, MessageSquare, Phone, Users, ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const colorMap: Record<string, string> = {
  blue: 'bg-blue-500/10 text-blue-600',
  emerald: 'bg-emerald-500/10 text-emerald-600',
  purple: 'bg-purple-500/10 text-purple-600',
  red: 'bg-red-500/10 text-red-600',
  amber: 'bg-amber-500/10 text-amber-600',
  cyan: 'bg-cyan-500/10 text-cyan-600',
  indigo: 'bg-indigo-500/10 text-indigo-600'
};

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
      </div>

      <div className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="text-left space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400">
              <Sparkles className="h-4 w-4" />
              Edukacija za digitalno doba
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100 sm:text-6xl lg:text-7xl leading-tight">
              Postanite <span className="text-gradient">neuhvatljivi</span> za phishing napade
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl">
              Testirajte svoju sposobnost prepoznavanja online prijetnji kroz naše interaktivne scenarije i naučite kako zaštititi svoje digitalne tragove.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/quiz">
                <Button size="lg" className="h-14 px-8 text-lg rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 shadow-xl shadow-blue-500/20 group">
                  Započni kviz
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/learn">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-2xl glass hover:bg-white/50 dark:hover:bg-slate-900/50">
                  <BookOpen className="mr-2 h-5 w-5 text-indigo-500" />
                  Nauči više
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative hidden lg:block animate-in fade-in slide-in-from-right duration-1000">
            <div className="relative aspect-square rounded-3xl overflow-hidden glass shadow-2xl animate-float">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Shield className="h-64 w-64 text-blue-500/20 animate-pulse-slow" />
              </div>
              {/* Floating elements */}
              <div className="absolute top-10 right-10 p-6 glass-card rounded-2xl">
                <Mail className="h-8 w-8 text-blue-500" />
              </div>
              <div className="absolute bottom-20 left-10 p-6 glass-card rounded-2xl">
                <Lock className="h-8 w-8 text-indigo-500" />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-10 glass rounded-full shadow-2xl border-white/40">
                <Award className="h-24 w-24 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Feature Sections */}
        <div className="mt-40 space-y-32">
          {/* Methodologies */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Brain,
                title: 'Stvarni scenariji',
                desc: '15 pažljivo dizajniranih primjera temeljenih na pravim napadima koji su pogodili tisuće korisnika.',
                color: 'blue'
              },
              {
                icon: Award,
                title: 'Analiza u realnom vremenu',
                desc: 'Nema čekanja. Svaki odgovor prate detaljna objašnjenja i savjeti za prepoznavanje specifičnih taktika.',
                color: 'indigo'
              },
              {
                icon: Lock,
                title: 'Personalizirani napredak',
                desc: 'Pratite svoj rezultat i identificirajte svoje najslabije točke kako biste znali na što obratiti pažnju.',
                color: 'purple'
              },
            ].map((feature, i) => (
              <div key={i} className="group glass-card p-8 rounded-3xl hover:translate-y-[-4px]">
                <div className={`mb-6 inline-flex p-4 rounded-2xl bg-${feature.color}-500/10 text-${feature.color}-600 dark:text-${feature.color}-400 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Detailed Coverage */}
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-semibold sm:text-4xl text-gradient">Sveobuhvatna zaštita</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                PhishShield pokriva puni spektar modernih phishing taktika koje napadači svakodnevno koriste.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Mail, color: 'blue', title: 'Email Phishing', desc: 'Sumnjivi e-mailovi i lažne adrese' },
                { icon: LinkIcon, color: 'emerald', title: 'Lažni URL-ovi', desc: 'Typosquatting i manipulacija linkovima' },
                { icon: MessageSquare, color: 'purple', title: 'SMS Prevare', desc: 'Smishing i zlonamjerne poruke' },
                { icon: Phone, color: 'red', title: 'Vishing', desc: 'Socijalni inženjering putem poziva' },
                { icon: Users, color: 'amber', title: 'Društvene mreže', desc: 'Lažni profili i phishing na mrežama' },
                { icon: Lock, color: 'cyan', title: 'Sigurnosne prakse', desc: 'Provjera zahtjeva i 2FA zaštita' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-6 glass-card rounded-2xl hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all">
                  <div className={cn("p-3 rounded-xl", colorMap[item.color] || 'bg-blue-500/10 text-blue-600')}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard CTA */}
          <div className="rounded-[3rem] overflow-hidden bg-primary/5 border border-primary/10 p-12 lg:p-20 text-center space-y-8 glass relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 -z-10" />
            <h2 className="text-3xl sm:text-5xl font-semibold">Jeste li spremni na izazov?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Pridružite se ostalim sudionicima na ljestvici rezultata. Ne zahtijeva registraciju - samo znanje i pažnju.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/quiz">
                <Button size="lg" className="w-full sm:w-auto px-10 h-14 rounded-2xl text-lg">
                  Kreni u kviz
                </Button>
              </Link>
              <Link href="/leaderboard">
                <Button size="lg" variant="ghost" className="w-full sm:w-auto px-10 h-14 rounded-2xl text-lg gap-2 text-primary">
                  Pogledaj ljestvicu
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

