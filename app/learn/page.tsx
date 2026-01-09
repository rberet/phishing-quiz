"use client";

import { useState } from "react";
import {
  Card,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Link as LinkIcon,
  Phone,
  Users,
  CheckCircle2,
  XCircle,
  Home,
  Play,
  BookOpen,
  Eye,
  Lock,
  UserX,
  Smartphone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const colorMap: Record<string, string> = {
  blue: "bg-blue-600",
  emerald: "bg-emerald-600",
  purple: "bg-purple-600",
  red: "bg-red-600",
  rose: "bg-rose-600",
  amber: "bg-amber-600",
  orange: "bg-orange-600",
  indigo: "bg-indigo-600",
  cyan: "bg-cyan-600",
};

const sections = [
  {
    id: "email-phishing",
    icon: Mail,
    color: "blue",
    title: "Email Phishing",
    description: 'Digitalni "pecaroši" u vašem sandučiću',
    content: `Email phishing je najstariji i još uvijek najučinkovitiji trik u knjizi. Napadači kreiraju e-mailove koji do u detalj kopiraju izgled banaka, dostavnih službi ili poznatih platformi.

**Na što obratiti pažnju:**
- **URL-ovi koji se ne podudaraju**: Postavite miš iznad linka bez klikanja.
- **Hitnost**: Ako e-mail traži akciju "SADA" ili "ODMAH", vjerojatno je zamka.
- **Pravopis**: Iako su napadači sve bolji, sitne greške su i dalje česte.
- **Pošiljatelj**: Provjerite adresu, a ne samo ime pošiljatelja.`,
    examples: [
      {
        bad: "Od: security@paypa1-support.com",
        good: "Od: security@paypal.com",
      },
      {
        bad: "Poštovani korisniče, vaš račun je blokiran!",
        good: "Poštovani Ivan Horvat, primijetili smo prijavu.",
      },
    ],
  },
  {
    id: "url-manipulation",
    icon: LinkIcon,
    color: "emerald",
    title: "URL Manipulacija",
    description: "Labirint lažnih adresa",
    content: `Napadači koriste "typosquatting" - kupuju domene koje se razlikuju za samo jedno slovo od pravih.

**Taktike:**
- **Slični znakovi**: '0' umjesto 'O', '1' umjesto 'l'.
- **Poddomene**: paypal.com.neka-druga-stranica.com - prava domena je zadnja.
- **Korištenje @ simbola**: https://google.com@zlonamjerna-stranica.com vodi na krajnju adresu.`,
    examples: [
      { bad: "micros0ft.com", good: "microsoft.com" },
      { bad: "google.com@phishing.site", good: "google.com" },
    ],
  },
  {
    id: "smishing",
    icon: Smartphone,
    color: "purple",
    title: "Smishing (SMS Phishing)",
    description: "Prijevare u vašem džepu",
    content: `Sve više napada seli se na mobilne uređaje. SMS poruke često imaju veći postotak "otvaranja" od e-mailova.

**Upozorenja:**
- **Lažne dostave**: "Vaš paket čeka na carini, platite 2.99€."
- **Bankovni kodovi**: Banka vas nikada neće tražiti kod putem SMS-a.
- **Skraćeni linkovi**: bit.ly i slični servisi skrivaju pravu destinaciju.`,
    examples: [
      {
        bad: "DPD: Vas paket je spreman. Platite carinu na: bit.ly/dpd-hr-22",
        good: "Službene obavijesti dolaze putem aplikacije.",
      },
    ],
  },
  {
    id: "vishing",
    icon: Phone,
    color: "red",
    title: "Vishing (Voice Phishing)",
    description: "Glas s druge strane žice",
    content: `Vishing koristi socijalni inženjering uživo. Napadači su često vrlo uvjerljivi i stvaraju atmosferu panike.

**Kako prepoznati:**
- **Lažna tehnička podrška**: "Zovemo iz Microsofta, imate virus."
- **Bankarske krađe**: Traženje PIN-a ili tokena telefonom.
- **Prijetnje uhićenjem**: Lažno predstavljanje kao policija ili porezna uprava.`,
    examples: [
      {
        bad: '"Trebamo vaš PIN kako bismo stopirali transakciju"',
        good: '"Nikada ne dijelite PIN telefonom"',
      },
    ],
  },
  {
    id: "social-media",
    icon: Users,
    color: "rose",
    title: "Društvene mreže",
    description: 'Kada "prijatelj" nije prijatelj',
    content: `Društvene mreže su rudnik informacija za napadače. Često koriste kompromitirane profile vaših poznanika.

**Taktike:**
- **Hitna pomoć**: "Hej, u nevolji sam, možeš li mi posuditi 50€?"
- **Lažne nagradne igre**: "Označi 3 prijatelja i osvoji iPhone."
- **Verifikacija**: Lažni zahtjevi za potvrdu profila (plava kvačica).`,
    examples: [
      {
        bad: 'Instagram: "Vas racun ce biti obrisan. Kliknite ovdje."',
        good: "Obavijesti dolaze isključivo u Settings > Security.",
      },
    ],
  },
  {
    id: "social-engineering",
    icon: UserX,
    color: "orange",
    title: "Socijalni inženjering",
    description: "Hakerski napad na ljudsku psihu",
    content: `Ovo nije tehnički napad, već manipulacija ljudima kako bi odali povjerljive informacije.

**Vrste:**
- **Pretexting**: Stvaranje lažnog scenarija ("Bok, ja sam novi u IT odjelu...").
- **Baiting**: Mamac u obliku "besplatnog" softvera ili zaraženog USB-a.
- **BEC (Business Email Compromise)**: Lažno predstavljanje kao direktor tvrtke.`,
    examples: [
      {
        bad: 'Direktor: "Hitno uplati novac dobavljaču, javim se kasnije."',
        good: "Uvijek nazovite i provjerite usmeni nalog.",
      },
    ],
  },
  {
    id: "2fa-security",
    icon: Lock,
    color: "cyan",
    title: "2FA Zaštita",
    description: "Vaš osobni digitalni tjelohranitelj",
    content: `Dvostruka autentifikacija (2FA) je najjače oružje protiv phishinga. Čak i ako imaju lozinku, ne mogu ući bez drugog faktora.

**Savjeti:**
- **Aplikacije umjesto SMS-a**: Koristite Google Authenticator ili Authy.
- **Sigurnosni ključevi**: YubiKey je vrhunac zaštite.
- **Backup kodovi**: Čuvajte ih na sigurnom (ne na cloudu).`,
    examples: [
      {
        bad: '"Upišite kod koji vam je stigao na ovaj e-mail"',
        good: '"Kod upišite isključivo u službenoj aplikaciji"',
      },
    ],
  },
];

export default function LearnPage() {
  const [currentSection, setCurrentSection] = useState(0);
  const section = sections[currentSection];
  const progress = ((currentSection + 1) / sections.length) * 100;

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 animate-in fade-in duration-700">
        <div className="inline-flex items-center justify-center rounded-3xl bg-indigo-600 p-5 shadow-2xl shadow-indigo-500/20 rotate-3 mb-3">
          <BookOpen className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-gradient uppercase">
          Akademija sigurnosti
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
          Steknite znanje i naučite prepoznati digitalne prijetnje prije nego
          što postanu prijetnja vašoj sigurnosti.
        </p>
      </div>

      {/* Progress Path */}
      <div className="relative py-6 overflow-x-auto no-scrollbar">
        <div className="flex justify-between min-w-[600px] mb-6 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-secondary -translate-y-1/2 -z-10" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-indigo-600 -translate-y-1/2 -z-10 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
          {sections.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setCurrentSection(i)}
              className={cn(
                "relative flex flex-col items-center gap-2 transition-all p-2",
                i <= currentSection
                  ? "scale-110"
                  : "grayscale opacity-50 hover:grayscale-0 hover:opacity-100",
              )}
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg transition-colors border-2",
                  i === currentSection
                    ? "bg-indigo-600 border-indigo-400 text-white"
                    : i < currentSection
                      ? "bg-emerald-500 border-emerald-300 text-white"
                      : "bg-white dark:bg-slate-900 border-border",
                )}
              >
                <s.icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest hidden sm:block">
                {s.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lesson Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={section.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-0 glass shadow-2xl overflow-hidden rounded-[2.5rem]">
            <div className="grid lg:grid-cols-5 h-full">
              {/* Visual/Sidebar */}
              <div
                className={cn(
                  "lg:col-span-2 p-6 lg:p-8 flex flex-col justify-center items-center text-center space-y-4 text-white min-h-[180px] lg:min-h-[260px]",
                  colorMap[section.color] || "bg-indigo-600",
                )}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 5 }}
                  className="p-6 rounded-[2rem] bg-white/20 backdrop-blur-md shadow-2xl"
                >
                  <section.icon className="h-20 w-20 text-white" />
                </motion.div>
                <div className="space-y-1">
                  <h2 className="text-2xl font-semibold uppercase tracking-tight">
                    {section.title}
                  </h2>
                  <p className="text-base opacity-90 font-medium">
                    {section.description}
                  </p>
                </div>
              </div>

              {/* Main Text */}
              <div className="lg:col-span-3 p-6 sm:p-12 flex flex-col justify-between space-y-8 bg-white dark:bg-slate-950/50">
                <div className="max-w-none text-foreground">
                  {section.content.split("\n\n").map((para, i) => (
                    <div key={i} className="mb-4 leading-relaxed">
                      {para.split("\n").map((line, j) => {
                        if (line.startsWith("**")) {
                          return (
                            <h3
                              key={j}
                              className="text-xl font-bold uppercase tracking-tight mb-3 mt-6"
                            >
                              {line.replace(/\*\*/g, "")}
                            </h3>
                          );
                        }
                        if (line.startsWith("- ")) {
                          const textContent = line.substring(2);
                          const parts = textContent.split(/(\*\*.*?\*\*)/g);
                          return (
                            <div
                              key={j}
                              className="flex items-start gap-2 mb-2"
                            >
                              <div className="mt-1 h-2 w-2 rounded-full bg-indigo-600 flex-shrink-0" />
                              <p className="text-base font-medium">
                                {parts.map((part, k) => {
                                  if (
                                    part.startsWith("**") &&
                                    part.endsWith("**")
                                  ) {
                                    return (
                                      <strong
                                        key={k}
                                        className="font-bold text-foreground"
                                      >
                                        {part.replace(/\*\*/g, "")}
                                      </strong>
                                    );
                                  }
                                  return part;
                                })}
                              </p>
                            </div>
                          );
                        }
                        return (
                          <p
                            key={j}
                            className="text-base font-medium text-foreground/80"
                          >
                            {line}
                          </p>
                        );
                      })}
                    </div>
                  ))}
                </div>

                {/* Examples */}
                {section.examples.length > 0 && (
                  <div className="space-y-4 pt-8 border-t border-border">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-xl bg-orange-500/10">
                        <Eye className="h-6 w-6 text-orange-600" />
                      </div>
                      <h3 className="text-xl font-semibold uppercase tracking-tight">
                        Detektivska vježba
                      </h3>
                    </div>
                    <div className="grid gap-4">
                      {section.examples.map((ex, i) => (
                        <div key={i} className="space-y-4 contents">
                          <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 p-4">
                            <div className="flex items-center gap-2 mb-3 text-rose-600 dark:text-rose-400">
                              <XCircle className="h-5 w-5" />
                              <span className="text-xs font-semibold uppercase">
                                Izbjegavati
                              </span>
                            </div>
                            <p className="text-sm font-mono text-rose-700 dark:text-rose-300">
                              {ex.bad}
                            </p>
                          </div>
                          <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-4">
                            <div className="flex items-center gap-2 mb-3 text-emerald-600 dark:text-emerald-400">
                              <CheckCircle2 className="h-5 w-5" />
                              <span className="text-xs font-semibold uppercase">
                                Sigurno
                              </span>
                            </div>
                            <p className="text-sm font-mono text-emerald-700 dark:text-emerald-300">
                              {ex.good}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-6">
                  <Button
                    size="lg"
                    variant="ghost"
                    onClick={handlePrevious}
                    disabled={currentSection === 0}
                    className="h-10 px-5 rounded-xl text-sm font-semibold shadow-lg"
                  >
                    <ChevronLeft className="h-5 w-5" />
                    Prethodna lekcija
                  </Button>
                  {currentSection === sections.length - 1 ? (
                    <Link href="/quiz" className="flex-[2]">
                      <Button
                        size="lg"
                        className="h-10 w-full rounded-xl text-sm font-semibold bg-indigo-600 shadow-xl shadow-indigo-500/20"
                      >
                        <Play className="mr-2 h-5 w-5" />
                        Pokrenite kviz
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      size="lg"
                      onClick={handleNext}
                      className="h-10 rounded-xl text-sm font-semibold flex-[2] bg-indigo-600 shadow-xl shadow-indigo-500/20 group"
                    >
                      Sljedeća lekcija
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="text-center pt-8">
        <Link href="/">
          <Button
            variant="ghost"
            className="h-10 px-6 rounded-2xl text-sm font-medium text-muted-foreground hover:text-primary"
          >
            <Home className="mr-2 h-5 w-5" />
            Povratak na početnu stranicu
          </Button>
        </Link>
      </div>
    </div>
  );
}
