'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, Mail, Link as LinkIcon, MessageSquare, Phone, Users, 
  AlertTriangle, CheckCircle2, XCircle, Home, Play, BookOpen,
  Eye, Lock, UserX, Smartphone, Globe, FileWarning, ChevronLeft, ChevronRight
} from 'lucide-react';
import Link from 'next/link';

const sections = [
  {
    id: 'email-phishing',
    icon: Mail,
    color: 'blue',
    title: 'Email Phishing',
    description: 'Najčešći oblik phishing napada',
    content: `Email phishing je tehnika gdje napadači šalju lažne e-mailove koji izgledaju kao da dolaze od legitimnih organizacija (banke, PayPal, Amazon, itd.).

**Kako prepoznati phishing email:**
- **Sumnjiva adresa pošiljatelja** - Provjerite domenu! "paypa1.com" nije isto što i "paypal.com"
- **Generički pozdravi** - "Poštovani korisniče" umjesto vašeg imena
- **Hitnost i prijetnje** - "Vaš račun će biti zatvoren za 24 sata!"
- **Gramatičke greške** - Profesionalne tvrtke imaju lektore
- **Sumnjivi linkovi** - Postavite miš iznad linka da vidite pravo odredište

**Što učiniti:**
- Nikad ne klikajte na linkove u sumnjivim emailovima
- Prijavite phishing emailove (npr. stop-spoofing@amazon.com)
- Prijavite se izravno na službenu web stranicu, ne putem emaila`,
    examples: [
      { bad: 'Od: security@paypa1-support.com', good: 'Od: security@paypal.com' },
      { bad: 'Poštovani korisniče, vaš račun je kompromitiran!', good: 'Poštovani Ivan Horvat, primjetili smo prijavu s novog uređaja.' }
    ]
  },
  {
    id: 'url-manipulation',
    icon: LinkIcon,
    color: 'emerald',
    title: 'Lažni URL-ovi i Typosquatting',
    description: 'Kako napadači manipuliraju web adresama',
    content: `Napadači koriste razne tehnike za stvaranje lažnih URL-ova koji izgledaju legitimno.

**Typosquatting:**
Zamjena slova sličnim znakovima:
- micros**0**ft.com (nula umjesto O)
- linked**l**n.com (malo L umjesto I)
- g00gle.com (dvije nule)

**URL sa simbolom @:**
U URL-u, sve prije @ se ignorira! 
- https://google.com@phishing-site.com vodi na phishing-site.com

**Lažne poddomene:**
- paypal.com.malicious-site.com - ovo NIJE PayPal!
- Prava domena je uvijek ZADNJI dio prije prve kose crte

**Kako se zaštititi:**
- Pažljivo provjerite svako slovo u URL-u
- Unesite adresu ručno u preglednik
- Koristite bookmarke za važne stranice`,
    examples: [
      { bad: 'https://micros0ft-support.com', good: 'https://microsoft.com' },
      { bad: 'https://google.com@evil-site.com', good: 'https://google.com' }
    ]
  },
  {
    id: 'smishing',
    icon: Smartphone,
    color: 'purple',
    title: 'SMS Phishing (Smishing)',
    description: 'Phishing napadi putem SMS poruka',
    content: `Smishing koristi SMS poruke za prijevaru. Napadači se predstavljaju kao banke, dostavljači paketa ili državne institucije.

**Upozorenja:**
- **Skraćeni URL-ovi** - bit.ly, tinyurl skrivaju pravo odredište
- **Hitnost** - "HITNO: Vaš račun je blokiran!"
- **Nepoznati brojevi** - Često s čudnim formatom
- **Zahtjevi za osobnim podacima** - Banka nikad ne traži PIN putem SMS-a

**Česte smishing prijevare:**
- Lažne obavijesti o paketima
- "Vaš bankovni račun je suspendiran"
- Lažne nagrade i natjecanja
- COVID potvrde i zdravstvene prijevare

**Što učiniti:**
- Ne klikajte na linkove u SMS porukama
- Nazovite banku na službeni broj s njihove web stranice
- Prijavite spam poruke svom operateru`,
    examples: [
      { bad: 'HITNO: Vaš račun je blokiran. Potvrdite na bit.ly/x7k9', good: 'Nazovite svoju banku na službeni broj' }
    ]
  },
  {
    id: 'vishing',
    icon: Phone,
    color: 'red',
    title: 'Telefonske prijevare (Vishing)',
    description: 'Glasovni phishing napadi',
    content: `Vishing (voice phishing) koristi telefonske pozive za krađu podataka.

**Česte vishing prijevare:**

**1. Lažna tehnička podrška**
"Zovemo iz Microsofta, vaše računalo ima virus"
- Microsoft NIKAD ne zove nenajavljen
- Cilj: dobiti daljinski pristup računalu

**2. Lažni bankarski pozivi**
"Vaša kartica je kompromitirana, trebamo vaš PIN"
- Banka NIKAD ne traži PIN telefonom
- Cilj: ukrasti pristupne podatke

**3. Lažne državne institucije**
"Imate neplaćeni porez, platite odmah ili ćete biti uhićeni"
- Porezna uprava ne prijeti uhićenjem telefonom
- Cilj: iznuda novca

**Kako se zaštititi:**
- Prekinite poziv i nazovite službeni broj organizacije
- Nikad ne dijelite osobne podatke telefonom
- Ne dozvolite daljinski pristup računalu`,
    examples: [
      { bad: 'Zovemo iz Windowsa, vaše računalo ima virus', good: 'Microsoft ne upućuje neželjene pozive' }
    ]
  },
  {
    id: 'social-media',
    icon: Users,
    color: 'amber',
    title: 'Prijevare na društvenim mrežama',
    description: 'Napadi putem Facebook-a, LinkedIn-a i drugih platformi',
    content: `Društvene mreže su popularna meta za phishing napade.

**LinkedIn prijevare:**
- Lažni zahtjevi za povezivanje od "direktora velikih tvrtki"
- Lažne ponude za posao s visokim plaćama
- Linkovi koji vode na lažne LinkedIn stranice

**Facebook prijevare:**
- "Vaš račun će biti obrisan za 24 sata"
- Lažne nagradne igre
- Poruke od "prijatelja" s čudnim linkovima
- Lažne stranice za prijavu

**Instagram prijevare:**
- "Verificirajte svoj račun" - lažne blue checkmark ponude
- Lažni influenceri koji nude suradnju
- Prijevare s kriptovalutama

**Kako prepoznati:**
- Provjerite URL-ove (linkedln vs linkedin)
- Facebook koristi samo facebook.com domenu
- Službene obavijesti dolaze kroz aplikaciju, ne poruke`,
    examples: [
      { bad: 'facebook-appeal-center.com', good: 'facebook.com/help' },
      { bad: 'linkedln.com (malo L i N)', good: 'linkedin.com' }
    ]
  },
  {
    id: 'social-engineering',
    icon: UserX,
    color: 'rose',
    title: 'Socijalni inženjering',
    description: 'Psihološka manipulacija za krađu podataka',
    content: `Socijalni inženjering koristi psihološku manipulaciju umjesto tehničkih napada.

**Vrste napada:**

**1. Pretexting**
Napadač stvara uvjerljiv scenarij:
"Bok, novi sam u odjelu. Šef Marko mi je rekao da ti pošaljem email za lozinku sustava"
- Koristi poznata imena za stvaranje povjerenja
- Traži povjerljive informacije

**2. Baiting**
Ostavljanje zaraženih USB-ova ili nuđenje besplatnih stvari:
"Besplatan download premium softvera!"
- Mamac za preuzimanje malwarea

**3. BEC (Business Email Compromise)**
Napadač se predstavlja kao direktor:
"Hitno! Prebaci 50.000€ na ovaj račun. Ne mogu razgovarati, na sastanku sam."
- Uvijek provjerite financijske zahtjeve osobno ili telefonom

**4. Scareware**
Lažna upozorenja: "Vaše računalo ima 47 virusa! Preuzmite naš čistač!"
- Legitimni antivirusi ne koriste skočne prozore u pregledniku`,
    examples: [
      { bad: 'HITNO od direktora: Prebaci novac odmah', good: 'Nazovite direktora i potvrdite zahtjev' }
    ]
  },
  {
    id: '2fa-security',
    icon: Lock,
    color: 'cyan',
    title: 'Dvofaktorska autentifikacija (2FA)',
    description: 'Kako zaštititi svoje račune',
    content: `2FA dodaje dodatni sloj sigurnosti vašim računima.

**Legitimni 2FA obrasci:**
- Aplikacija za autentifikaciju (Google Authenticator, Authy)
- SMS kod koji VI unosite na web stranici
- Push obavijest za odobrenje prijave
- Fizički sigurnosni ključ (YubiKey)

**NIKAD ne dijelite 2FA kod:**
- Legitimne usluge NIKAD ne traže vaš 2FA kod putem emaila
- Ako netko traži vaš kod, to je prijevara
- Kod unosite samo na službenoj web stranici

**Što napraviti:**
- Omogućite 2FA na svim važnim računima
- Koristite aplikaciju umjesto SMS-a kad je moguće
- Spremite backup kodove na sigurno mjesto
- Nikad ne dijelite kodove s nikime`,
    examples: [
      { bad: 'Odgovorite na ovaj email s vašim verifikacijskim kodom', good: 'Unesite kod na službenoj stranici' }
    ]
  },
  {
    id: 'best-practices',
    icon: Shield,
    color: 'indigo',
    title: 'Najbolje sigurnosne prakse',
    description: 'Kako ostati siguran online',
    content: `**Prije klika na link:**
1. Postavite miš iznad linka da vidite URL
2. Provjerite svako slovo u domeni
3. Ako ste u nedoumici, unesite adresu ručno

**Kada primite sumnjiv email/poruku:**
1. Ne klikajte na linkove
2. Ne preuzimajte privitke
3. Provjerite pošiljatelja na drugi način (telefon)
4. Prijavite phishing pokušaj

**Opće sigurnosne mjere:**
- Koristite različite lozinke za različite račune
- Omogućite 2FA gdje god je moguće
- Ažurirajte softver redovito
- Koristite upravitelj lozinki
- Budite skeptični prema "prehitrim" ponudama

**Ako mislite da ste žrtva phishinga:**
1. Odmah promijenite lozinke
2. Kontaktirajte banku ako ste dijelili financijske podatke
3. Prijavite incident (CERT, policija)
4. Provjerite račune za neovlaštene aktivnosti`,
    examples: []
  }
];

