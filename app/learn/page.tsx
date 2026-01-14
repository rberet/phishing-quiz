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
  AlertTriangle,
  Shield,
  Eye,
  FileWarning,
  Globe,
  Building,
  CreditCard,
} from "lucide-react";
import Link from "next/link";

const sections = [
  {
    id: "intro-phishing",
    icon: AlertTriangle,
    color: "#EA4335",
    title: "Šta je Phishing?",
    description: "Osnove razumijevanja digitalnih prijetnji",
    content: `Phishing je sofisticirana tehnika socijalnog inženjeringa gdje napadači pokušavaju ukrasti osjetljive podatke (lozinke, brojeve kartica, lične podatke) predstavljajući se kao pouzdani entiteti. Naziv dolazi od engleske riječi "fishing" (pecanje) jer napadači "bacaju mamac" nadajući se da će neko "zagristi". Ovi napadi mogu biti masovni (poslani hiljadama ljudi) ili ciljani (Spear Phishing) usmjereni na specifične osobe ili organizacije.`,
    tips: [
      {
        bold: "Psihološka manipulacija",
        text: "Phishing se oslanja na ljudske emocije - strah, pohlepu, hitnost ili znatiželju. Napadači znaju da kad ste pod stresom, donosite lošije odluke.",
      },
      {
        bold: "Lažni autoritet",
        text: "Predstavljanje kao banka, vlada, policija ili IT podrška koristi naše povjerenje u autoritete.",
      },
      {
        bold: "Statistika",
        text: "91% svih cyber napada počinje Phishing e-mailom. Prosječna organizacija prima 14 zlonamjernih e-mailova dnevno.",
      },
      {
        bold: "Cijena napada",
        text: "Prosječna šteta od uspješnog Phishing napada na organizaciju iznosi preko 100.000€.",
      },
    ],
    examples: [
      {
        bad: "HITNO: Vaš račun će biti blokiran za 24 sata! Kliknite odmah!",
        good: "Legitimne organizacije rijetko koriste ekstremnu hitnost",
      },
    ],
    detailedContent: `
### Kako Phishing funkcioniše

1. **Istraživanje žrtve** - Napadači prikupljaju informacije s LinkedIn-a, društvenih mreža, web stranica kompanija
2. **Kreiranje mamca** - Dizajniraju uvjerljivu poruku koja izgleda legitimno
3. **Dostava** - Šalju e-mail, SMS, ili koriste društvene mreže
4. **Eksploatacija** - Kada žrtva klikne link ili otvori privitak, napadači dobivaju pristup
5. **Monetizacija** - Ukradi podaci se prodaju ili koriste za daljnje napade

### Vrste Phishinga po sofisticiranosti

- **Masovni Phishing**: Generičke poruke poslane hiljadama adresa
- **Spear Phishing**: Ciljani napadi na specifične osobe sa personalizovanim sadržajem
- **Whaling**: Napadi na visoko pozicionirane osobe (direktori, CEO)
- **Clone Phishing**: Kopiranje legitimnih e-mailova s izmijenjenim linkovima
    `,
  },
  {
    id: "email-phishing",
    icon: Mail,
    color: "#4285F4",
    title: "E-mail Phishing - Detaljna Analiza",
    description: "Anatomija lažnog e-maila",
    content: `E-mail Phishing je najrašireniji oblik napada. Moderni Phishing e-mailovi mogu biti gotovo savršene kopije legitimnih poruka, uključujući logotipe, formatiranje, pa čak i potpise zaposlenika. Napadači koriste napredne tehnike kao što su spoofing (lažiranje adrese pošiljatelja) i homograph napadi (korištenje sličnih znakova iz različitih pisama).`,
    tips: [
      {
        bold: "Provjera pošiljatelja",
        text: "Ime prikaza može biti bilo što. UVIJEK provjerite stvarnu e-mail adresu u zagradi. support@amazon.com i support@amaz0n-security.com su potpuno različite stvari.",
      },
      {
        bold: "Analiza linkova",
        text: "Prije klika, zadržite miš iznad linka. U donjem lijevom kutu preglednika vidjećete stvarni URL. Ako se razlikuje od prikazanog teksta - Phishing!",
      },
      {
        bold: "Privici su opasni",
        text: "Nikad ne otvarajte .exe, .scr, .zip ili Office dokumente s omogućenim makroima od nepoznatih pošiljatelja. Čak i PDF može sadržavati zlonamjerni kod.",
      },
      {
        bold: "Bez ličnih podataka",
        text: "Legitimne kompanije NIKADA ne traže lozinke, PIN-ove ili brojeve kartica putem e-maila. Nijedna. Nikada.",
      },
    ],
    examples: [
      {
        bad: "Od: PayPal Security <security@paypa1-secure.com>",
        good: "Od: PayPal <service@paypal.com> - službena domena",
      },
    ],
    detailedContent: `
### Crvene zastavice u e-mailovima

| Znak upozorenja | Objašnjenje |
|-----------------|-------------|
| Generički pozdravi | "Dragi korisniče" umjesto vašeg imena |
| Gramatičke greške | Profesionalne kompanije imaju lektore |
| Neočekivani privici | Posebno .exe, .zip, ili Office s makroima |
| Prijeteći ton | "Račun će biti zatvoren", "Pravna akcija" |
| Sumnjivi linkovi | URL ne odgovara kompaniji |
| Zahtjev za ličnim podacima | Lozinke, PIN, OIB |

### Primjer analize sumnjivog e-maila

**Sumnjivi elementi:**
- Adresa pošiljatelja: noreply@netflix-billing.com (prava domena je netflix.com)
- Hitnost: "Vaše članstvo ističe za 2 sata!"
- Link: Prikazuje "netflix.com" ali vodi na "netfl1x-verify.com"
- Traži: Broj kartice, CVV, datum isteka

**Šta uraditi:** Ne klikati ništa. Otvoriti Netflix direktno u pregledaču i provjeriti status računa.
    `,
  },
  {
    id: "url-manipulation",
    icon: LinkIcon,
    color: "#34A853",
    title: "URL Manipulacija i Lažne Stranice",
    description: "Kako prepoznati opasne web adrese",
    content: `Napadači koriste sofisticirane tehnike za maskiranje URL-ova. Razumijevanje strukture URL-a je ključno za prepoznavanje prijetnji. URL se sastoji od protokola (https://), poddomene, domene, TLD-a (.com, .hr) i putanje. Napadači manipuliraju svaki od ovih elemenata.`,
    tips: [
      {
        bold: "Typosquatting",
        text: "Domene sa slovnim greškama: googIe.com (veliko I umjesto l), amaz0n.com (nula umjesto o), mircosoft.com (zamjena slova).",
      },
      {
        bold: "Homograph napadi",
        text: "Korištenje znakova iz drugih pisama koji izgledaju identično: аpple.com (ćirilično 'а') vs apple.com (latinično 'a').",
      },
      {
        bold: "Struktura domene",
        text: "U URL-u 'paypal.com.malicious-site.com', stvarna domena je 'malicious-site.com'. Sve prije zadnje točke je poddomena koju napadač kontrolira.",
      },
      {
        bold: "HTTPS nije garancija",
        text: "Zeleni lokot znači samo da je veza šifrirana, NE da je stranica legitimna. Phishing stranice često imaju HTTPS sertifikate.",
      },
    ],
    examples: [
      {
        bad: "https://login.microsoft.com.verify-account.xyz/signin",
        good: "https://login.microsoft.com/signin",
      },
    ],
    detailedContent: `
### Anatomija URL-a

\`\`\`
https://www.primjer.com/putanja/stranica.html
   │      │      │            │
protokol │   domena        putanja
      poddomena
\`\`\`

### Tehnike manipulacije URL-ova

1. **Poddomena lažiranje**: secure-paypal.com vs paypal.com
2. **Dodatni TLD**: amazon.com.br.fake.com
3. **IP adrese**: http://192.168.1.1 umjesto imena domene
4. **URL skraćivači**: bit.ly linkovi skrivaju pravu destinaciju
5. **Data URI**: Ugrađeni sadržaj koji izgleda kao legitimna stranica
6. **@ simbol**: https://google.com@evil.com vodi na evil.com

### Provjera sigurnosti stranice

- Provjerite sertifikat klikom na lokot
- Tražite ime kompanije u EV certifikatima
- Usporedite s poznatom adresom (bookmark)
- Koristite alate kao VirusTotal za provjeru URL-ova
    `,
  },
  {
    id: "spear-phishing",
    icon: Eye,
    color: "#9334E6",
    title: "Spear Phishing i Ciljani Napadi",
    description: "Kada vas napadač poznaje imenom",
    content: `Za razliku od masovnog Phishinga, Spear Phishing je personalizovan napad. Napadač istražuje žrtvu - pregledava LinkedIn profil, objave na društvenim mrežama, web stranicu kompanije. Zatim kreira uvjerljivu poruku koja referencira stvarne projekte, kolege ili događaje. Ovi napadi imaju 10x veću uspješnost od masovnog Phishinga.`,
    tips: [
      {
        bold: "OSINT prikupljanje",
        text: "Napadači koriste javno dostupne informacije. Vaš LinkedIn profil, Facebook objave, podaci o kompaniji - sve se može iskoristiti za kreiranje uvjerljivog napada.",
      },
      {
        bold: "Lažni kolege",
        text: "E-mail koji izgleda kao da dolazi od kolege ili šefa, sa referencom na stvarni projekat ili sastanak, može biti Spear Phishing. Uvijek provjerite alternativnim kanalom.",
      },
      {
        bold: "Timing napada",
        text: "Napadači često šalju poruke u stresnim periodima - kraj kvartala, godišnji odmori nadređenih, velike deadlines - kada ste manje pažljivi.",
      },
      {
        bold: "Verifikacija zahtjeva",
        text: "Za bilo koji neuobičajeni zahtjev (transfer novca, dijeljenje pristupa) nazovite osobu direktno na poznati broj - ne na broj iz e-maila.",
      },
    ],
    examples: [
      {
        bad: "Marko, trebam da hitno uplatiš fakturu dobavljaču. PDF u prilogu. Ivan (direktor)",
        good: "Uvijek nazovite i potvrdite financijske zahtjeve",
      },
    ],
    detailedContent: `
### Faze Spear Phishing napada

1. **Reconnaissance** - Istraživanje žrtve putem OSINT-a
2. **Weaponization** - Priprema personaliziranog mamca
3. **Delivery** - Slanje ciljane poruke
4. **Exploitation** - Iskorištavanje povjerenja žrtve
5. **Installation** - Instalacija malwarea ili krađa kredencijala
6. **Command & Control** - Uspostava trajnog pristupa
7. **Actions on Objectives** - Krađa podataka, financijska prijevara

### Business Email Compromise (BEC)

BEC je sofisticirana varijanta Spear Phishinga usmjerena na poslovne transakcije:

- **CEO Fraud**: Lažni e-mail od direktora koji traži hitni transfer
- **Invoice Scam**: Lažna faktura s promijenjenim bankovnim podacima
- **Account Compromise**: Preuzimanje stvarnog poslovnog računa
- **Attorney Impersonation**: Lažni odvjetnik u "povjerljivoj" transakciji

**Prosječna šteta BEC napada: 125.000€**
    `,
  },
  {
    id: "smishing-vishing",
    icon: Smartphone,
    color: "#FF5722",
    title: "Smishing i Vishing",
    description: "Napadi putem SMS-a i telefona",
    content: `Smishing (SMS Phishing) i Vishing (voice Phishing) iskorištavaju našu tendenciju da više vjerujemo telefonskim porukama nego e-mailu. SMS poruke imaju stopu otvaranja od 98% (nasuprot 20% za e-mail), što ih čini vrlo atraktivnim kanalom za napadače. Vishing koristi ljudski glas za stvaranje lažnog osjećaja hitnosti i autoriteta.`,
    tips: [
      {
        bold: "Lažne dostave",
        text: "SMS o paketu koji čeka, carini za platiti, ili neuspjeloj dostavi. Kurirske službe rijetko traže plaćanje putem SMS linka - provjerite direktno na njihovoj stranici.",
      },
      {
        bold: "Bankarske prijevare",
        text: "Banka vas NIKADA neće nazvati i tražiti PIN, CVV, token kodove ili da instalirate softver. Ako primite takav poziv - prekinite i nazovite banku na službeni broj.",
      },
      {
        bold: "Caller ID spoofing",
        text: "Napadači mogu lažirati broj s kojeg zovu - čak može izgledati kao službeni broj vaše banke. Broj na zaslonu NE garantira identitet pozivatelja.",
      },
      {
        bold: "Taktike pritiska",
        text: "Vishing napadači stvaraju hitnost: 'Vaš račun je hakiran SADA', 'Policija dolazi ako ne platite'. Legitimne organizacije daju vrijeme za razmišljanje.",
      },
    ],
    examples: [
      {
        bad: "SMS: Vas paket HP-823451 ceka. Platite 1.99€ za dostavu: bit.ly/hp-hr-pay",
        good: "Provjerite status pošiljke direktno na hp.hr s brojem pošiljke",
      },
    ],
    detailedContent: `
### Najčešći smishing scenariji

1. **Lažne dostave**: DPD, GLS, HP, FedEx - "paket čeka"
2. **Bankovna upozorenja**: "Sumnjiva aktivnost na računu"
3. **Porezne prijevare**: "Imate povrat poreza" ili "Dugujete porez"
4. **Nagradne igre**: "Osvojili ste iPhone!"
5. **COVID prijevare**: Lažne potvrde, testovi, cijepljenje

### Obrana od vishinga

| Situacija | Ispravna reakcija |
|-----------|-------------------|
| Poziv od "banke" | Prekinite, nazovite službeni broj |
| Traže PIN/lozinku | Nikada ne dijelite - prekinite |
| Prijete policijom | Provjerite na službenom broju MUP-a |
| Traže udaljeni pristup | Nikada ne dozvolite - prekinite |
| Nude pomoć s virusom | Prekinite - Microsoft vas ne zove |

### Prepoznavanje robocall prijevara

- Snimljeni glas ili robotski zvuk
- Zahtjev za pritiskom tipki
- Prijetnje ili ekstremne ponude
- Poziv s međunarodnog broja
    `,
  },
  {
    id: "social-media",
    icon: Users,
    color: "#E91E63",
    title: "Phishing na Društvenim Mrežama",
    description: "Opasnosti u vašem feed-u",
    content: `Društvene mreže su idealno okruženje za Phishing. Napadači mogu vidjeti vaše interese, prijatelje, radnu poziciju - sve potrebno za kreiranje uvjerljivog napada. Kompromitovani računi prijatelja šalju poruke kojima prirodno vjerujete. Lažni profili kompanija nude "posebne ponude" ili "podršku".`,
    tips: [
      {
        bold: "Kompromitovani prijatelji",
        text: "Ako prijatelj iznenada traži novac, dijeli čudne linkove ili se ponaša neobično - njihov račun je možda hakiran. Kontaktirajte ih drugim kanalom.",
      },
      {
        bold: "Lažna tehnička podrška",
        text: "Stranice kao 'Facebook Help Team' ili 'Instagram Support' koje vas kontaktiraju NISU službene. Pravu podršku kontaktirajte samo kroz službene kanale u postavkama.",
      },
      {
        bold: "Nagradne igre i kvizovi",
        text: "Kvizovi koji traže pristup vašem profilu prikupljaju podatke. 'Tagaj 5 prijatelja i osvoji iPhone' je gotovo uvijek prijevara.",
      },
      {
        bold: "Verifikacijske prijevare",
        text: "Poruke o 'verifikaciji računa' s linkovima su prijevara. Facebook/Instagram vas nikada ne kontaktiraju putem DM-a za verifikaciju.",
      },
    ],
    examples: [
      {
        bad: "Instagram DM: Tvoj račun krši pravila. Verificiraj u 24h ili brišemo: insta-verify.com",
        good: "Provjerite obavijesti u Settings > Security u službenoj aplikaciji",
      },
    ],
    detailedContent: `
### Vrste napada na društvenim mrežama

#### 1. Angler Phishing
Napadači kreiraju lažne profile podrške i čekaju da se korisnici žale na službenim stranicama. Zatim "pomažu" kroz direktne poruke.

#### 2. Like-farming
Stranice koje prikupljaju likes kroz emocionalne objave, zatim se prenamjenjuju za distribuciju prijevara ili prodaju.

#### 3. Romance Scams
Lažni profili grade romantične veze mjesecima prije nego traže novac. Posebno ciljaju usamljene osobe.

#### 4. Crypto/Investment Scams
"Garantirani" povrati od 500% na kripto ulaganja. Koriste lažne testimoniale i lažne profile poznatih osoba.

### Zaštita profila

- Omogućite 2FA na svim mrežama
- Ograničite vidljivost ličnih podataka
- Ne prihvaćajte zahtjeve od nepoznatih
- Budite skeptični prema "predobrim" ponudama
- Provjerite URL prije logiranja
    `,
  },
  {
    id: "social-engineering",
    icon: UserX,
    color: "#795548",
    title: "Socijalni Inženjering",
    description: "Hakiranje ljudske psihologije",
    content: `Socijalni inženjering je umijeće manipuliranja ljudima da učine nešto što inače ne bi. Dok se tehnički napadi fokusiraju na softver, socijalni inženjering cilja ljudsku psihologiju. Poznati haker Kevin Mitnick tvrdio je da je "lakše hakirati ljude nego računare". Razumijevanje ovih tehnika je ključno za odbranu.`,
    tips: [
      {
        bold: "Pretexting",
        text: "Napadač stvara izmišljeni scenarij (pretext) za interakciju. 'Bok, ja sam novi iz IT-ja, trebam tvoju lozinku za migraciju' - nikad ne dijelite kredencijale bez verifikacije.",
      },
      {
        bold: "Baiting",
        text: "Mamac može biti fizički (USB s malwareom 'Plaće 2024' ostavljen na parkingu) ili digitalni (besplatan softver, piratski filmovi). Besplatan sir samo u mišolovci.",
      },
      {
        bold: "Quid pro quo",
        text: "Napadač nudi nešto zauzvrat: 'Zovem iz IT podrške, mogu riješiti vaš problem ako mi date pristup' - uvijek verificirajte identitet pozivatelja.",
      },
      {
        bold: "Tailgating",
        text: "Fizički pristup: netko vas moli da im pridržite vrata jer su 'zaboravili karticu'. U sigurnosnom okruženju, uvijek provjerite autorizaciju.",
      },
    ],
    examples: [
      {
        bad: "'Zovem iz IT odjela, molim vas pokrenite TeamViewer da riješimo problem.'",
        good: "Uvijek verificirajte kroz poznate kanale prije davanja pristupa",
      },
    ],
    detailedContent: `
### Principi utjecaja (Robert Cialdini)

Napadači koriste dobro poznate psihološke principe:

1. **Autoritet** - Predstavljanje kao stručnjak, policija, IT
2. **Društveni dokaz** - "Svi kolege su već napravili ovo"
3. **Hitnost** - "Morate ODMAH reagirati"
4. **Reciprocitet** - "Pomogli smo vam, sada vi nama"
5. **Dopadljivost** - Prijateljski ton, komplimenti
6. **Oskudica** - "Ponuda vrijedi samo još sat vremena"

### Napredne tehnike

#### Watering Hole Attack
Inficiranje web stranica koje vaša ciljna skupina često posjećuje.

#### Supply Chain Attack
Kompromitovanje softvera ili usluge koju koristi ciljana organizacija.

#### Deep Fake
Korištenje AI-a za kreiranje uvjerljivih video ili audio snimki poznatih osoba.

### Obrana

- Uspostavite procedure verifikacije
- Trenirajte zaposlenike
- Implementirajte "trust but verify" kulturu
- Imajte jasan protokol za sumnjive situacije
    `,
  },
  {
    id: "credential-harvesting",
    icon: CreditCard,
    color: "#607D8B",
    title: "Krađa Kredencijala",
    description: "Kako napadači prikupljaju lozinke",
    content: `Credential harvesting je glavna svrha većine Phishing napada. Napadači kreiraju savršene kopije login stranica (banke, Microsoft 365, Google) i čekaju da žrtve unesu podatke. Moderni napadi čak mogu zaobići 2FA korištenjem "man-in-the-middle" proxy servera koji u realnom vremenu presreću i koriste vaše tokene.`,
    tips: [
      {
        bold: "Bookmark login stranice",
        text: "Nikada ne pristupajte login stranicama putem linkova iz e-maila. Koristite bookmarke ili ručno unesite poznatu adresu.",
      },
      {
        bold: "Password manager",
        text: "Password manager neće auto-fill podatke na lažnoj stranici jer provjerava domenu. Ako autofill ne radi - moguće je da ste na lažnoj stranici.",
      },
      {
        bold: "Phishing-resistant 2FA",
        text: "Hardware ključevi (YubiKey, Google Titan) su otporni na Phishing. Čak i ako unesete lozinku na lažnu stranicu, bez fizičkog ključa napadač ne može pristupiti.",
      },
      {
        bold: "Login anomalije",
        text: "Ako login forma izgleda drugačije nego obično, traži više podataka nego inače, ili imate 'osjećaj' da nešto nije u redu - vjerujte intuiciji.",
      },
    ],
    examples: [
      {
        bad: "Lažna Office 365 stranica: microsoftonline-login.com",
        good: "Prava stranica: login.microsoftonline.com",
      },
    ],
    detailedContent: `
### Kako funkcioniše Phishing stranica

1. Napadač kupuje sličnu domenu (typosquatting)
2. Klonira izgled legitimne stranice
3. Postavlja formu koja bilježi unose
4. Opcijski: prosljeđuje podatke pravoj stranici (transparent proxy)
5. Žrtva misli da se normalno prijavila
6. Napadač ima kredencijale

### Napredne tehnike

#### EvilGinx / Modlishka
Proxy alati koji u realnom vremenu presreću 2FA tokene i session cookieje.

#### Browser-in-the-Browser (BitB)
Simulacija popup prozora unutar web stranice - lažni "Sign in with Google" dijalog.

#### OAuth Phishing
Zlouporaba legitimnog OAuth sustava za pristup podacima bez lozinke.

### Znakovi kompromitovane prijave

- Neočekivane promjene lozinke
- Nepoznate aktivne sesije
- E-mailovi o prijavi s nepoznate lokacije
- Poruke koje niste slali
- Promjene u sigurnosnim postavkama
    `,
  },
  {
    id: "corporate-phishing",
    icon: Building,
    color: "#FF9800",
    title: "Phishing u Poslovnom Okruženju",
    description: "Zaštita organizacije",
    content: `Organizacije su primarne mete Phishing napada zbog vrijednih podataka i potencijala za finansijsku dobit. Business Email Compromise (BEC) napadi rezultiraju milijardama eura gubitaka godišnje. Jedna kompromitovana osoba može omogućiti pristup cijeloj mreži. Edukacija zaposlenika je jednako važna kao tehničke mjere zaštite.`,
    tips: [
      {
        bold: "Financijski zahtjevi",
        text: "Svaki neuobičajeni zahtjev za transfer novca ili promjenu bankovnih podataka mora biti verificiran telefonom na POZNATI broj, ne broj iz e-maila.",
      },
      {
        bold: "Impersonacija nadređenih",
        text: "E-mailovi od 'direktora' ili 'CEO-a' koji traže hitnu akciju i tajnost su klasična BEC taktika. Verificirajte čak i ako izgleda legitimno.",
      },
      {
        bold: "Pristup podacima",
        text: "Ne dijelite interne dokumente, pristupne podatke ili informacije o sustavima bez verifikacije. 'Audit' ili 'compliance' zahtjevi mogu biti socijalni inženjering.",
      },
      {
        bold: "Prijavite sumnjive e-mailove",
        text: "Bolje prijaviti deset legitimnih e-mailova nego propustiti jedan Phishing. IT tim preferira provjeru nego incident.",
      },
    ],
    examples: [
      {
        bad: "CEO: 'Hitno uplati 15.000€ na ovaj račun. Objasnim kasnije. Ne govori nikome.'",
        good: "Nazovite CEO-a na poznati broj i potvrdite zahtjev",
      },
    ],
    detailedContent: `
### Najčešći BEC scenariji

1. **CEO Fraud** - Lažni e-mail od direktora
2. **Vendor Email Compromise** - Kompromitovani e-mail dobavljača
3. **W-2/Personal Data** - Zahtjev za lične podatke zaposlenika
4. **Real Estate** - Prijevara kod kupovine nekretnina
5. **Gift Card Scam** - Zahtjev za kupovinu poklon kartica

### Procedure zaštite

| Situacija | Procedura |
|-----------|-----------|
| Promjena bankovnih podataka | Verifikacija pozivom na poznati broj |
| Hitni transfer | Dvostupanjsko odobrenje |
| Zahtjev za podatke | Provjera s nadređenim |
| Sumnjivi e-mail | Prijava IT timu |
| Neuobičajeni privitak | Skeniranje prije otvaranja |

### Višeslojska obrana

1. **Ljudi**: Redovna edukacija, simulirane phishing vježbe
2. **Procesi**: Jasne procedure za financijske transakcije
3. **Tehnologija**: Email filtering, DMARC, sandbox analiza
    `,
  },
  {
    id: "2fa-security",
    icon: Lock,
    color: "#00BCD4",
    title: "2FA i Napredna Zaštita",
    description: "Vaš digitalni štit",
    content: `Dvostruka autentifikacija (2FA) dramatično povećava sigurnost dodavanjem drugog faktora uz lozinku. Međutim, nije sva 2FA jednaka. SMS kodovi mogu biti presretnuti (SIM swapping), TOTP aplikacije su bolje ali još uvijek ranjive na real-time Phishing. Hardware ključevi (FIDO2/WebAuthn) pružaju najviši nivo zaštite jer kriptografski verificiraju domenu.`,
    tips: [
      {
        bold: "Hijerarhija 2FA sigurnosti",
        text: "Od najslabije do najjače: SMS < E-mail < TOTP aplikacije (Google Authenticator) < Push notifikacije < Hardware ključevi (YubiKey). Koristite najjaču opciju koju servis podržava.",
      },
      {
        bold: "Phishing-resistant 2FA",
        text: "FIDO2 hardware ključevi su jedina 2FA otporna na Phishing jer provjeravaju domenu prije autentifikacije. Čak ni savršena Phishing stranica ne može zaobići ovu zaštitu.",
      },
      {
        bold: "Backup opcije",
        text: "Uvijek postavite backup metodu i sigurno spremite recovery kodove. Gubitak pristupa 2FA može značiti trajni gubitak računa.",
      },
      {
        bold: "Ne dijelite kodove",
        text: "NIKADA ne dijelite 2FA kodove ni s kim, uključujući 'tehničku podršku'. Legitimni servisi nikad ne traže vaše tokene.",
      },
    ],
    examples: [
      {
        bad: "'Molimo unesite 2FA kod koji ste primili kako bismo verificirali vaš identitet'",
        good: "Kodove unosite SAMO na službenim stranicama, nikad ih ne dijelite",
      },
    ],
    detailedContent: `
### Usporedba 2FA metoda

| Metoda | Sigurnost | Praktičnost | Otpornost na Phishing |
|--------|-----------|-------------|----------------------|
| SMS | Niska | Visoka | Niska |
| E-mail | Niska | Visoka | Niska |
| TOTP App | Srednja | Srednja | Srednja |
| Push | Srednja-Visoka | Visoka | Srednja |
| Hardware Key | Najviša | Srednja | Potpuna |

### Kako hardware ključevi rade

1. Registracija: Ključ generira jedinstveni par ključeva za tu domenu
2. Prijava: Server šalje challenge
3. Ključ provjerava domenu (anti-Phishing!)
4. Ako domena odgovara, potpisuje challenge
5. Server verificira potpis

**Ključna razlika**: Hardware ključ NEĆE potpisati challenge ako domena ne odgovara registriranoj - čak ni ako vi mislite da ste na pravoj stranici.

### Preporuke za implementaciju

- Kritični računi (e-mail, banka): Hardware ključ
- Poslovni računi: Minimalno TOTP, idealno hardware
- Lični računi: TOTP aplikacija
- Uvijek: Backup kodovi na sigurnom mjestu (trezor, ne cloud)
    `,
  },
  {
    id: "incident-response",
    icon: Shield,
    color: "#4CAF50",
    title: "Šta uraditi ako ste žrtva",
    description: "Koraci za oporavak",
    content: `Ako ste kliknuli Phishing link ili unijeli podatke na lažnoj stranici, brzina reakcije je ključna. Svaka minuta koju napadač ima pristup vašim računima omogućuje dodatnu štetu. Ne paničite, ali djelujte odmah i metodično. Čak i ako niste sigurni da li ste kompromitovani, bolje je reagovati nego čekati potvrdu.`,
    tips: [
      {
        bold: "Promjena lozinki",
        text: "Odmah promijenite lozinku kompromitovanog računa. Ako koristite istu lozinku drugdje (ne biste trebali!), promijenite i tamo. Počnite s e-mailom jer se koristi za reset drugih računa.",
      },
      {
        bold: "Provjera aktivnosti",
        text: "Pregledajte nedavnu aktivnost računa - prijave, poslane poruke, transakcije. Većina servisa ima 'Recent Activity' ili 'Security' sekciju u postavkama.",
      },
      {
        bold: "Obavijestite institucije",
        text: "Ako su kompromitovani finansijski podaci, odmah kontaktirajte banku za blokadu kartice. Za poslovne račune, obavijestite IT tim i nadređenog.",
      },
      {
        bold: "Dokumentirajte sve",
        text: "Sačuvajte Phishing e-mail (kao privitak, ne forward), screenshot lažne stranice, vremenske oznake. Ovo pomaže istrazi i potencijalnoj prijavi.",
      },
    ],
    examples: [
      {
        bad: "Ignorirajte incident i nadajte se da se ništa neće dogoditi",
        good: "Odmah promijenite lozinke, aktivirajte 2FA, obavijestite relevantne strane",
      },
    ],
    detailedContent: `
### Checklist za oporavak

#### Odmah (prvih 15 minuta)
- [ ] Promijenite lozinku kompromitovanog računa
- [ ] Odjavite sve sesije (većina servisa ima ovu opciju)
- [ ] Aktivirajte/pojačajte 2FA
- [ ] Provjerite recovery e-mail/telefon nije promijenjen

#### Kratkoročno (sljedećih sat vremena)
- [ ] Provjerite connected apps i revokajte sumnjive
- [ ] Pregledajte nedavne transakcije
- [ ] Promijenite lozinke na povezanim računima
- [ ] Obavijestite banku ako su financijski podaci izloženi

#### Dugoročno (sljedećih dana)
- [ ] Monitorirajte kreditno izvješće
- [ ] Postavite fraud alert kod banke
- [ ] Razmotrite zamrzavanje kredita
- [ ] Prijavite incident policiji ako je značajna šteta

### Prijava Phishinga

- **Google**: Proslijedite na phishing-report@google.com
- **Microsoft**: Koristite "Report phishing" u Outlooku
- **Nacionalni CERT**: Prijava prema državi (npr. cert.hr)
- **APWG**: reportphishing@apwg.org
    `,
  },
];

