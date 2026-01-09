"use client";

import { useState } from "react";
import {
  Mail,
  Link as LinkIcon,
  Phone,
  Users,
  CheckCircle2,
  XCircle,
  Lock,
  UserX,
  Smartphone,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import Link from "next/link";

const sections = [
  {
    id: "email-phishing",
    icon: Mail,
    color: "#4285F4",
    title: "Email Phishing",
    description: 'Digitalni "pecaroši" u vašem sandučiću',
    content: `Email phishing je najstariji i još uvijek najučinkovitiji trik. Napadači kreiraju e-mailove koji do u detalj kopiraju izgled banaka, dostavnih službi ili poznatih platformi.`,
    tips: [
      {
        bold: "URL-ovi koji se ne podudaraju",
        text: "Postavite miš iznad linka bez klikanja.",
      },
      {
        bold: "Hitnost",
        text: 'Ako e-mail traži akciju "SADA" ili "ODMAH", vjerojatno je zamka.',
      },
      {
        bold: "Pravopis",
        text: "Iako su napadači sve bolji, sitne greške su i dalje česte.",
      },
      {
        bold: "Pošiljatelj",
        text: "Provjerite adresu, a ne samo ime pošiljatelja.",
      },
    ],
    examples: [
      {
        bad: "Od: security@paypa1-support.com",
        good: "Od: security@paypal.com",
      },
    ],
  },
  {
    id: "url-manipulation",
    icon: LinkIcon,
    color: "#34A853",
    title: "URL Manipulacija",
    description: "Labirint lažnih adresa",
    content: `Napadači koriste "typosquatting" - kupuju domene koje se razlikuju za samo jedno slovo od pravih.`,
    tips: [
      { bold: "Slični znakovi", text: "'0' umjesto 'O', '1' umjesto 'l'." },
      {
        bold: "Poddomene",
        text: "paypal.com.neka-druga-stranica.com - prava domena je zadnja.",
      },
      {
        bold: "@ simbol",
        text: "https://google.com@zlonamjerna-stranica.com vodi na krajnju adresu.",
      },
    ],
    examples: [{ bad: "micros0ft.com", good: "microsoft.com" }],
  },
  {
    id: "smishing",
    icon: Smartphone,
    color: "#9334E6",
    title: "Smishing (SMS Phishing)",
    description: "Prijevare u vašem džepu",
    content: `Sve više napada seli se na mobilne uređaje. SMS poruke često imaju veći postotak "otvaranja" od e-mailova.`,
    tips: [
      {
        bold: "Lažne dostave",
        text: '"Vaš paket čeka na carini, platite 2.99€."',
      },
      {
        bold: "Bankovni kodovi",
        text: "Banka vas nikada neće tražiti kod putem SMS-a.",
      },
      {
        bold: "Skraćeni linkovi",
        text: "bit.ly i slični servisi skrivaju pravu destinaciju.",
      },
    ],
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
    color: "#EA4335",
    title: "Vishing (Voice Phishing)",
    description: "Glas s druge strane žice",
    content: `Vishing koristi socijalni inženjering uživo. Napadači su često vrlo uvjerljivi i stvaraju atmosferu panike.`,
    tips: [
      { bold: "Lažna podrška", text: '"Zovemo iz Microsofta, imate virus."' },
      { bold: "Bankarske krađe", text: "Traženje PIN-a ili tokena telefonom." },
      {
        bold: "Prijetnje",
        text: "Lažno predstavljanje kao policija ili porezna uprava.",
      },
    ],
    examples: [
      {
        bad: '"Trebamo vaš PIN kako bismo stopirali transakciju"',
        good: "Nikada ne dijelite PIN telefonom",
      },
    ],
  },
  {
    id: "social-media",
    icon: Users,
    color: "#E91E63",
    title: "Društvene mreže",
    description: 'Kada "prijatelj" nije prijatelj',
    content: `Društvene mreže su rudnik informacija za napadače. Često koriste kompromitirane profile vaših poznanika.`,
    tips: [
      {
        bold: "Hitna pomoć",
        text: '"Hej, u nevolji sam, možeš li mi posuditi 50€?"',
      },
      {
        bold: "Lažne nagradne igre",
        text: '"Označi 3 prijatelja i osvoji iPhone."',
      },
      {
        bold: "Verifikacija",
        text: "Lažni zahtjevi za potvrdu profila (plava kvačica).",
      },
    ],
    examples: [
      {
        bad: 'Instagram: "Vas racun ce biti obrisan. Kliknite ovdje."',
        good: "Obavijesti dolaze u Settings > Security.",
      },
    ],
  },
  {
    id: "social-engineering",
    icon: UserX,
    color: "#FF5722",
    title: "Socijalni inženjering",
    description: "Hakerski napad na ljudsku psihu",
    content: `Ovo nije tehnički napad, već manipulacija ljudima kako bi odali povjerljive informacije.`,
    tips: [
      {
        bold: "Pretexting",
        text: 'Stvaranje lažnog scenarija ("Bok, ja sam novi u IT odjelu...").',
      },
      {
        bold: "Baiting",
        text: 'Mamac u obliku "besplatnog" softvera ili zaraženog USB-a.',
      },
      { bold: "BEC", text: "Lažno predstavljanje kao direktor tvrtke." },
    ],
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
    color: "#00BCD4",
    title: "2FA Zaštita",
    description: "Vaš osobni digitalni tjelohranitelj",
    content: `Dvostruka autentifikacija (2FA) je najjače oružje protiv phishinga. Čak i ako imaju lozinku, ne mogu ući bez drugog faktora.`,
    tips: [
      {
        bold: "Aplikacije umjesto SMS-a",
        text: "Koristite Google Authenticator ili Authy.",
      },
      { bold: "Sigurnosni ključevi", text: "YubiKey je vrhunac zaštite." },
      { bold: "Backup kodovi", text: "Čuvajte ih na sigurnom (ne na cloudu)." },
    ],
    examples: [
      {
        bad: '"Upišite kod koji vam je stigao na ovaj e-mail"',
        good: "Kod upišite isključivo u službenoj aplikaciji",
      },
    ],
  },
];

export default function LearnPage() {
  const [currentSection, setCurrentSection] = useState(0);
  const section = sections[currentSection];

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
    <div
      className="min-h-[calc(100vh-65px)] py-8"
      style={{
        background: "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
      }}
    >
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
            style={{ backgroundColor: section.color }}
          >
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-normal text-google-text-primary mb-2">
            Akademija sigurnosti
          </h1>
          <p className="text-google-text-secondary">
            Lekcija {currentSection + 1} od {sections.length}
          </p>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mb-8">
          {sections.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setCurrentSection(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                i === currentSection
                  ? "bg-google-blue scale-125"
                  : i < currentSection
                    ? "bg-google-green"
                    : "bg-google-border"
              }`}
              aria-label={`Lekcija ${i + 1}: ${s.title}`}
            />
          ))}
        </div>

        {/* Lesson Card */}
        <div className="bg-white border border-google-border rounded-xl overflow-hidden shadow-sm">
          {/* Header with Icon */}
          <div
            className="p-8 text-center text-white"
            style={{ backgroundColor: section.color }}
          >
            <section.icon className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-medium mb-2">{section.title}</h2>
            <p className="text-white/80">{section.description}</p>
          </div>

          {/* Content */}
          <div className="p-8">
            <p className="text-google-text-primary text-lg mb-6 leading-relaxed">
              {section.content}
            </p>

            {/* Tips */}
            <div className="mb-8">
              <h3 className="text-sm font-medium text-google-text-secondary uppercase tracking-wide mb-4">
                Na što obratiti pažnju
              </h3>
              <ul className="space-y-3">
                {section.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div
                      className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                      style={{ backgroundColor: section.color }}
                    />
                    <p className="text-google-text-primary">
                      <span className="font-medium">{tip.bold}:</span>{" "}
                      {tip.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Examples */}
            {section.examples.length > 0 && (
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-google-red/5 border border-google-red/20">
                  <div className="flex items-center gap-2 mb-2 text-google-red">
                    <XCircle className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase">
                      Opasno
                    </span>
                  </div>
                  <p className="text-sm font-mono text-google-red">
                    {section.examples[0].bad}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-google-green/5 border border-google-green/20">
                  <div className="flex items-center gap-2 mb-2 text-google-green">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase">
                      Sigurno
                    </span>
                  </div>
                  <p className="text-sm font-mono text-google-green">
                    {section.examples[0].good}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="p-6 border-t border-google-border flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentSection === 0}
              className="google-btn-outline flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Prethodna
            </button>

            {currentSection === sections.length - 1 ? (
              <Link href="/quiz">
                <button className="google-btn-primary">Pokreni test</button>
              </Link>
            ) : (
              <button
                onClick={handleNext}
                className="google-btn-primary flex items-center gap-2"
              >
                Sljedeća
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link
            href="/"
            className="text-google-text-secondary hover:text-google-text-primary text-sm"
          >
            ← Povratak na početnu stranicu
          </Link>
        </div>
      </div>
    </div>
  );
}
