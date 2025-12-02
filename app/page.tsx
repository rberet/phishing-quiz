'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Brain, Award, Lock, Mail, Link as LinkIcon, MessageSquare, Phone, Users, ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-5 shadow-xl">
            <Shield className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-3xl font-normal tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl md:text-5xl">
            Kviz o phishing napadima
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-400 px-2">
            Testirajte svoju sposobnost prepoznavanja phishing napada i naučite kako se zaštititi od online prijetnji
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="group border-0 bg-white/60 shadow-lg backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl dark:bg-slate-900/60">
            <CardHeader className="space-y-4">
              <div className="rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-3 w-fit transition-all duration-300 group-hover:from-blue-500/30 group-hover:to-cyan-500/30">
                <Brain className="h-7 w-7 text-blue-600 dark:text-blue-400 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-lg font-normal text-gray-900 dark:text-gray-100">15 stvarnih scenarija</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  Vježbajte prepoznavanje phishing napada u e-mailovima, URL-ovima, porukama i više
                </CardDescription>
              </div>
            </CardHeader>
          </Card>

          <Card className="group border-0 bg-white/60 shadow-lg backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl dark:bg-slate-900/60">
            <CardHeader className="space-y-4">
              <div className="rounded-xl bg-gradient-to-br from-emerald-500/20 to-green-500/20 p-3 w-fit transition-all duration-300 group-hover:from-emerald-500/30 group-hover:to-green-500/30">
                <Award className="h-7 w-7 text-emerald-600 dark:text-emerald-400 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-lg font-normal text-gray-900 dark:text-gray-100">Trenutne povratne informacije</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  Učite iz detaljnih objašnjenja nakon svakog pitanja kako biste poboljšali svoju svijest
                </CardDescription>
              </div>
            </CardHeader>
          </Card>

          <Card className="group border-0 bg-white/60 shadow-lg backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl dark:bg-slate-900/60">
            <CardHeader className="space-y-4">
              <div className="rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 p-3 w-fit transition-all duration-300 group-hover:from-purple-500/30 group-hover:to-violet-500/30">
                <Lock className="h-7 w-7 text-purple-600 dark:text-purple-400 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-lg font-normal text-gray-900 dark:text-gray-100">Pratite svoj napredak</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400">
                  Pogledajte svoj rezultat i identificirajte područja gdje možete poboljšati svoje znanje o sigurnosti
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* What You'll Learn Section */}
        <Card className="border-0 bg-white/60 shadow-xl backdrop-blur-xl dark:bg-slate-900/60">
          <CardHeader className="pb-2 text-center">
            <CardTitle className="text-xl font-normal text-gray-900 dark:text-gray-100">Što ćete naučiti</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Ovaj kviz pokriva različite vrste phishing napada</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Mail, color: 'blue', title: 'Email Phishing', desc: 'Prepoznajte sumnjive e-mailove i lažne adrese pošiljatelja' },
                { icon: LinkIcon, color: 'emerald', title: 'Lažni URL-ovi', desc: 'Identificirajte lažne URL-ove i pokušaje typosquattinga' },
                { icon: MessageSquare, color: 'purple', title: 'SMS Prevare', desc: 'Uočite smishing pokušaje i zlonamjerne linkove' },
                { icon: Phone, color: 'red', title: 'Telefonske prevare', desc: 'Prepoznajte napade socijalnog inženjeringa putem telefona' },
                { icon: Users, color: 'amber', title: 'Prevare na društvenim mrežama', desc: 'Identificirajte lažne profile i zlonamjerne poruke' },
                { icon: Lock, color: 'cyan', title: 'Sigurnosne prakse', desc: 'Naučite kako provjeriti zahtjeve i ostati sigurni' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white/50 p-4 backdrop-blur-sm transition-all duration-200 hover:bg-white/80 dark:border-gray-800 dark:bg-gray-800/50 dark:hover:bg-gray-800/80">
                  <div className={`rounded-lg bg-gradient-to-br from-${item.color}-500/20 to-${item.color}-600/20 p-2`}>
                    <item.icon className={`h-5 w-5 text-${item.color}-600 dark:text-${item.color}-400`} />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="font-normal text-gray-900 dark:text-gray-100">{item.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center space-y-6">
          <Link href="/quiz" className="group inline-block w-full sm:w-auto px-4 sm:px-0">
            <div className="inline-flex items-center justify-center w-full sm:w-auto gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 sm:px-8 py-4 text-base sm:text-lg font-normal text-white shadow-lg transition-all duration-200 hover:from-blue-500 hover:to-blue-400 hover:shadow-xl">
              Započni kviz
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </Link>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link href="/learn" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 border-indigo-200 bg-indigo-50/70 text-indigo-600 font-normal backdrop-blur-sm transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-100 hover:shadow-md dark:border-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400 dark:hover:border-indigo-700 dark:hover:bg-indigo-900/40">
                <BookOpen className="h-5 w-5" />
                Nauči više
              </Button>
            </Link>
            <Link href="/leaderboard" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
                Ljestvica rezultata
              </Button>
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link href="/admin" className="w-full sm:w-auto">
              <Button variant="ghost" size="sm" className="w-full sm:w-auto text-gray-500 hover:text-gray-700 font-normal dark:text-gray-400 dark:hover:text-gray-200">
                Administracija
              </Button>
            </Link>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Nije potrebna registracija • Traje oko 10-15 minuta</p>
        </div>
      </div>
    </div>
  );
}
