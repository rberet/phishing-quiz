"use client";

import { useState, useEffect } from "react";
import { supabase, QuizQuestion, QuizAttempt } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Settings,
  Trash2,
  Edit2,
  Save,
  X,
  Database,
  BarChart3,
  Lock,
  LogOut,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { hr } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

export default function AdminPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    question_text: "",
    example_content: "",
    options: ["", "", "", ""],
    correct_answer: "0",
    explanation: "",
    difficulty: "easy",
    category: "email",
    order_number: 1,
  });

  useEffect(() => {
    const loggedIn = sessionStorage.getItem("adminLoggedIn");
    if (loggedIn === "true") {
      setIsLoggedIn(true);
      loadData();
    }
  }, []);

  const loadData = async () => {
    await Promise.all([loadQuestions(), loadAttempts()]);
  };

  const loadQuestions = async () => {
    const { data, error } = await supabase
      .from("quiz_questions")
      .select("*")
      .order("order_number");
    if (data) setQuestions(data);
    if (error) toast.error("Greška pri učitavanju pitanja");
  };

  const loadAttempts = async () => {
    const { data, error } = await supabase
      .from("quiz_attempts")
      .select("*")
      .order("completed_at", { ascending: false });
    if (data) setAttempts(data);
    if (error) toast.error("Greška pri učitavanju rezultata");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      sessionStorage.setItem("adminLoggedIn", "true");
      setLoginError("");
      loadData();
      toast.success("Uspješna prijava");
    } else {
      setLoginError("Pogrešno korisničko ime ili lozinka");
      toast.error("Neuspješna prijava");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem("adminLoggedIn");
    toast.info("Odjavljeni ste");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSubmit = {
      ...formData,
      correct_answer: parseInt(formData.correct_answer),
      order_number: parseInt(formData.order_number.toString()),
    };

    if (isEditing && editingId) {
      const { error } = await supabase
        .from("quiz_questions")
        .update(dataToSubmit)
        .eq("id", editingId);

      if (!error) {
        toast.success("Pitanje je ažurirano");
        setIsEditing(false);
        setEditingId(null);
      } else {
        toast.error("Greška pri ažuriranju");
      }
    } else {
      const { error } = await supabase
        .from("quiz_questions")
        .insert([dataToSubmit]);

      if (!error) {
        toast.success("Pitanje je dodano");
      } else {
        toast.error("Greška pri dodavanju");
      }
    }

    resetForm();
    loadQuestions();
  };

  const resetForm = () => {
    setFormData({
      question_text: "",
      example_content: "",
      options: ["", "", "", ""],
      correct_answer: "0",
      explanation: "",
      difficulty: "easy",
      category: "email",
      order_number: questions.length + 1,
    });
    setIsEditing(false);
    setEditingId(null);
  };

  const handleEdit = (q: QuizQuestion) => {
    setFormData({
      question_text: q.question_text,
      example_content: q.example_content,
      options: q.options as unknown as string[],
      correct_answer: q.correct_answer.toString(),
      explanation: q.explanation,
      difficulty: q.difficulty,
      category: q.category,
      order_number: q.order_number,
    });
    setIsEditing(true);
    setEditingId(q.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Jeste li sigurni da želite obrisati ovo pitanje?")) return;
    const { error } = await supabase
      .from("quiz_questions")
      .delete()
      .eq("id", id);

    if (!error) {
      toast.success("Pitanje obrisano");
      loadQuestions();
    } else {
      toast.error("Greška pri brisanju");
    }
  };

  const handleDeleteAttempt = async (id: string) => {
    if (!confirm("Jeste li sigurni?")) return;
    const { error } = await supabase
      .from("quiz_attempts")
      .delete()
      .eq("id", id);
    if (!error) {
      toast.success("Rezultat obrisan");
      loadAttempts();
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-md"
        >
          <Card className="border-0 glass shadow-2xl rounded-[3rem] overflow-hidden">
            <CardHeader className="p-8 text-center">
              <div className="mx-auto mb-4 w-14 h-14 rounded-3xl bg-primary flex items-center justify-center shadow-xl shadow-primary/20">
                <Lock className="h-7 w-7 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-semibold uppercase tracking-tight">
                Administratorski pristup
              </CardTitle>
              <CardDescription className="text-lg">
                Unesite administratorske podatke za pristup sustavu
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleLogin}>
              <CardContent className="p-8 pt-0 space-y-5">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground ml-1">
                      Korisničko ime
                    </Label>
                    <Input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="h-12 rounded-2xl border-2 px-5 text-base"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground ml-1">
                      Lozinka
                    </Label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 rounded-2xl border-2 px-5 text-base"
                      required
                    />
                  </div>
                </div>
                {loginError && (
                  <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm font-semibold flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    {loginError}
                  </div>
                )}
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button
                  type="submit"
                  className="w-full h-10 rounded-2xl text-sm font-semibold shadow-xl shadow-primary/20"
                >
                  Prijavite se
                </Button>
              </CardFooter>
            </form>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 animate-in fade-in duration-700">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary rounded-xl">
              <Settings className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-semibold uppercase tracking-tight text-gradient">
              Kontrolna ploča
            </h1>
          </div>
          <p className="text-lg text-muted-foreground font-medium">
            Upravljajte pitanjima i nadgledajte rezultate testiranja.
          </p>
        </div>
        <Button
          variant="outline"
          className="h-10 rounded-xl glass font-semibold text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-5 w-5" />
          Odjavite se
        </Button>
      </div>

      <Tabs defaultValue="questions" className="space-y-5">
        <TabsList className="h-16 p-2 rounded-2xl glass border border-white/20">
          <TabsTrigger
            value="questions"
            className="rounded-xl px-8 font-semibold uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Database className="mr-2 h-4 w-4" />
            Pitanja
          </TabsTrigger>
          <TabsTrigger
            value="results"
            className="rounded-xl px-8 font-semibold uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <BarChart3 className="mr-2 h-4 w-4" />
            Rezultati
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="questions"
          className="space-y-12 animate-in fade-in slide-in-from-bottom duration-500"
        >
          {/* Question Form */}
          <Card className="border-0 glass shadow-2xl rounded-[3rem] overflow-hidden">
            <CardHeader className="p-10">
              <CardTitle className="text-2xl font-semibold uppercase tracking-tight flex items-center gap-3">
                {isEditing ? (
                  <Edit2 className="h-6 w-6" />
                ) : (
                  <Plus className="h-6 w-6" />
                )}
                {isEditing ? "Uredite pitanje" : "Novo pitanje"}
              </CardTitle>
              <CardDescription className="text-lg">
                Konfigurirajte parametre pitanja
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="p-10 pt-0 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        Tekst pitanja
                      </Label>
                      <Input
                        value={formData.question_text}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            question_text: e.target.value,
                          })
                        }
                        className="h-14 rounded-2xl border-2"
                        placeholder="Npr. Da li je ovaj e-mail pokušaj fišinga?"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                        Primjer napada
                      </Label>
                      <Textarea
                        value={formData.example_content}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            example_content: e.target.value,
                          })
                        }
                        className="min-h-[150px] rounded-2xl border-2 font-mono p-4"
                        placeholder="Unesite tekst e-maila ili poruke..."
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                          Težina
                        </Label>
                        <Select
                          value={formData.difficulty}
                          onValueChange={(val) =>
                            setFormData({ ...formData, difficulty: val })
                          }
                        >
                          <SelectTrigger className="h-14 rounded-2xl border-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="easy">Lagano</SelectItem>
                            <SelectItem value="medium">Srednje</SelectItem>
                            <SelectItem value="hard">Teško</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                          Kategorija
                        </Label>
                        <Select
                          value={formData.category}
                          onValueChange={(val) =>
                            setFormData({ ...formData, category: val })
                          }
                        >
                          <SelectTrigger className="h-14 rounded-2xl border-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">E-mail</SelectItem>
                            <SelectItem value="url">URL</SelectItem>
                            <SelectItem value="message">Poruka</SelectItem>
                            <SelectItem value="social">
                              Društvene mreže
                            </SelectItem>
                            <SelectItem value="phone">Telefon</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-4">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                        Opcije odgovora
                      </Label>
                      {formData.options.map((opt, i) => (
                        <div key={i} className="flex gap-3">
                          <div
                            className={cn(
                              "w-14 h-14 rounded-2xl flex items-center justify-center font-black text-white shrink-0",
                              parseInt(formData.correct_answer) === i
                                ? "bg-emerald-500"
                                : "bg-slate-200 dark:bg-slate-800 text-slate-500",
                            )}
                          >
                            {i + 1}
                          </div>
                          <Input
                            value={opt}
                            onChange={(e) => {
                              const newOpts = [...formData.options];
                              newOpts[i] = e.target.value;
                              setFormData({ ...formData, options: newOpts });
                            }}
                            className="h-14 rounded-2xl border-2"
                            placeholder={`Opcija ${i + 1}`}
                            required
                          />
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                        Točan odgovor (indeks)
                      </Label>
                      <Select
                        value={formData.correct_answer}
                        onValueChange={(val) =>
                          setFormData({ ...formData, correct_answer: val })
                        }
                      >
                        <SelectTrigger className="h-14 rounded-2xl border-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {formData.options.map((_, i) => (
                            <SelectItem key={i} value={i.toString()}>
                              Opcija {i + 1}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                        Redni broj
                      </Label>
                      <Input
                        type="number"
                        value={formData.order_number}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            order_number: parseInt(e.target.value),
                          })
                        }
                        className="h-14 rounded-2xl border-2"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                    Objašnjenje (prikazuje se nakon odgovora)
                  </Label>
                  <Textarea
                    value={formData.explanation}
                    onChange={(e) =>
                      setFormData({ ...formData, explanation: e.target.value })
                    }
                    className="min-h-[100px] rounded-2xl border-2 p-4"
                    placeholder="Obrazloženje zašto je odgovor (ne)ispravan"
                    required
                  />
                </div>
              </CardContent>
              <CardFooter className="p-10 pt-0 flex gap-4">
                <Button
                  type="submit"
                  className="h-14 rounded-2xl px-12 text-lg font-semibold shadow-xl shadow-primary/20"
                >
                  <Save className="mr-2 h-5 w-5" />
                  {isEditing ? "Spremite promjene" : "Kreirajte pitanje"}
                </Button>
                {isEditing && (
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-14 rounded-2xl px-8"
                    onClick={resetForm}
                  >
                    <X className="mr-2 h-5 w-5" />
                    Odustanite
                  </Button>
                )}
              </CardFooter>
            </form>
          </Card>

          {/* Questions Table */}
          <Card className="border-0 glass shadow-2xl rounded-[3rem] overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
                  <TableRow className="border-border">
                    <TableHead className="w-16 text-center font-semibold uppercase tracking-widest py-6">
                      #
                    </TableHead>
                    <TableHead className="font-semibold uppercase tracking-widest py-6">
                      Pitanje
                    </TableHead>
                    <TableHead className="font-semibold uppercase tracking-widest py-6">
                      Kategorija
                    </TableHead>
                    <TableHead className="font-semibold uppercase tracking-widest py-6">
                      Težina
                    </TableHead>
                    <TableHead className="text-right font-semibold uppercase tracking-widest py-6">
                      Akcije
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {questions.map((q) => (
                    <TableRow
                      key={q.id}
                      className="border-border group hover:bg-white/40"
                    >
                      <TableCell className="text-center font-bold">
                        {q.order_number}
                      </TableCell>
                      <TableCell className="max-w-md font-medium truncate">
                        {q.question_text}
                      </TableCell>
                      <TableCell>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-xs font-semibold uppercase">
                          {q.category}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "px-3 py-1 rounded-lg text-xs font-semibold uppercase",
                            q.difficulty === "easy"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : q.difficulty === "medium"
                                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                                : "bg-rose-500/10 text-rose-600 dark:text-rose-400",
                          )}
                        >
                          {q.difficulty === "easy" ? "Lagano" : q.difficulty === "medium" ? "Srednje" : "Teško"}
                        </span>
                      </TableCell>
                      <TableCell className="text-right py-4">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="rounded-xl h-10 w-10 text-blue-600 dark:text-blue-400"
                            onClick={() => handleEdit(q)}
                          >
                            <Edit2 className="h-5 w-5" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="rounded-xl h-10 w-10 text-rose-600 dark:text-rose-400"
                            onClick={() => handleDelete(q.id)}
                          >
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent
          value="results"
          className="space-y-8 animate-in fade-in slide-in-from-bottom duration-500"
        >
          <Card className="border-0 glass shadow-2xl rounded-[3rem] overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50 dark:bg-slate-900/50">
                  <TableRow className="border-border">
                    <TableHead className="font-semibold uppercase tracking-widest py-6">
                      Ispitanik
                    </TableHead>
                    <TableHead className="text-center font-semibold uppercase tracking-widest py-6">
                      Postotak
                    </TableHead>
                    <TableHead className="text-center font-semibold uppercase tracking-widest py-6">
                      Tačnih
                    </TableHead>
                    <TableHead className="text-center font-semibold uppercase tracking-widest py-6">
                      Vrijeme
                    </TableHead>
                    <TableHead className="font-semibold uppercase tracking-widest py-6">
                      Završeno
                    </TableHead>
                    <TableHead className="text-right font-semibold uppercase tracking-widest py-6">
                      Akcije
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attempts.map((a) => (
                    <TableRow
                      key={a.id}
                      className="border-border hover:bg-white/40"
                    >
                      <TableCell>
                        <p className="font-semibold text-lg">{a.first_name}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                          {a.email}
                        </p>
                        <p className="text-xs text-muted-foreground font-medium">
                          {a.id.substring(0, 8)}
                        </p>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={cn(
                            "text-xl font-semibold",
                            a.percentage >= 80
                              ? "text-emerald-600 dark:text-emerald-400"
                              : a.percentage >= 50
                                ? "text-blue-600 dark:text-blue-400"
                                : "text-rose-600 dark:text-rose-400",
                          )}
                        >
                          {a.percentage.toFixed(0)}%
                        </span>
                      </TableCell>
                      <TableCell className="text-center font-semibold text-lg">
                        {a.score} / {a.total_questions}
                      </TableCell>
                      <TableCell className="text-center font-medium">
                        {Math.floor(a.time_taken_seconds / 60)}m{" "}
                        {a.time_taken_seconds % 60}s
                      </TableCell>
                      <TableCell className="font-medium">
                        {format(new Date(a.completed_at), "d.M.yyyy. HH:mm", {
                          locale: hr,
                        })}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="rounded-xl text-rose-600 dark:text-rose-400"
                          onClick={() => handleDeleteAttempt(a.id)}
                        >
                          <Trash2 className="h-5 w-5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
