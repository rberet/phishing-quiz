-- Migration: Improved Quiz Questions
-- Description: Replace existing quiz questions with more challenging, realistic phishing scenarios
-- that don't give away answers through phrasing

-- First, clear existing questions
DELETE FROM quiz_questions;

-- Insert improved, challenging quiz questions
INSERT INTO quiz_questions (question_text, example_content, options, correct_answer, explanation, difficulty, category, order_number, is_phishing) VALUES

-- Question 1: Subtle typosquatting
(
  'Analizirajte ovaj e-mail i odredite njegovu autentičnost.',
  'Od: Netflix Podrška <support@netfIix-billing.com>
Predmet: Potvrda plaćanja

Poštovani korisniče,

Vaše mjesečno članstvo je uspješno obnovljeno. Iznos od 12.99€ bit će naplaćen s vaše kartice.

Ako niste autorizirali ovu transakciju, molimo prijavite se na vaš račun i provjerite povijest plaćanja:

https://www.netfIix-billing.com/account/payments

Hvala što koristite Netflix!

Netflix Tim za podršku',
  '["Phishing", "Legitimno"]',
  0,
  'Ovo je phishing. Domena "netfIix-billing.com" koristi veliko slovo "I" umjesto malog "l" u riječi Netflix (typosquatting). Legitimni Netflix koristi isključivo domenu netflix.com za svu komunikaciju. Također, službeni Netflix ne koristi poddomene poput "billing" u svojim e-mail adresama.',
  'hard',
  'email',
  1,
  true
),

-- Question 2: Legitimate email that looks suspicious
(
  'Pregledajte ovaj e-mail od banke.',
  'Od: PBZ Digital <no-reply@pbz.hr>
Predmet: Novo sigurnosno ažuriranje aplikacije

Poštovani,

Obavještavamo vas da smo ažurirali našu mobilnu aplikaciju PBZ mobile. Nova verzija uključuje poboljšane sigurnosne značajke.

Ažuriranje možete preuzeti putem App Store ili Google Play trgovine.

Za više informacija posjetite našu web stranicu www.pbz.hr ili nas kontaktirajte na telefon 0800 365 365.

S poštovanjem,
PBZ Digitalno bankarstvo',
  '["Phishing", "Legitimno"]',
  1,
  'Ovo je legitimna poruka. E-mail dolazi sa službene domene pbz.hr, ne sadrži nikakve linkove u tijelu poruke, upućuje korisnika na službene trgovine aplikacija i navodi službeni kontakt telefon. Također, ne stvara hitnost niti traži nikakve osobne podatke.',
  'medium',
  'email',
  2,
  false
),

-- Question 3: Sophisticated BEC attack
(
  'Primili ste ovaj e-mail od vašeg direktora.',
  'Od: Ivan Horvat <ivan.horvat.ceo@gmail.com>
Predmet: Hitno - povjerljivo

Bok,

Na sastanku sam i ne mogu razgovarati. Trebam da odmah kupiš 5 Google Play poklon kartica od po 100€ za klijente. Pošalji mi slike kodova čim budu gotove.

Naplatit ćemo ti troškove.

Hvala,
Ivan

Poslano s mog iPhonea',
  '["Phishing", "Legitimno"]',
  0,
  'Ovo je klasičan BEC (Business Email Compromise) napad poznat kao "gift card scam". Crvene zastavice: koristi Gmail umjesto službenog e-maila tvrtke, traži hitnu akciju bez mogućnosti verifikacije ("na sastanku sam"), zahtijeva poklon kartice (nepovratna vrijednost), i traži slanje kodova e-mailom. Uvijek verificirajte ovakve zahtjeve telefonskim pozivom na poznati broj.',
  'medium',
  'email',
  3,
  true
),

-- Question 4: Legitimate security alert
(
  'Primili ste ovu obavijest o sigurnosti.',
  'Od: Google <no-reply@accounts.google.com>
Predmet: Sigurnosno upozorenje za vaš Google račun

Otkrili smo novu prijavu na vaš Google račun.

Novi uređaj: Windows računalo
Lokacija: Zagreb, Hrvatska
Vrijeme: 12. siječnja 2026. u 14:32

Ako ste to bili vi, možete zanemariti ovu poruku.

Ako to niste bili vi, vaš račun je možda kompromitiran. Posjetite https://myaccount.google.com/security-checkup za pregled sigurnosti.

Google tim za sigurnost',
  '["Phishing", "Legitimno"]',
  1,
  'Ovo je legitimna sigurnosna obavijest od Googlea. Dolazi sa službene domene accounts.google.com, link vodi na pravu Google domenu (myaccount.google.com), ne traži unos lozinke direktno u e-mailu, i pruža konkretne informacije o prijavi bez stvaranja nepotrebne panike.',
  'hard',
  'email',
  4,
  false
),