export default function LearnPage() {
  const [currentSection, setCurrentSection] = useState(0);
  const [showDetailedContent, setShowDetailedContent] = useState(false);
  const section = sections[currentSection];

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
      setShowDetailedContent(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
      setShowDetailedContent(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderMarkdown = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let inTable = false;
    let tableHeaders: string[] = [];
    let tableRows: string[][] = [];
    let inList = false;
    let listItems: string[] = [];
    let listType: "ul" | "ol" = "ul";

    const flushList = () => {
      if (listItems.length > 0) {
        if (listType === "ul") {
          elements.push(
            <ul
              key={`list-${elements.length}`}
              className="list-disc list-inside space-y-1 mb-4 text-google-text-primary"
            >
              {listItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>,
          );
        } else {
          elements.push(
            <ol
              key={`list-${elements.length}`}
              className="list-decimal list-inside space-y-1 mb-4 text-google-text-primary"
            >
              {listItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>,
          );
        }
        listItems = [];
        inList = false;
      }
    };

    const flushTable = () => {
      if (tableHeaders.length > 0) {
        elements.push(
          <div
            key={`table-${elements.length}`}
            className="overflow-x-auto mb-4"
          >
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  {tableHeaders.map((h, i) => (
                    <th
                      key={i}
                      className="border border-google-border px-3 py-2 text-left font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr
                    key={i}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="border border-google-border px-3 py-2"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
        tableHeaders = [];
        tableRows = [];
        inTable = false;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith("###")) {
        flushList();
        flushTable();
        elements.push(
          <h4
            key={`h4-${i}`}
            className="text-lg font-semibold text-google-text-primary mt-6 mb-3"
          >
            {line.replace(/^###\s*/, "")}
          </h4>,
        );
      } else if (line.startsWith("####")) {
        flushList();
        flushTable();
        elements.push(
          <h5
            key={`h5-${i}`}
            className="text-base font-semibold text-google-text-primary mt-4 mb-2"
          >
            {line.replace(/^####\s*/, "")}
          </h5>,
        );
      } else if (line.startsWith("|") && line.endsWith("|")) {
        flushList();
        const cells = line
          .split("|")
          .filter((c) => c.trim())
          .map((c) => c.trim());
        if (line.includes("---")) {
          continue;
        } else if (!inTable) {
          inTable = true;
          tableHeaders = cells;
        } else {
          tableRows.push(cells);
        }
      } else if (line.match(/^[-*]\s+\*\*(.+?)\*\*[:\s]*(.*)$/)) {
        flushTable();
        const match = line.match(/^[-*]\s+\*\*(.+?)\*\*[:\s]*(.*)$/);
        if (match) {
          if (!inList) inList = true;
          listType = "ul";
          listItems.push(`${match[1]}: ${match[2]}`);
        }
      } else if (line.match(/^[-*]\s+\[.\]\s+(.*)$/)) {
        flushTable();
        const match = line.match(/^[-*]\s+\[.\]\s+(.*)$/);
        if (match) {
          if (!inList) inList = true;
          listType = "ul";
          listItems.push(match[1]);
        }
      } else if (line.match(/^[-*]\s+(.+)$/)) {
        flushTable();
        const match = line.match(/^[-*]\s+(.+)$/);
        if (match) {
          if (!inList) inList = true;
          listType = "ul";
          listItems.push(match[1].replace(/\*\*(.+?)\*\*/g, "$1"));
        }
      } else if (line.match(/^\d+\.\s+\*\*(.+?)\*\*\s*[-–]\s*(.*)$/)) {
        flushTable();
        const match = line.match(/^\d+\.\s+\*\*(.+?)\*\*\s*[-–]\s*(.*)$/);
        if (match) {
          if (!inList) inList = true;
          listType = "ol";
          listItems.push(`${match[1]} - ${match[2]}`);
        }
      } else if (line.match(/^\d+\.\s+(.+)$/)) {
        flushTable();
        const match = line.match(/^\d+\.\s+(.+)$/);
        if (match) {
          if (!inList) inList = true;
          listType = "ol";
          listItems.push(match[1].replace(/\*\*(.+?)\*\*/g, "$1"));
        }
      } else if (line.trim() === "") {
        flushList();
        flushTable();
      } else if (line.startsWith("```")) {
        continue;
      } else if (line.trim()) {
        flushList();
        flushTable();
        const formatted = line
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(
            /`(.+?)`/g,
            "<code class='bg-gray-100 px-1 rounded text-sm'>$1</code>",
          );
        elements.push(
          <p
            key={`p-${i}`}
            className="text-google-text-primary mb-3"
            dangerouslySetInnerHTML={{ __html: formatted }}
          />,
        );
      }
    }

    flushList();
    flushTable();
    return elements;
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
                Na šta obratiti pažnju
              </h3>
              <ul className="space-y-3">
                {section.tips.map((tip, i) => (
                  <li key={i} className="flex gap-3">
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
              <div className="grid md:grid-cols-2 gap-4 mb-6">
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

            {/* Detailed Content Toggle */}
            {section.detailedContent && (
              <div className="border-t border-google-border pt-6">
                <button
                  onClick={() => setShowDetailedContent(!showDetailedContent)}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <span className="font-medium text-google-text-primary flex items-center gap-2">
                    <BookOpen
                      className="w-5 h-5"
                      style={{ color: section.color }}
                    />
                    {showDetailedContent
                      ? "Sakrij detalje"
                      : "Prikaži više detalja"}
                  </span>
                  <ChevronRight
                    className={`w-5 h-5 text-google-text-secondary transition-transform ${
                      showDetailedContent ? "rotate-90" : ""
                    }`}
                  />
                </button>

                {showDetailedContent && (
                  <div className="mt-4 p-6 bg-gray-50 rounded-lg border border-google-border animate-in fade-in slide-in-from-top-2 duration-300">
                    {renderMarkdown(section.detailedContent)}
                  </div>
                )}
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