export default function LearnPage() {
  const [currentSection, setCurrentSection] = useState(0);
  const section = sections[currentSection];
  const progress = ((currentSection + 1) / sections.length) * 100;
  const isLastSection = currentSection === sections.length - 1;
  const isFirstSection = currentSection === 0;

  const handleNext = () => {
    if (!isLastSection) {
      setCurrentSection(currentSection + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    if (!isFirstSection) {
      setCurrentSection(currentSection - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSectionClick = (index: number) => {
    setCurrentSection(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-4 shadow-xl">
            <BookOpen className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-gray-900 dark:text-gray-100">
            Naučite prepoznati phishing
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-400">
            Teorijski vodič o phishing napadima i kako se zaštititi
          </p>
        </div>

        {/* Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              Lekcija {currentSection + 1} od {sections.length}
            </span>
            <span className="text-gray-600 dark:text-gray-400">
              {progress.toFixed(0)}% završeno
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Section Navigation Pills */}
        <div className="flex flex-wrap gap-2 justify-center">
          {sections.map((s, index) => (
            <button
              key={s.id}
              onClick={() => handleSectionClick(index)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-normal transition-all duration-200 ${
                index === currentSection
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                  : index < currentSection
                  ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                  : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <s.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{s.title}</span>
              <span className="sm:hidden">{index + 1}</span>
            </button>
          ))}
        </div>

        {/* Current Section Content */}
        <Card className="border-0 bg-white/60 shadow-xl backdrop-blur-xl dark:bg-slate-900/60 overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className={`rounded-xl bg-gradient-to-br from-${section.color}-500/20 to-${section.color}-600/20 p-3`}>
                <section.icon className={`h-6 w-6 text-${section.color}-600 dark:text-${section.color}-400`} />
              </div>
              <div>
                <CardTitle className="text-lg sm:text-xl font-normal text-gray-900 dark:text-gray-100">
                  {section.title}
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  {section.description}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 space-y-4">
            {/* Main Content */}
            <div className="prose prose-gray dark:prose-invert max-w-none">
              {section.content.split('\n\n').map((paragraph, pIndex) => (
                <div key={pIndex} className="mb-4">
                  {paragraph.split('\n').map((line, lIndex) => {
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return (
                        <h4 key={lIndex} className="font-medium text-gray-900 dark:text-gray-100 mt-4 mb-2">
                          {line.replace(/\*\*/g, '')}
                        </h4>
                      );
                    } else if (line.startsWith('**')) {
                      const parts = line.split('**');
                      return (
                        <p key={lIndex} className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                          <strong className="text-gray-900 dark:text-gray-100">{parts[1]}</strong>
                          {parts[2]}
                        </p>
                      );
                    } else if (line.startsWith('- ')) {
                      return (
                        <p key={lIndex} className="text-sm text-gray-700 dark:text-gray-300 pl-4 mb-1">
                          • {line.substring(2)}
                        </p>
                      );
                    } else if (line.match(/^\d+\./)) {
                      return (
                        <p key={lIndex} className="text-sm text-gray-700 dark:text-gray-300 pl-4 mb-1">
                          {line}
                        </p>
                      );
                    } else if (line.trim()) {
                      return (
                        <p key={lIndex} className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                          {line}
                        </p>
                      );
                    }
                    return null;
                  })}
                </div>
              ))}
            </div>

            {/* Examples */}
            {section.examples.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Primjeri
                </h4>
                {section.examples.map((example, eIndex) => (
                  <div key={eIndex} className="grid sm:grid-cols-2 gap-3">
                    <div className="rounded-lg bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-200/50 dark:border-red-800/50 p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <XCircle className="h-4 w-4 text-red-500" />
                        <span className="text-xs font-medium text-red-600 dark:text-red-400">Loše</span>
                      </div>
                      <p className="text-xs font-mono text-gray-700 dark:text-gray-300 break-all">{example.bad}</p>
                    </div>
                    <div className="rounded-lg bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-200/50 dark:border-emerald-800/50 p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Dobro</span>
                      </div>
                      <p className="text-xs font-mono text-gray-700 dark:text-gray-300 break-all">{example.good}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col-reverse sm:flex-row justify-between gap-3 p-4 sm:p-6 pt-0">
            <Button
              onClick={handlePrevious}
              disabled={isFirstSection}
              variant="outline"
              className="w-full sm:w-auto gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800 disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Nazad
            </Button>
            {isLastSection ? (
              <Link href="/quiz" className="w-full sm:w-auto">
                <Button className="w-full gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-blue-500 hover:to-blue-400">
                  <Play className="h-4 w-4" />
                  Započni kviz
                </Button>
              </Link>
            ) : (
              <Button
                onClick={handleNext}
                className="w-full sm:w-auto gap-2 border-0 bg-gradient-to-r from-indigo-600 to-purple-600 font-normal text-white shadow-sm transition-all duration-200 hover:from-indigo-500 hover:to-purple-500"
              >
                Dalje
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </CardFooter>
        </Card>

        {/* Bottom Navigation */}
        <div className="flex justify-center">
          <Link href="/">
            <Button variant="ghost" className="gap-2 text-gray-500 hover:text-gray-700 font-normal dark:text-gray-400 dark:hover:text-gray-200">
              <Home className="h-4 w-4" />
              Povratak na početnu
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
