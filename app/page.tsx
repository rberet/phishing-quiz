'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Brain, Award, Lock, Mail, Link as LinkIcon, MessageSquare, Phone, Users } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 mb-6 shadow-lg">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-4">Phishing Awareness Quiz</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Test your ability to identify phishing attempts and learn how to protect yourself from online threats
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="border-2 hover:border-blue-300 transition-all shadow-md">
            <CardHeader>
              <Brain className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>15 Real-World Scenarios</CardTitle>
              <CardDescription>
                Practice identifying phishing attempts in emails, URLs, messages, and more
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-green-300 transition-all shadow-md">
            <CardHeader>
              <Award className="w-10 h-10 text-green-600 mb-2" />
              <CardTitle>Instant Feedback</CardTitle>
              <CardDescription>
                Learn from detailed explanations after each question to improve your awareness
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-purple-300 transition-all shadow-md">
            <CardHeader>
              <Lock className="w-10 h-10 text-purple-600 mb-2" />
              <CardTitle>Track Your Progress</CardTitle>
              <CardDescription>
                See your score and identify areas where you can improve your security knowledge
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <Card className="shadow-xl border-2">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">What You'll Learn</CardTitle>
              <CardDescription>This quiz covers various types of phishing attacks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <Mail className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">Email Phishing</h3>
                    <p className="text-sm text-slate-600">Recognize suspicious emails and fake sender addresses</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <LinkIcon className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">URL Spoofing</h3>
                    <p className="text-sm text-slate-600">Identify fake URLs and typosquatting attempts</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <MessageSquare className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">SMS/Text Scams</h3>
                    <p className="text-sm text-slate-600">Spot smishing attempts and malicious links</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <Phone className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">Vishing Calls</h3>
                    <p className="text-sm text-slate-600">Recognize phone-based social engineering attacks</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <Users className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">Social Media Scams</h3>
                    <p className="text-sm text-slate-600">Identify fake profiles and malicious messages</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <Lock className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900">Security Best Practices</h3>
                    <p className="text-sm text-slate-600">Learn how to verify requests and stay safe</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center space-y-4">
          <Button asChild size="lg" className="text-lg px-8 py-6 shadow-lg">
            <Link href="/quiz">Start Quiz</Link>
          </Button>
          <div className="flex items-center justify-center gap-4">
            <Button asChild variant="outline" size="lg">
              <Link href="/admin">Admin Panel</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/leaderboard">View Leaderboard</Link>
            </Button>
          </div>
          <p className="text-sm text-slate-500">No signup required • Takes about 10-15 minutes</p>
        </div>
      </div>
    </div>
  );
}