-- Question 5: Subdomain manipulation
(
  'Provjerite ovaj e-mail o dostavi paketa.',
  'Od: DPD Hrvatska <obavijest@dpd.tracking-hr.com>
Predmet: Vaš paket čeka na isporuci

Poštovani,

Vaš paket br. HR-2024-8834521 stigao je u naše skladište. Zbog carinskih pristojbi potrebno je platiti iznos od 4.99€ prije isporuke.

Molimo izvršite plaćanje putem sljedećeg linka:
https://dpd.tracking-hr.com/pay/HR-2024-8834521

Plaćanje je potrebno izvršiti u roku od 48 sati ili će paket biti vraćen pošiljatelju.

DPD Hrvatska',
  '["Phishing", "Legitimno"]',
  0,
  'Ovo je phishing koji koristi manipulaciju poddomenama. Stvarna domena je "tracking-hr.com", a "dpd" je samo poddomena koju napadač kontrolira. Legitimna DPD domena je dpd.hr ili dpd.com. Dodatno, kurirske službe rijetko traže plaćanje carinske pristojbe putem e-mail linka.',
  'hard',
  'email',
  5,
  true
),

-- Question 6: Well-crafted legitimate newsletter
(
  'Analizirajte ovaj promotivni e-mail.',
  'Od: Konzum <newsletter@email.konzum.hr>
Predmet: Tjedna akcija - do 30% popusta

Poštovani kupče,

Ovaj tjedan u Konzumu vas očekuju fantastični popusti!

- Mlijeko Dukat 1L - 1.29€ (redovna cijena 1.69€)
- Kruh pšenični 500g - 0.99€
- Banane 1kg - 1.49€

Pogledajte cijeli katalog na www.konzum.hr/akcije

Za odjavu s liste primatelja, kliknite ovdje.

Konzum d.d., Marijana Čavića 1a, Zagreb
OIB: 29955634590',
  '["Phishing", "Legitimno"]',
  1,
  'Ovo je legitiman promotivni e-mail. Dolazi s prepoznatljive poddomene email.konzum.hr, sadrži stvarne kontakt podatke tvrtke uključujući OIB, nudi opciju odjave, i linkovi vode na službenu web stranicu konzum.hr. Newsletter ne traži nikakve osobne podatke ili akciju osim pregleda ponude.',
  'easy',
  'email',
  6,
  false
),

-- Question 7: Sophisticated credential harvesting
(
  'IT odjel vam je poslao ovu obavijest.',
  'Od: IT Helpdesk <it-support@firma-hr.com>
Predmet: Obavezno: Ponovna verifikacija Office 365 računa

Poštovani zaposlenici,

Zbog nadogradnje sustava, svi zaposlenici moraju ponovno verificirati svoje Office 365 račune do kraja radnog dana.

Molimo prijavite se na portal za verifikaciju:
https://microsoft365-verify.firma-hr.com/login

Unesite svoje korisničko ime i lozinku za verifikaciju.

Zaposlenici koji ne izvrše verifikaciju izgubiti će pristup e-mailu.

IT Podrška',
  '["Phishing", "Legitimno"]',
  0,
  'Ovo je phishing napad usmjeren na krađu poslovnih kredencijala. Crvene zastavice: domena "firma-hr.com" nije microsoft.com, legitimna Microsoft verifikacija nikada ne traži unos lozinke putem e-mail linka, stvara lažnu hitnost ("do kraja radnog dana"), i prijeti gubitkom pristupa. Microsoft autentifikacija uvijek koristi login.microsoftonline.com.',
  'medium',
  'email',
  7,
  true
),

