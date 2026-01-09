"use client";

import { useState, useEffect } from "react";
import {
  supabase,
  QuizQuestion,
  QuizAttempt,
  SmtpSettings,
  EmailCampaign,
  CampaignRecipient,
  EmployeeVote,
} from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  Mail,
  Send,
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  Award,
  Eye,
  MousePointer,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { hr } from "date-fns/locale";

// Admin credentials are stored in database (admin_users table)

export default function AdminPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<
    "questions" | "results" | "smtp" | "campaigns" | "analytics"
  >("questions");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // SMTP Settings State
  const [smtpSettings, setSmtpSettings] = useState<SmtpSettings | null>(null);
  const [smtpForm, setSmtpForm] = useState({
    host: "",
    port: "587",
    username: "",
    password: "",
    from_email: "",
    from_name: "RTVL Sigurnost",
  });

  // Email Campaigns State
  const [campaigns, setCampaigns] = useState<EmailCampaign[]>([]);
  const [campaignRecipients, setCampaignRecipients] = useState<
    CampaignRecipient[]
  >([]);
  const [votes, setVotes] = useState<EmployeeVote[]>([]);
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [campaignForm, setCampaignForm] = useState({
    name: "Uposlenik mjeseca - Januar 2026",
    subject: "RTVL: Glasanje za uposlenika mjeseca",
    body: "Poštovani {{ime}},\n\nPogledaj kako su kolege glasale za uposlenika mjeseca za mjesec januar.\n\nKliknite na link ispod da odaberete svog favorita:\n{{link}}\n\nSrdačan pozdrav,\nRTVL Tim",
    month_year: "januar-2026",
  });

  const [formData, setFormData] = useState({
    question_text: "",
    example_content: "",
    options: ["Phishing", "Legitimno"],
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
    await Promise.all([
      loadQuestions(),
      loadAttempts(),
      loadSmtpSettings(),
      loadCampaigns(),
      loadVotes(),
    ]);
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

  const loadSmtpSettings = async () => {
    const { data, error } = await supabase
      .from("smtp_settings")
      .select("*")
      .eq("is_active", true)
      .single();
    if (data) {
      setSmtpSettings(data);
      setSmtpForm({
        host: data.host,
        port: data.port.toString(),
        username: data.username,
        password: data.password,
        from_email: data.from_email,
        from_name: data.from_name,
      });
    }
  };

  const loadCampaigns = async () => {
    const { data, error } = await supabase
      .from("email_campaigns")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setCampaigns(data);
  };

  const loadCampaignRecipients = async (campaignId: string) => {
    const { data, error } = await supabase
      .from("campaign_recipients")
      .select("*")
      .eq("campaign_id", campaignId);
    if (data) setCampaignRecipients(data);
  };

  const loadVotes = async () => {
    const { data, error } = await supabase
      .from("employee_votes")
      .select("*")
      .order("voted_at", { ascending: false });
    if (data) setVotes(data);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // Authenticate against database
    const { data, error } = await supabase
      .from("admin_users")
      .select("*")
      .eq("username", username)
      .eq("password_hash", password)
      .eq("is_active", true)
      .single();

    if (data && !error) {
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
      is_phishing: formData.correct_answer === "0",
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
      options: ["Phishing", "Legitimno"],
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

  // SMTP Settings handlers
  const handleSaveSmtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const smtpData = {
      host: smtpForm.host,
      port: parseInt(smtpForm.port),
      username: smtpForm.username,
      password: smtpForm.password,
      from_email: smtpForm.from_email,
      from_name: smtpForm.from_name,
      is_active: true,
    };

    if (smtpSettings?.id) {
      const { error } = await supabase
        .from("smtp_settings")
        .update(smtpData)
        .eq("id", smtpSettings.id);
      if (!error) {
        toast.success("SMTP postavke ažurirane");
        loadSmtpSettings();
      } else {
        toast.error("Greška pri ažuriranju SMTP postavki");
      }
    } else {
      const { error } = await supabase.from("smtp_settings").insert([smtpData]);
      if (!error) {
        toast.success("SMTP postavke spremljene");
        loadSmtpSettings();
      } else {
        toast.error("Greška pri spremanju SMTP postavki");
      }
    }
  };

  // Campaign handlers
  const handleCreateCampaign = async () => {
    const { data, error } = await supabase
      .from("email_campaigns")
      .insert([
        {
          name: campaignForm.name,
          subject: campaignForm.subject,
          body: campaignForm.body,
          campaign_type: "employee_of_month",
          month_year: campaignForm.month_year,
          status: "draft",
          total_recipients: attempts.length,
        },
      ])
      .select()
      .single();

    if (!error && data) {
      // Add all participants as recipients
      const recipients = attempts.map((a) => ({
        campaign_id: data.id,
        participant_id: a.id,
        email: a.email,
        first_name: a.first_name,
      }));

      await supabase.from("campaign_recipients").insert(recipients);
      toast.success("Kampanja kreirana s " + attempts.length + " primatelja");
      loadCampaigns();
    } else {
      toast.error("Greška pri kreiranju kampanje");
    }
  };

  const handleSendCampaign = async (campaignId: string) => {
    if (!smtpSettings) {
      toast.error("Molimo konfigurirajte SMTP postavke prije slanja");
      return;
    }

    if (
      !confirm(
        "Jeste li sigurni da želite poslati kampanju? Emailovi će se slati u intervalima tijekom 7 dana.",
      )
    )
      return;

    // Update campaign status
    await supabase
      .from("email_campaigns")
      .update({ status: "sending", sent_at: new Date().toISOString() })
      .eq("id", campaignId);

    // In a real implementation, this would trigger a server-side job
    // For demo purposes, we'll simulate marking recipients as sent
    const { data: recipients } = await supabase
      .from("campaign_recipients")
      .select("*")
      .eq("campaign_id", campaignId);

    if (recipients) {
      // Simulate sending emails over 7 days (in batches)
      const batchSize = Math.ceil(recipients.length / 7);

      for (let i = 0; i < recipients.length; i++) {
        const sendDate = new Date();
        sendDate.setDate(sendDate.getDate() + Math.floor(i / batchSize));

        await supabase
          .from("campaign_recipients")
          .update({ sent_at: sendDate.toISOString() })
          .eq("id", recipients[i].id);
      }
    }

    await supabase
      .from("email_campaigns")
      .update({ status: "sent" })
      .eq("id", campaignId);

    toast.success("Kampanja pokrenuta! Emailovi se šalju tijekom 7 dana.");
    loadCampaigns();
  };

  const handleSimulateClick = async (recipientId: string) => {
    await supabase
      .from("campaign_recipients")
      .update({ clicked_at: new Date().toISOString() })
      .eq("id", recipientId);

    // Update campaign click count
    const recipient = campaignRecipients.find((r) => r.id === recipientId);
    if (recipient) {
      const campaign = campaigns.find((c) => c.id === recipient.campaign_id);
      if (campaign) {
        await supabase
          .from("email_campaigns")
          .update({ total_clicked: (campaign.total_clicked || 0) + 1 })
          .eq("id", campaign.id);
      }
    }

    toast.success("Klik zabilježen");
    if (selectedCampaign) loadCampaignRecipients(selectedCampaign);
    loadCampaigns();
  };

  // Calculate analytics
  const getAnalytics = () => {
    const totalParticipants = attempts.length;
    const uniqueEmails = new Set(attempts.map((a) => a.email)).size;
    const avgScore =
      attempts.length > 0
        ? Math.round(
            attempts.reduce((sum, a) => sum + a.percentage, 0) /
              attempts.length,
          )
        : 0;
    const totalCampaigns = campaigns.length;
    const totalClicks = campaigns.reduce(
      (sum, c) => sum + (c.total_clicked || 0),
      0,
    );
    const totalVotes = votes.length;

    return {
      totalParticipants,
      uniqueEmails,
      avgScore,
      totalCampaigns,
      totalClicks,
      totalVotes,
    };
  };

  const analytics = getAnalytics();

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div
        className="min-h-[calc(100vh-65px)] flex items-center justify-center px-4"
        style={{
          background:
            "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
        }}
      >
        <div className="w-full max-w-md">
          <div className="bg-white border border-google-border rounded-xl p-8 shadow-sm">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-google-blue/10 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-google-blue" />
              </div>
              <h1 className="text-2xl font-normal text-google-text-primary">
                Administratorski pristup
              </h1>
              <p className="text-google-text-secondary mt-2">
                Unesite podatke za prijavu
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label className="text-sm text-google-text-secondary">
                  Korisničko ime
                </Label>
                <Input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="google-input mt-1"
                  required
                />
              </div>
              <div>
                <Label className="text-sm text-google-text-secondary">
                  Lozinka
                </Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="google-input mt-1"
                  required
                />
              </div>

              {loginError && (
                <div className="p-3 rounded-lg bg-google-red/10 border border-google-red/20 text-google-red text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {loginError}
                </div>
              )}

              <Button type="submit" className="w-full google-btn-primary">
                Prijavite se
              </Button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-[calc(100vh-65px)] py-8"
      style={{
        background: "radial-gradient(ellipse at top, #E8F0FE 0%, #FFFFFF 60%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-google-blue flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-normal text-google-text-primary">
                Kontrolna ploča
              </h1>
              <p className="text-google-text-secondary text-sm">
                Upravljanje pitanjima, rezultatima i email kampanjama
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="text-google-red border-google-red/30 hover:bg-google-red/5"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Odjava
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <div className="bg-white border border-google-border rounded-xl p-4">
            <div className="flex items-center gap-2 text-google-text-secondary mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs">Sudionici</span>
            </div>
            <p className="text-2xl font-medium text-google-text-primary">
              {analytics.totalParticipants}
            </p>
          </div>
          <div className="bg-white border border-google-border rounded-xl p-4">
            <div className="flex items-center gap-2 text-google-text-secondary mb-1">
              <Mail className="w-4 h-4" />
              <span className="text-xs">Emailova</span>
            </div>
            <p className="text-2xl font-medium text-google-text-primary">
              {analytics.uniqueEmails}
            </p>
          </div>
          <div className="bg-white border border-google-border rounded-xl p-4">
            <div className="flex items-center gap-2 text-google-text-secondary mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs">Prosječan rezultat</span>
            </div>
            <p className="text-2xl font-medium text-google-blue">
              {analytics.avgScore}%
            </p>
          </div>
          <div className="bg-white border border-google-border rounded-xl p-4">
            <div className="flex items-center gap-2 text-google-text-secondary mb-1">
              <Send className="w-4 h-4" />
              <span className="text-xs">Kampanje</span>
            </div>
            <p className="text-2xl font-medium text-google-text-primary">
              {analytics.totalCampaigns}
            </p>
          </div>
          <div className="bg-white border border-google-border rounded-xl p-4">
            <div className="flex items-center gap-2 text-google-text-secondary mb-1">
              <MousePointer className="w-4 h-4" />
              <span className="text-xs">Klikovi</span>
            </div>
            <p className="text-2xl font-medium text-google-green">
              {analytics.totalClicks}
            </p>
          </div>
          <div className="bg-white border border-google-border rounded-xl p-4">
            <div className="flex items-center gap-2 text-google-text-secondary mb-1">
              <Award className="w-4 h-4" />
              <span className="text-xs">Glasovi</span>
            </div>
            <p className="text-2xl font-medium text-google-yellow">
              {analytics.totalVotes}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveTab("questions")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeTab === "questions"
                ? "bg-google-blue text-white"
                : "bg-white border border-google-border text-google-text-secondary hover:bg-gray-50"
            }`}
          >
            <Database className="w-4 h-4 inline mr-2" />
            Pitanja ({questions.length})
          </button>
          <button
            onClick={() => setActiveTab("results")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeTab === "results"
                ? "bg-google-blue text-white"
                : "bg-white border border-google-border text-google-text-secondary hover:bg-gray-50"
            }`}
          >
            <BarChart3 className="w-4 h-4 inline mr-2" />
            Rezultati ({attempts.length})
          </button>
          <button
            onClick={() => setActiveTab("smtp")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeTab === "smtp"
                ? "bg-google-blue text-white"
                : "bg-white border border-google-border text-google-text-secondary hover:bg-gray-50"
            }`}
          >
            <Mail className="w-4 h-4 inline mr-2" />
            SMTP Postavke
          </button>
          <button
            onClick={() => setActiveTab("campaigns")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeTab === "campaigns"
                ? "bg-google-blue text-white"
                : "bg-white border border-google-border text-google-text-secondary hover:bg-gray-50"
            }`}
          >
            <Send className="w-4 h-4 inline mr-2" />
            Email Kampanje ({campaigns.length})
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeTab === "analytics"
                ? "bg-google-blue text-white"
                : "bg-white border border-google-border text-google-text-secondary hover:bg-gray-50"
            }`}
          >
            <Award className="w-4 h-4 inline mr-2" />
            Glasanje & Analitika
          </button>
        </div>

        {/* Questions Tab */}
        {activeTab === "questions" && (
          <div className="space-y-6">
            {/* Question Form */}
            <div className="bg-white border border-google-border rounded-xl p-6">
              <h2 className="text-lg font-medium text-google-text-primary flex items-center gap-2 mb-6">
                {isEditing ? (
                  <Edit2 className="w-5 h-5" />
                ) : (
                  <Plus className="w-5 h-5" />
                )}
                {isEditing ? "Uredi pitanje" : "Novo pitanje"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-google-text-secondary">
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
                      className="google-input mt-1"
                      placeholder="Npr. Da li je ovaj e-mail pokušaj phishinga?"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Label className="text-sm text-google-text-secondary">
                        Težina
                      </Label>
                      <select
                        value={formData.difficulty}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            difficulty: e.target.value,
                          })
                        }
                        className="google-input mt-1"
                      >
                        <option value="easy">Lagano</option>
                        <option value="medium">Srednje</option>
                        <option value="hard">Teško</option>
                      </select>
                    </div>
                    <div>
                      <Label className="text-sm text-google-text-secondary">
                        Kategorija
                      </Label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="google-input mt-1"
                      >
                        <option value="email">E-mail</option>
                        <option value="url">URL</option>
                        <option value="message">Poruka</option>
                        <option value="social">Društvene mreže</option>
                      </select>
                    </div>
                    <div>
                      <Label className="text-sm text-google-text-secondary">
                        Točan odgovor
                      </Label>
                      <select
                        value={formData.correct_answer}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            correct_answer: e.target.value,
                          })
                        }
                        className="google-input mt-1"
                      >
                        <option value="0">Phishing</option>
                        <option value="1">Legitimno</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm text-google-text-secondary">
                    Primjer e-maila/poruke
                  </Label>
                  <Textarea
                    value={formData.example_content}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        example_content: e.target.value,
                      })
                    }
                    className="google-input mt-1 min-h-[120px] font-mono text-sm"
                    placeholder="Od: sender@example.com&#10;Predmet: Važna obavijest&#10;&#10;Sadržaj poruke..."
                    required
                  />
                </div>

                <div>
                  <Label className="text-sm text-google-text-secondary">
                    Objašnjenje
                  </Label>
                  <Textarea
                    value={formData.explanation}
                    onChange={(e) =>
                      setFormData({ ...formData, explanation: e.target.value })
                    }
                    className="google-input mt-1"
                    placeholder="Zašto je ovo phishing / legitimna poruka..."
                    required
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="google-btn-primary">
                    <Save className="w-4 h-4 mr-2" />
                    {isEditing ? "Spremi promjene" : "Dodaj pitanje"}
                  </Button>
                  {isEditing && (
                    <Button type="button" variant="outline" onClick={resetForm}>
                      <X className="w-4 h-4 mr-2" />
                      Odustani
                    </Button>
                  )}
                </div>
              </form>
            </div>

            {/* Questions List */}
            <div className="bg-white border border-google-border rounded-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-google-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                      #
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                      Pitanje
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                      Kategorija
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                      Težina
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-google-text-secondary uppercase">
                      Akcije
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-google-border">
                  {questions.map((q) => (
                    <tr key={q.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-google-text-primary font-medium">
                        {q.order_number}
                      </td>
                      <td className="px-4 py-3 text-google-text-primary max-w-xs truncate">
                        {q.question_text}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 text-xs font-medium bg-google-blue/10 text-google-blue rounded-full">
                          {q.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            q.difficulty === "easy"
                              ? "bg-google-green/10 text-google-green"
                              : q.difficulty === "medium"
                                ? "bg-google-yellow/10 text-google-yellow"
                                : "bg-google-red/10 text-google-red"
                          }`}
                        >
                          {q.difficulty === "easy"
                            ? "Lagano"
                            : q.difficulty === "medium"
                              ? "Srednje"
                              : "Teško"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleEdit(q)}
                          className="p-2 text-google-blue hover:bg-google-blue/10 rounded-lg"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(q.id)}
                          className="p-2 text-google-red hover:bg-google-red/10 rounded-lg ml-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Results Tab */}
        {activeTab === "results" && (
          <div className="bg-white border border-google-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-google-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                      Ime
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                      Email
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-google-text-secondary uppercase">
                      Rezultat
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-google-text-secondary uppercase">
                      Vrijeme
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                      Datum
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-google-text-secondary uppercase">
                      Akcije
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-google-border">
                  {attempts.map((a) => (
                    <tr key={a.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-google-text-primary">
                          {a.first_name}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-google-text-secondary">
                          {a.email}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`text-lg font-medium ${
                            a.percentage >= 80
                              ? "text-google-green"
                              : a.percentage >= 50
                                ? "text-google-blue"
                                : "text-google-red"
                          }`}
                        >
                          {a.percentage.toFixed(0)}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center text-google-text-secondary">
                        {Math.floor(a.time_taken_seconds / 60)}m{" "}
                        {a.time_taken_seconds % 60}s
                      </td>
                      <td className="px-4 py-3 text-google-text-secondary">
                        {format(new Date(a.completed_at), "d.M.yyyy. HH:mm", {
                          locale: hr,
                        })}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleDeleteAttempt(a.id)}
                          className="p-2 text-google-red hover:bg-google-red/10 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SMTP Settings Tab */}
        {activeTab === "smtp" && (
          <div className="bg-white border border-google-border rounded-xl p-6">
            <h2 className="text-lg font-medium text-google-text-primary flex items-center gap-2 mb-6">
              <Mail className="w-5 h-5" />
              SMTP Postavke za slanje emailova
            </h2>

            <form onSubmit={handleSaveSmtp} className="space-y-4 max-w-2xl">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-google-text-secondary">
                    SMTP Host
                  </Label>
                  <Input
                    value={smtpForm.host}
                    onChange={(e) =>
                      setSmtpForm({ ...smtpForm, host: e.target.value })
                    }
                    className="google-input mt-1"
                    placeholder="smtp.gmail.com"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm text-google-text-secondary">
                    Port
                  </Label>
                  <Input
                    value={smtpForm.port}
                    onChange={(e) =>
                      setSmtpForm({ ...smtpForm, port: e.target.value })
                    }
                    className="google-input mt-1"
                    placeholder="587"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-google-text-secondary">
                    Korisničko ime
                  </Label>
                  <Input
                    value={smtpForm.username}
                    onChange={(e) =>
                      setSmtpForm({ ...smtpForm, username: e.target.value })
                    }
                    className="google-input mt-1"
                    placeholder="your-email@gmail.com"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm text-google-text-secondary">
                    Lozinka / App Password
                  </Label>
                  <Input
                    type="password"
                    value={smtpForm.password}
                    onChange={(e) =>
                      setSmtpForm({ ...smtpForm, password: e.target.value })
                    }
                    className="google-input mt-1"
                    placeholder="••••••••••••"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-google-text-secondary">
                    Email pošiljatelja
                  </Label>
                  <Input
                    value={smtpForm.from_email}
                    onChange={(e) =>
                      setSmtpForm({ ...smtpForm, from_email: e.target.value })
                    }
                    className="google-input mt-1"
                    placeholder="noreply@rtvl.ba"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm text-google-text-secondary">
                    Ime pošiljatelja
                  </Label>
                  <Input
                    value={smtpForm.from_name}
                    onChange={(e) =>
                      setSmtpForm({ ...smtpForm, from_name: e.target.value })
                    }
                    className="google-input mt-1"
                    placeholder="RTVL Sigurnost"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <Button type="submit" className="google-btn-primary">
                  <Save className="w-4 h-4 mr-2" />
                  {smtpSettings ? "Ažuriraj postavke" : "Spremi postavke"}
                </Button>
                {smtpSettings && (
                  <span className="text-sm text-google-green flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    SMTP konfiguriran
                  </span>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Campaigns Tab */}
        {activeTab === "campaigns" && (
          <div className="space-y-6">
            {/* Create Campaign */}
            <div className="bg-white border border-google-border rounded-xl p-6">
              <h2 className="text-lg font-medium text-google-text-primary flex items-center gap-2 mb-6">
                <Plus className="w-5 h-5" />
                Nova email kampanja - Uposlenik mjeseca
              </h2>

              <div className="space-y-4 max-w-2xl">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-google-text-secondary">
                      Naziv kampanje
                    </Label>
                    <Input
                      value={campaignForm.name}
                      onChange={(e) =>
                        setCampaignForm({
                          ...campaignForm,
                          name: e.target.value,
                        })
                      }
                      className="google-input mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-sm text-google-text-secondary">
                      Mjesec/Godina
                    </Label>
                    <Input
                      value={campaignForm.month_year}
                      onChange={(e) =>
                        setCampaignForm({
                          ...campaignForm,
                          month_year: e.target.value,
                        })
                      }
                      className="google-input mt-1"
                      placeholder="januar-2026"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm text-google-text-secondary">
                    Predmet emaila
                  </Label>
                  <Input
                    value={campaignForm.subject}
                    onChange={(e) =>
                      setCampaignForm({
                        ...campaignForm,
                        subject: e.target.value,
                      })
                    }
                    className="google-input mt-1"
                  />
                </div>

                <div>
                  <Label className="text-sm text-google-text-secondary">
                    Tijelo emaila
                  </Label>
                  <Textarea
                    value={campaignForm.body}
                    onChange={(e) =>
                      setCampaignForm({ ...campaignForm, body: e.target.value })
                    }
                    className="google-input mt-1 min-h-[150px]"
                    placeholder="Koristi {{ime}} za ime primatelja, {{link}} za tracking link"
                  />
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <Button
                    onClick={handleCreateCampaign}
                    className="google-btn-primary"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Kreiraj kampanju ({attempts.length} primatelja)
                  </Button>
                </div>
              </div>
            </div>

            {/* Campaigns List */}
            <div className="bg-white border border-google-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-google-border">
                <h3 className="font-medium text-google-text-primary">
                  Kreirane kampanje
                </h3>
              </div>
              <div className="divide-y divide-google-border">
                {campaigns.map((c) => (
                  <div key={c.id} className="p-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-google-text-primary">
                          {c.name}
                        </h4>
                        <p className="text-sm text-google-text-secondary">
                          {c.subject}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-google-text-secondary">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {c.total_recipients} primatelja
                          </span>
                          <span className="flex items-center gap-1">
                            <MousePointer className="w-3 h-3" />
                            {c.total_clicked || 0} klikova
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(c.created_at), "d.M.yyyy.", {
                              locale: hr,
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${
                            c.status === "sent"
                              ? "bg-google-green/10 text-google-green"
                              : c.status === "sending"
                                ? "bg-google-yellow/10 text-google-yellow"
                                : c.status === "draft"
                                  ? "bg-gray-100 text-google-text-secondary"
                                  : "bg-google-red/10 text-google-red"
                          }`}
                        >
                          {c.status === "sent"
                            ? "Poslano"
                            : c.status === "sending"
                              ? "Slanje..."
                              : c.status === "draft"
                                ? "Nacrt"
                                : c.status}
                        </span>
                        {c.status === "draft" && (
                          <Button
                            onClick={() => handleSendCampaign(c.id)}
                            className="google-btn-primary text-sm"
                            size="sm"
                          >
                            <Send className="w-3 h-3 mr-1" />
                            Pošalji (7 dana)
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedCampaign(c.id);
                            loadCampaignRecipients(c.id);
                          }}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Detalji
                        </Button>
                      </div>
                    </div>

                    {/* Campaign Recipients Detail */}
                    {selectedCampaign === c.id &&
                      campaignRecipients.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-google-border">
                          <h5 className="text-sm font-medium text-google-text-secondary mb-3">
                            Primatelji i analitika
                          </h5>
                          <div className="max-h-60 overflow-y-auto">
                            <table className="w-full text-sm">
                              <thead className="bg-gray-50">
                                <tr>
                                  <th className="px-3 py-2 text-left text-xs text-google-text-secondary">
                                    Ime
                                  </th>
                                  <th className="px-3 py-2 text-left text-xs text-google-text-secondary">
                                    Email
                                  </th>
                                  <th className="px-3 py-2 text-center text-xs text-google-text-secondary">
                                    Poslano
                                  </th>
                                  <th className="px-3 py-2 text-center text-xs text-google-text-secondary">
                                    Kliknuto
                                  </th>
                                  <th className="px-3 py-2 text-right text-xs text-google-text-secondary">
                                    Akcija
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-google-border">
                                {campaignRecipients.map((r) => (
                                  <tr key={r.id}>
                                    <td className="px-3 py-2">
                                      {r.first_name}
                                    </td>
                                    <td className="px-3 py-2 text-google-text-secondary">
                                      {r.email}
                                    </td>
                                    <td className="px-3 py-2 text-center">
                                      {r.sent_at ? (
                                        <CheckCircle2 className="w-4 h-4 text-google-green inline" />
                                      ) : (
                                        <Clock className="w-4 h-4 text-google-text-secondary inline" />
                                      )}
                                    </td>
                                    <td className="px-3 py-2 text-center">
                                      {r.clicked_at ? (
                                        <span className="text-google-green font-medium">
                                          Da
                                        </span>
                                      ) : (
                                        <span className="text-google-text-secondary">
                                          Ne
                                        </span>
                                      )}
                                    </td>
                                    <td className="px-3 py-2 text-right">
                                      {!r.clicked_at && r.sent_at && (
                                        <button
                                          onClick={() =>
                                            handleSimulateClick(r.id)
                                          }
                                          className="text-xs text-google-blue hover:underline"
                                        >
                                          Simuliraj klik
                                        </button>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                  </div>
                ))}
                {campaigns.length === 0 && (
                  <div className="p-8 text-center text-google-text-secondary">
                    <Send className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>Nema kreiranih kampanja</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="space-y-6">
            {/* Voting Results */}
            <div className="bg-white border border-google-border rounded-xl p-6">
              <h2 className="text-lg font-medium text-google-text-primary flex items-center gap-2 mb-6">
                <Award className="w-5 h-5" />
                Glasovi za uposlenika mjeseca
              </h2>

              {votes.length > 0 ? (
                <div className="space-y-4">
                  {/* Vote Summary */}
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    {Object.entries(
                      votes.reduce(
                        (acc, v) => {
                          acc[v.voted_for_name] =
                            (acc[v.voted_for_name] || 0) + 1;
                          return acc;
                        },
                        {} as Record<string, number>,
                      ),
                    )
                      .sort(([, a], [, b]) => b - a)
                      .slice(0, 3)
                      .map(([name, count], index) => (
                        <div
                          key={name}
                          className={`p-4 rounded-xl border ${
                            index === 0
                              ? "bg-google-yellow/10 border-google-yellow/30"
                              : "bg-gray-50 border-google-border"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            {index === 0 && (
                              <Award className="w-5 h-5 text-google-yellow" />
                            )}
                            <span className="text-sm text-google-text-secondary">
                              #{index + 1}
                            </span>
                          </div>
                          <p className="font-medium text-google-text-primary">
                            {name}
                          </p>
                          <p className="text-2xl font-bold text-google-blue">
                            {count} glasova
                          </p>
                        </div>
                      ))}
                  </div>

                  {/* All Votes Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-y border-google-border">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                            Glasač
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                            Glasao za
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                            Mjesec
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                            Datum
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-google-border">
                        {votes.map((v) => (
                          <tr key={v.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3">
                              <p className="font-medium text-google-text-primary">
                                {v.voter_name}
                              </p>
                              <p className="text-xs text-google-text-secondary">
                                {v.voter_email}
                              </p>
                            </td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-1 bg-google-blue/10 text-google-blue rounded-full text-sm">
                                {v.voted_for_name}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-google-text-secondary">
                              {v.month_year}
                            </td>
                            <td className="px-4 py-3 text-google-text-secondary">
                              {format(new Date(v.voted_at), "d.M.yyyy. HH:mm", {
                                locale: hr,
                              })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-google-text-secondary">
                  <Award className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Još nema zabilježenih glasova</p>
                  <p className="text-sm mt-1">
                    Glasovi će se pojaviti kada sudionici kliknu na link u email
                    kampanji
                  </p>
                </div>
              )}
            </div>

            {/* Click Analytics */}
            <div className="bg-white border border-google-border rounded-xl p-6">
              <h2 className="text-lg font-medium text-google-text-primary flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5" />
                Analitika klikova po kampanjama
              </h2>

              <div className="space-y-4">
                {campaigns.map((c) => {
                  const clickRate =
                    c.total_recipients > 0
                      ? Math.round(
                          ((c.total_clicked || 0) / c.total_recipients) * 100,
                        )
                      : 0;
                  return (
                    <div
                      key={c.id}
                      className="p-4 border border-google-border rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-google-text-primary">
                          {c.name}
                        </span>
                        <span className="text-sm text-google-text-secondary">
                          {clickRate}% CTR
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-google-blue h-2 rounded-full transition-all duration-500"
                          style={{ width: `${clickRate}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-2 text-xs text-google-text-secondary">
                        <span>{c.total_clicked || 0} klikova</span>
                        <span>{c.total_recipients} primatelja</span>
                      </div>
                    </div>
                  );
                })}
                {campaigns.length === 0 && (
                  <div className="text-center py-8 text-google-text-secondary">
                    <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>Nema podataka za prikaz</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
