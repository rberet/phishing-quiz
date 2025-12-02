'use client';

import { useState, useEffect } from 'react';
import { supabase, QuizQuestion, QuizAttempt } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Shield, Plus, Edit, Trash2, Save, X, Home, FileQuestion, Trophy, Clock, User, Lock, LogOut } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

const difficultyLabels: Record<string, string> = {
  easy: 'Lagano',
  medium: 'Srednje',
  hard: 'Teško'
};

const categoryLabels: Record<string, string> = {
  email: 'E-mail',
  url: 'URL',
  message: 'Poruka',
  social: 'Društvene mreže',
  phone: 'Telefon'
};

const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

export default function AdminPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [attemptsLoading, setAttemptsLoading] = useState(true);
  const [editingQuestion, setEditingQuestion] = useState<QuizQuestion | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'questions' | 'results'>('questions');
  
  // Login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [formData, setFormData] = useState({
    question_text: '',
    example_content: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    correct_answer: 0,
    explanation: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    category: 'email' as 'email' | 'url' | 'message' | 'social' | 'phone',
    order_number: 1
  });

  useEffect(() => {
    // Check if already logged in from session
    const session = sessionStorage.getItem('adminLoggedIn');
    if (session === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      loadQuestions();
      loadAttempts();
    }
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      sessionStorage.setItem('adminLoggedIn', 'true');
      setLoginError('');
    } else {
      setLoginError('Pogrešno korisničko ime ili lozinka');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('adminLoggedIn');
    setUsername('');
    setPassword('');
  };

  const loadAttempts = async () => {
    const { data, error } = await supabase
      .from('quiz_attempts')
      .select('*')
      .order('completed_at', { ascending: false });

    if (error) {
      console.error('Greška pri učitavanju rezultata:', error);
    } else if (data) {
      setAttempts(data);
    }
    setAttemptsLoading(false);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const handleDeleteAttempt = async (id: string) => {
    if (!confirm('Jeste li sigurni da želite obrisati ovaj rezultat?')) return;

    const { error } = await supabase
      .from('quiz_attempts')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Greška pri brisanju rezultata');
      console.error('Greška pri brisanju rezultata:', error);
    } else {
      toast.success('Rezultat uspješno obrisan');
      loadAttempts();
    }
  };

  const handleDeleteAllAttempts = async () => {
    if (!confirm('Jeste li sigurni da želite obrisati SVE rezultate? Ova akcija se ne može poništiti!')) return;

    const { error } = await supabase
      .from('quiz_attempts')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all

    if (error) {
      toast.error('Greška pri brisanju rezultata');
      console.error('Greška pri brisanju rezultata:', error);
    } else {
      toast.success('Svi rezultati uspješno obrisani');
      loadAttempts();
    }
  };

  const loadQuestions = async () => {
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('*')
      .order('order_number');

    if (error) {
      toast.error('Greška pri učitavanju pitanja');
      console.error('Greška pri učitavanju pitanja:', error);
    } else if (data) {
      setQuestions(data);
    }
    setLoading(false);
  };

  const resetForm = () => {
    setFormData({
      question_text: '',
      example_content: '',
      option1: '',
      option2: '',
      option3: '',
      option4: '',
      correct_answer: 0,
      explanation: '',
      difficulty: 'medium',
      category: 'email',
      order_number: questions.length + 1
    });
    setEditingQuestion(null);
  };

  const handleEdit = (question: QuizQuestion) => {
    const options = question.options as unknown as string[];
    setFormData({
      question_text: question.question_text,
      example_content: question.example_content,
      option1: options[0] || '',
      option2: options[1] || '',
      option3: options[2] || '',
      option4: options[3] || '',
      correct_answer: question.correct_answer,
      explanation: question.explanation,
      difficulty: question.difficulty,
      category: question.category,
      order_number: question.order_number
    });
    setEditingQuestion(question);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Jeste li sigurni da želite obrisati ovo pitanje?')) return;

    const { error } = await supabase
      .from('quiz_questions')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Greška pri brisanju pitanja');
      console.error('Greška pri brisanju pitanja:', error);
    } else {
      toast.success('Pitanje uspješno obrisano');
      loadQuestions();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const options = [formData.option1, formData.option2, formData.option3, formData.option4].filter(o => o.trim());

    if (options.length < 2) {
      toast.error('Molimo unesite barem 2 opcije');
      return;
    }

    const questionData = {
      question_text: formData.question_text,
      example_content: formData.example_content,
      options: JSON.stringify(options),
      correct_answer: formData.correct_answer,
      explanation: formData.explanation,
      difficulty: formData.difficulty,
      category: formData.category,
      order_number: formData.order_number,
      updated_at: new Date().toISOString()
    };

    if (editingQuestion) {
      const { error } = await supabase
        .from('quiz_questions')
        .update(questionData)
        .eq('id', editingQuestion.id);

      if (error) {
        toast.error('Greška pri ažuriranju pitanja');
        console.error('Greška pri ažuriranju pitanja:', error);
      } else {
        toast.success('Pitanje uspješno ažurirano');
        setIsDialogOpen(false);
        resetForm();
        loadQuestions();
      }
    } else {
      const { error } = await supabase
        .from('quiz_questions')
        .insert(questionData);

      if (error) {
        toast.error('Greška pri kreiranju pitanja');
        console.error('Greška pri kreiranju pitanja:', error);
      } else {
        toast.success('Pitanje uspješno kreirano');
        setIsDialogOpen(false);
        resetForm();
        loadQuestions();
      }
    }
  };

  // Login form
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md border-0 bg-white/60 shadow-xl backdrop-blur-xl dark:bg-slate-900/60">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-4 shadow-lg">
              <Lock className="h-10 w-10 text-white" />
            </div>
            <CardTitle className="text-2xl font-normal text-gray-900 dark:text-gray-100">Admin prijava</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Unesite svoje podatke za pristup</CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4 p-6">
              {loginError && (
                <div className="rounded-lg bg-red-500/10 border border-red-200/50 dark:border-red-800/50 p-3 text-sm text-red-600 dark:text-red-400">
                  {loginError}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="username" className="text-gray-700 dark:text-gray-300">Korisničko ime</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Unesite korisničko ime"
                  className="border-gray-200 bg-white/70 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/70"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">Lozinka</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Unesite lozinku"
                  className="border-gray-200 bg-white/70 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/70"
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex gap-3 p-6 pt-0">
              <Link href="/" className="flex-1">
                <Button type="button" variant="outline" className="w-full gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
                  <Home className="h-4 w-4" />
                  Početna
                </Button>
              </Link>
              <Button type="submit" className="flex-1 gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-blue-500 hover:to-blue-400">
                <Lock className="h-4 w-4" />
                Prijava
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-2.5">
              <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="space-y-0.5">
              <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-gray-900 dark:text-gray-100">Administracija</h1>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Upravljanje pitanjima i sadržajem kviza</p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button onClick={handleLogout} variant="outline" size="sm" className="flex-1 sm:flex-none gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Odjava</span>
            </Button>
            <Link href="/" className="flex-1 sm:flex-none">
              <Button variant="outline" size="sm" className="w-full gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">Početna</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2">
          <Button
            variant={activeTab === 'questions' ? 'default' : 'outline'}
            onClick={() => setActiveTab('questions')}
            size="sm"
            className={activeTab === 'questions' 
              ? 'flex-1 sm:flex-none gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm'
              : 'flex-1 sm:flex-none gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/70'
            }
          >
            <FileQuestion className="h-4 w-4" />
            <span className="hidden sm:inline">Pitanja</span> ({questions.length})
          </Button>
          <Button
            variant={activeTab === 'results' ? 'default' : 'outline'}
            onClick={() => setActiveTab('results')}
            size="sm"
            className={activeTab === 'results'
              ? 'flex-1 sm:flex-none gap-2 border-0 bg-gradient-to-r from-amber-500 to-orange-500 font-normal text-white shadow-sm'
              : 'flex-1 sm:flex-none gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/70'
            }
          >
            <Trophy className="h-4 w-4" />
            <span className="hidden sm:inline">Rezultati</span> ({attempts.length})
          </Button>
        </div>

        {/* Questions Card */}
        {activeTab === 'questions' && (
        <Card className="border-0 bg-white/60 shadow-xl backdrop-blur-xl dark:bg-slate-900/60 overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-3 text-base sm:text-lg font-normal text-gray-900 dark:text-gray-100">
                  <div className="rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 p-2">
                    <FileQuestion className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  Pitanja kviza
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400 mt-1">Ukupno pitanja: {questions.length}</CardDescription>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={resetForm} size="sm" className="w-full sm:w-auto gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-blue-500 hover:to-blue-400">
                    <Plus className="h-4 w-4" />
                    Dodaj pitanje
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[95vw] sm:max-w-3xl max-h-[90vh] overflow-y-auto border-0 bg-white/95 backdrop-blur-xl dark:bg-gray-900/95">
                  <DialogHeader>
                    <DialogTitle className="text-lg font-normal text-gray-900 dark:text-gray-100">
                      {editingQuestion ? 'Uredi pitanje' : 'Dodaj novo pitanje'}
                    </DialogTitle>
                    <DialogDescription className="text-gray-600 dark:text-gray-400">
                      {editingQuestion ? 'Ažurirajte detalje pitanja ispod' : 'Kreirajte novo pitanje za kviz'}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="question_text">Tekst pitanja</Label>
                      <Input
                        id="question_text"
                        value={formData.question_text}
                        onChange={(e) => setFormData({ ...formData, question_text: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="example_content">Primjer sadržaja</Label>
                      <Textarea
                        id="example_content"
                        value={formData.example_content}
                        onChange={(e) => setFormData({ ...formData, example_content: e.target.value })}
                        rows={6}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="option1">Opcija 1</Label>
                        <Input
                          id="option1"
                          value={formData.option1}
                          onChange={(e) => setFormData({ ...formData, option1: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="option2">Opcija 2</Label>
                        <Input
                          id="option2"
                          value={formData.option2}
                          onChange={(e) => setFormData({ ...formData, option2: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="option3">Opcija 3</Label>
                        <Input
                          id="option3"
                          value={formData.option3}
                          onChange={(e) => setFormData({ ...formData, option3: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="option4">Opcija 4</Label>
                        <Input
                          id="option4"
                          value={formData.option4}
                          onChange={(e) => setFormData({ ...formData, option4: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="correct_answer">Točan odgovor (0-3)</Label>
                      <Input
                        id="correct_answer"
                        type="number"
                        min="0"
                        max="3"
                        value={formData.correct_answer}
                        onChange={(e) => setFormData({ ...formData, correct_answer: parseInt(e.target.value) })}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="explanation">Objašnjenje</Label>
                      <Textarea
                        id="explanation"
                        value={formData.explanation}
                        onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                        rows={4}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="difficulty">Težina</Label>
                        <Select value={formData.difficulty} onValueChange={(value: any) => setFormData({ ...formData, difficulty: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="easy">Lagano</SelectItem>
                            <SelectItem value="medium">Srednje</SelectItem>
                            <SelectItem value="hard">Teško</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="category">Kategorija</Label>
                        <Select value={formData.category} onValueChange={(value: any) => setFormData({ ...formData, category: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">E-mail</SelectItem>
                            <SelectItem value="url">URL</SelectItem>
                            <SelectItem value="message">Poruka</SelectItem>
                            <SelectItem value="social">Društvene mreže</SelectItem>
                            <SelectItem value="phone">Telefon</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="order_number">Redni broj</Label>
                        <Input
                          id="order_number"
                          type="number"
                          min="1"
                          value={formData.order_number}
                          onChange={(e) => setFormData({ ...formData, order_number: parseInt(e.target.value) })}
                          required
                        />
                      </div>
                    </div>

                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="gap-2 border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
                        <X className="h-4 w-4" />
                        Odustani
                      </Button>
                      <Button type="submit" className="gap-2 border-0 bg-gradient-to-r from-blue-600 to-blue-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-blue-500 hover:to-blue-400">
                        <Save className="h-4 w-4" />
                        {editingQuestion ? 'Ažuriraj' : 'Kreiraj'}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {loading ? (
              <div className="flex h-32 items-center justify-center">
                <div className="space-y-3 text-center">
                  <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-600" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">Učitavanje pitanja...</p>
                </div>
              </div>
            ) : questions.length === 0 ? (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 p-4 w-fit">
                  <FileQuestion className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <p className="font-normal text-gray-900 dark:text-gray-100">Još nema pitanja</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Dodajte svoje prvo pitanje!</p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white/50 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-800/50">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-100 dark:border-gray-800">
                      <TableHead className="w-12 text-gray-600 dark:text-gray-400">#</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400">Pitanje</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400">Kategorija</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400">Težina</TableHead>
                      <TableHead className="text-right text-gray-600 dark:text-gray-400">Akcije</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {questions.map((question) => (
                      <TableRow key={question.id} className="border-gray-100 dark:border-gray-800">
                        <TableCell className="font-normal text-gray-900 dark:text-gray-100">{question.order_number}</TableCell>
                        <TableCell className="max-w-md truncate text-gray-900 dark:text-gray-100">{question.question_text}</TableCell>
                        <TableCell>
                          <span className="border-0 px-2.5 py-1 rounded-full text-xs font-normal shadow-sm bg-gradient-to-r from-blue-600 to-blue-500 text-white">
                            {categoryLabels[question.category] || question.category}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`border-0 px-2.5 py-1 rounded-full text-xs font-normal shadow-sm ${
                            question.difficulty === 'easy' ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white' :
                            question.difficulty === 'medium' ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white' :
                            'bg-gradient-to-r from-red-500 to-rose-500 text-white'
                          }`}>
                            {difficultyLabels[question.difficulty] || question.difficulty}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleEdit(question)} className="border-gray-200 bg-white/70 font-normal backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-800/70 dark:hover:border-gray-600 dark:hover:bg-gray-800">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" onClick={() => handleDelete(question.id)} className="border-0 bg-gradient-to-r from-red-600 to-red-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-red-500 hover:to-red-400">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
        )}

        {/* Results Card */}
        {activeTab === 'results' && (
        <Card className="border-0 bg-white/60 shadow-xl backdrop-blur-xl dark:bg-slate-900/60 overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-3 text-base sm:text-lg font-normal text-gray-900 dark:text-gray-100">
                  <div className="rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 p-2">
                    <Trophy className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  Rezultati sudionika
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400 mt-1">Ukupno pokušaja: {attempts.length}</CardDescription>
              </div>
              {attempts.length > 0 && (
                <Button 
                  onClick={handleDeleteAllAttempts}
                  variant="outline"
                  size="sm"
                  className="w-full sm:w-auto gap-2 border-red-200 bg-red-50/70 font-normal text-red-600 backdrop-blur-sm transition-all duration-200 hover:border-red-300 hover:bg-red-100 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:border-red-700 dark:hover:bg-red-900/40"
                >
                  <Trash2 className="h-4 w-4" />
                  Obriši sve
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-4 sm:p-6">
            {attemptsLoading ? (
              <div className="flex h-32 items-center justify-center">
                <div className="space-y-3 text-center">
                  <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-600" />
                  <p className="text-sm text-gray-600 dark:text-gray-400">Učitavanje rezultata...</p>
                </div>
              </div>
            ) : attempts.length === 0 ? (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 p-4 w-fit">
                  <Trophy className="h-8 w-8 text-amber-600 dark:text-amber-400" />
                </div>
                <p className="font-normal text-gray-900 dark:text-gray-100">Još nema rezultata</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Čekaju se prvi sudionici!</p>
              </div>
            ) : (
              <div className="-mx-4 sm:mx-0 overflow-x-auto rounded-xl border border-gray-100 bg-white/50 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-800/50">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-100 dark:border-gray-800">
                      <TableHead className="text-gray-600 dark:text-gray-400 whitespace-nowrap">Sudionik</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400 whitespace-nowrap">Rezultat</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400 whitespace-nowrap hidden sm:table-cell">Postotak</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400 whitespace-nowrap hidden md:table-cell">Vrijeme</TableHead>
                      <TableHead className="text-gray-600 dark:text-gray-400 whitespace-nowrap hidden lg:table-cell">Datum</TableHead>
                      <TableHead className="text-right text-gray-600 dark:text-gray-400">Akcije</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attempts.map((attempt) => (
                      <TableRow key={attempt.id} className="border-gray-100 dark:border-gray-800">
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-1.5">
                              <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <p className="font-normal text-gray-900 dark:text-gray-100">
                                {attempt.first_name} {attempt.last_name}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-normal text-gray-900 dark:text-gray-100">{attempt.score}</span>
                          <span className="text-gray-500 dark:text-gray-400"> / {attempt.total_questions}</span>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                              <div
                                className={`h-full rounded-full ${
                                  attempt.percentage >= 80 ? 'bg-gradient-to-r from-emerald-500 to-green-500' :
                                  attempt.percentage >= 60 ? 'bg-gradient-to-r from-amber-500 to-yellow-500' :
                                  'bg-gradient-to-r from-red-500 to-rose-500'
                                }`}
                                style={{ width: `${attempt.percentage}%` }}
                              />
                            </div>
                            <span className={`text-sm font-normal ${
                              attempt.percentage >= 80 ? 'text-emerald-600 dark:text-emerald-400' :
                              attempt.percentage >= 60 ? 'text-amber-600 dark:text-amber-400' :
                              'text-red-600 dark:text-red-400'
                            }`}>{attempt.percentage.toFixed(0)}%</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm">{formatTime(attempt.time_taken_seconds)}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-gray-600 dark:text-gray-400">
                          {new Date(attempt.completed_at).toLocaleDateString('hr-HR', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            size="sm" 
                            onClick={() => handleDeleteAttempt(attempt.id)} 
                            className="border-0 bg-gradient-to-r from-red-600 to-red-500 font-normal text-white shadow-sm transition-all duration-200 hover:from-red-500 hover:to-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
        )}
      </div>
    </div>
  );
}