-- Question 8: Legitimate password reset
(
  'Zatražili ste promjenu lozinke i primili ovaj e-mail.',
  'Od: GitHub <noreply@github.com>
Predmet: [GitHub] Please reset your password

Hi korisnik123,

We received a request to reset the password for your GitHub account.

Click the link below to reset your password:
https://github.com/password_reset/a8f3b2c1d4e5f6g7h8i9j0

This link will expire in 24 hours.

If you didn''t request this password reset, you can ignore this email. Your password will remain unchanged.

Thanks,
The GitHub Team',
  '["Phishing", "Legitimno"]',
  1,
  'Ovo je legitimna poruka za resetiranje lozinke. Dolazi sa službene domene github.com, link vodi na pravu GitHub domenu, koristi vaše korisničko ime, jasno navodi da možete ignorirati poruku ako niste vi zatražili reset, i ima vremensko ograničenje linka. Ključno: vi ste sami zatražili promjenu lozinke.',
  'medium',
  'email',
  8,
  false
),

-- Question 9: SMS phishing scenario
(
  'Primili ste ovu SMS poruku.',
  'Od: +385 91 234 5678

PBZBANK: Uocena sumnjiva aktivnost na vasem racunu. Racun ce biti blokiran za 2 sata. Verificirajte odmah: https://pbz-secure.info/verify',
  '["Phishing", "Legitimno"]',
  0,
  'Ovo je smishing (SMS phishing). Crvene zastavice: poruka dolazi s nepoznatog mobilnog broja umjesto kratkog broja banke, koristi lažnu domenu pbz-secure.info umjesto službene pbz.hr, stvara ekstremnu hitnost, i traži klik na link. Banke nikada ne šalju ovakve poruke s običnih mobilnih brojeva niti koriste skraćene linkove.',
  'easy',
  'email',
  9,
  true
),

-- Question 10: Realistic invoice phishing
(
  'Primili ste ovaj e-mail s fakturom.',
  'Od: Accounting <racunovodstvo@kompanija-partner.hr>
Predmet: Faktura #INV-2024-0892 - dospijeva 15.01.

Poštovani,

U prilogu se nalazi faktura za usluge prema ugovoru. Molimo izvršite plaćanje do datuma dospijeća.

Faktura: INV-2024-0892
Iznos: 2.450,00 EUR
Dospijeće: 15.01.2026.

VAŽNO: Promijenili smo bankovne podatke. Novi IBAN za plaćanje nalazi se na fakturi u prilogu.

Za pitanja kontaktirajte nas na ovaj e-mail.

Srdačan pozdrav,
Odjel računovodstva',
  '["Phishing", "Legitimno"]',
  0,
  'Ovo je tipičan phishing napad s lažnom fakturom (invoice scam). Najveća crvena zastavica je "promijenili smo bankovne podatke" - česta taktika prijevare. Legitimni dobavljači rijetko mijenjaju bankovne podatke, a kada to rade, to se verificira telefonski. Dodatno, opća domena i nedostatak specifičnih kontakt informacija ukazuju na prijevaru.',
  'hard',
  'email',
  10,
  true
),

-- Question 11: Legitimate shipping notification
(
  'Naručili ste proizvod online i primili ovu obavijest.',
  'Od: GLS Croatia <noreply@gls-croatia.com>
Predmet: Vaša pošiljka je na putu - 123456789HR

Poštovani,

Vaša pošiljka s brojem praćenja 123456789HR je preuzeta od pošiljatelja i na putu je prema vama.

Očekivana dostava: 13. - 14. siječnja 2026.
Status: U tranzitu

Pratite svoju pošiljku na: https://gls-group.eu/HR/hr/pracenje-posiljke

Napomena: Ne trebate klikati na link. Status možete provjeriti unosom broja praćenja direktno na našoj web stranici.

GLS Croatia',
  '["Phishing", "Legitimno"]',
  1,
  'Ovo je legitimna obavijest o dostavi. Domena gls-croatia.com je službena, link vodi na pravu GLS stranicu (gls-group.eu), ne traži plaćanje ni osobne podatke, i čak napominje da možete status provjeriti direktno na web stranici bez klikanja na link. Dobili ste ovu obavijest jer ste stvarno naručili proizvod.',
  'medium',
  'email',
  11,
  false
),

-- Question 12: Fake HR/Payroll email
(
  'Primili ste ovaj e-mail od HR odjela.',
  'Od: HR Portal <hr-admin@employee-portal-hr.net>
Predmet: Ažuriranje podataka za isplatu plaće - HITNO

Dragi zaposlenici,

Zbog promjene sustava obrade plaća, svi zaposlenici moraju ažurirati svoje bankovne podatke i OIB u novom HR portalu.

Kliknite ovdje za pristup portalu: https://employee-portal-hr.net/update

Rok: 48 sati

Zaposlenici koji ne ažuriraju podatke možda neće primiti plaću na vrijeme.

HR Odjel',
  '["Phishing", "Legitimno"]',
  0,
  'Ovo je phishing koji cilja osjetljive osobne i financijske podatke. Crvene zastavice: generička domena koja nije povezana s vašom tvrtkom, hitnost s prijetnjom ("neće primiti plaću"), traži bankovne podatke i OIB putem linka, i koristi kratki rok. HR odjel vaše tvrtke koristio bi službenu e-mail adresu i nikada ne bi tražio ažuriranje bankovnih podataka putem e-mail linka.',
  'medium',
  'email',
  12,
  true
),

-- Question 13: Social engineering via LinkedIn style
(
  'Primili ste ovu poruku na poslovnoj mreži.',
  'Od: Marija Novak (HR Manager @ Tech Solutions d.o.o.)

Poštovani,

Pregledala sam vaš profil i impresionirana sam vašim iskustvom. Imamo otvorenu poziciju Senior Developera s plaćom od 5.000-7.000€ koja bi vam savršeno odgovarala.

Za više informacija o poziciji, molimo ispunite kratki formular s vašim podacima:
https://tech-solutions-careers.com/apply/senior-dev

Pozicija će biti zatvorena za 3 dana.

Srdačan pozdrav,
Marija Novak
HR Manager',
  '["Phishing", "Legitimno"]',
  0,
  'Ovo je phishing koji koristi lažne poslovne prilike. Crvene zastavice: pretjerano atraktivna ponuda bez prethodnog kontakta, domena tech-solutions-careers.com nije službena domena tvrtke, stvaranje hitnosti ("3 dana"), i formular koji traži osobne podatke. Legitimni recruiteri prvo uspostave kontakt kroz platformu prije dijeljenja eksternih linkova.',
  'hard',
  'social',
  13,
  true
),

-- Question 14: Legitimate 2FA notification
(
  'Primili ste ovu obavijest nakon prijave.',
  'Od: Microsoft <msa@communication.microsoft.com>
Predmet: Microsoft account security code

Your security code is: 482951

This code will expire in 5 minutes.

If you didn''t request this code, someone might be trying to access your account. We recommend you change your password at account.microsoft.com.

The Microsoft account team',
  '["Phishing", "Legitimno"]',
  1,
  'Ovo je legitimna 2FA obavijest. Dolazi sa službene Microsoft domene, sadrži kod koji ste sami zatražili prilikom prijave, ima jasno vremensko ograničenje, i upozorava što učiniti ako niste vi zatražili kod. Ključno: nikada ne dijelite ovaj kod s drugima - legitimni servisi vas nikada neće tražiti da im pošaljete vaš 2FA kod.',
  'easy',
  'email',
  14,
  false
),

-- Question 15: Fake antivirus warning
(
  'Ova poruka se pojavila tijekom pregledavanja interneta.',
  'Od: Windows Defender Security Alert

⚠️ UPOZORENJE: VAŠ RAČUNALO JE ZARAŽENO!

Detektirali smo 3 virusa na vašem računalu:
- Trojan.Win32.Generic
- Spyware.Keylogger  
- Ransomware.Crypto

Vaši podaci su u opasnosti! Bankovni podaci mogu biti ukradeni.

NAZOVITE ODMAH: 01 234 5678
Naši tehničari će vam pomoći ukloniti virus.

[SKENIRAJ SADA] [NAZOVI PODRŠKU]

Microsoft Security Team',
  '["Phishing", "Legitimno"]',
  0,
  'Ovo je klasična "tech support" prijevara. Crvene zastavice: legitiman Windows Defender ne prikazuje ovakve popup-ove u pregledniku, ne navodi telefonske brojeve za poziv, stvara ekstremnu paniku, i Microsoft nikada ne prikazuje upozorenja s naslovima poput "VAŠ RAČUNALO JE ZARAŽENO". Ovo je pokušaj da vas natjeraju da nazovete broj gdje će vam naplatiti lažne usluge ili instalirati malware.',
  'easy',
  'message',
  15,
  true
);
