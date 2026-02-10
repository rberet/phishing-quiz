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
import { Card } from "@/components/ui/card";
import { validators } from "@/lib/security";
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
import { srLatn } from "date-fns/locale";

// Admin credentials are stored in database (admin_users table)

export default function AdminPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "questions" | "results" | "smtp" | "campaigns" | "analytics"
  >("questions");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Helper function to generate UUID
  const generateUUID = () => {
    return (
      "tracking_" +
      "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx".replace(/[x]/g, function () {
        return ((Math.random() * 16) | 0).toString(36);
      })
    );
  };

  // Phishing Attempts State
  const [phishingAttempts, setPhishingAttempts] = useState<any[]>([]);
  const [searchPhishing, setSearchPhishing] = useState("");
  const [filterCampaign, setFilterCampaign] = useState<string>("all");
  const [selectedPhishingAttempts, setSelectedPhishingAttempts] = useState<
    string[]
  >([]);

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
  const [campaignType, setCampaignType] = useState<"employee_of_month" | "quiz_invitation">("quiz_invitation");
  const [campaignForm, setCampaignForm] = useState({
    name: "Poziv za Test Sigurnosti - Februar 2026",
    subject: "RTVL: Obavezni Test Sigurnosti - Završite do kraja mjeseca",
    body: "Poštovani {{ime}},\n\nMolimo Vas da završite obavezni test sigurnosti koji je dio naše kontinuirane edukacije o cyber sigurnosti.\n\n📚 Prije testiranja, preporučujemo da prođete kroz naše edukativne materijale:\n🌐 Glavna stranica: https://rtvl.vercel.app\n📖 Akademija sigurnosti: https://rtvl.vercel.app/learn\n\n🔐 Test traje približno 10-15 minuta\n📊 Svako pitanje ima ograničeno vrijeme od 1 minute\n✅ Potrebno je postići minimum 70% za prolaz\n\nNakon što proučite materijale, pritisnite na link ispod da započnete test:\n{{link}}\n\nNapomena: Test se može raditi samo jednom, tako da budite pažljivi pri odgovaranju.\n\nHvala na razumijevanju i saradnji.\n\nSrdačan pozdrav,\nRTVL Tim za IT Sigurnost",
    month_year: "februar-2026",
  });

  // Manual recipient entry state
  const [manualRecipients, setManualRecipients] = useState<
    { first_name: string; email: string }[]
  >([]);
  const [newRecipientName, setNewRecipientName] = useState("");
  const [newRecipientEmail, setNewRecipientEmail] = useState("");
  const [bulkEmails, setBulkEmails] = useState("");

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
      loadPhishingAttempts(), // Load phishing attempts
      loadAllCampaignRecipients(), // Load all recipients for analytics
    ]);
  };

  const loadPhishingAttempts = async () => {
    try {
      // Simple query without joins
      const { data, error } = await supabase
        .from("phishing_attempts")
        .select("*")
        .order("submitted_at", { ascending: false });

      if (error) {
        console.error(
          "Error loading phishing attempts:",
          JSON.stringify(error),
        );
        setPhishingAttempts([]);
        return;
      }

      // If we have data, try to enrich it with campaign and recipient info
      if (data && data.length > 0) {
        const enrichedData = await Promise.all(
          data.map(async (attempt) => {
            let campaignData = null;
            let recipientData = null;

            // Get campaign info if campaign_id exists
            if (attempt.campaign_id) {
              const { data: campaign } = await supabase
                .from("email_campaigns")
                .select("id, name, month_year")
                .eq("id", attempt.campaign_id)
                .single();
              campaignData = campaign;
            }

            // Get recipient info if recipient_id exists
            if (attempt.recipient_id) {
              const { data: recipient } = await supabase
                .from("campaign_recipients")
                .select("first_name, email")
                .eq("id", attempt.recipient_id)
                .single();
              recipientData = recipient;
            }

            return {
              ...attempt,
              email_campaigns: campaignData,
              campaign_recipients: recipientData,
            };
          }),
        );

        setPhishingAttempts(enrichedData);
      } else {
        setPhishingAttempts(data || []);
      }
    } catch (error) {
      console.error("Unexpected error loading phishing attempts:", error);
      setPhishingAttempts([]);
    }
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
    const { data } = await supabase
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
    const { data } = await supabase
      .from("email_campaigns")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setCampaigns(data);
  };

  const loadCampaignRecipients = async (campaignId: string) => {
    const { data } = await supabase
      .from("campaign_recipients")
      .select("*")
      .eq("campaign_id", campaignId);
    if (data) setCampaignRecipients(data);
  };

  const loadAllCampaignRecipients = async () => {
    const { data } = await supabase.from("campaign_recipients").select("*");
    if (data) setCampaignRecipients(data);
  };

  const loadVotes = async () => {
    const { data } = await supabase
      .from("employee_votes")
      .select("*")
      .order("voted_at", { ascending: false });
    if (data) setVotes(data);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoginError("");

    try {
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
    } catch (error) {
      setLoginError("Greška pri prijavi");
      toast.error("Greška pri prijavi");
    } finally {
      setLoading(false);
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
    if (!confirm("Da li ste sigurni da želite obrisati ovo pitanje?")) return;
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
    if (!confirm("Da li ste sigurni?")) return;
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

  // Manual recipient handlers
  const handleAddManualRecipient = () => {
    if (!newRecipientName.trim() || !newRecipientEmail.trim()) {
      toast.error("Molimo unesite ime i e-mail");
      return;
    }
    if (!validators.email(newRecipientEmail)) {
      toast.error("Molimo unesite ispravnu e-mail adresu");
      return;
    }
    setManualRecipients([
      ...manualRecipients,
      { first_name: newRecipientName.trim(), email: newRecipientEmail.trim() },
    ]);
    setNewRecipientName("");
    setNewRecipientEmail("");
    toast.success("Primalac je dodat");
  };

  const handleRemoveManualRecipient = (index: number) => {
    setManualRecipients(manualRecipients.filter((_, i) => i !== index));
  };

  const handleProcessBulkEmails = () => {
    if (!bulkEmails.trim()) {
      toast.error("Molimo unesite email adrese");
      return;
    }

    // Split by newlines, commas, or semicolons and clean up
    const emails = bulkEmails
      .split(/[\n,;]+/)
      .map(email => email.trim())
      .filter(email => email.length > 0);

    const validEmails: { first_name: string; email: string }[] = [];
    const invalidEmails: string[] = [];

    emails.forEach(email => {
      if (validators.email(email)) {
        // Extract first name from email (part before @ and before any dot/underscore/hyphen)
        const emailUsername = email.split('@')[0];
        // Get only first part if username has dots, underscores or hyphens
        const firstName = emailUsername.split(/[._-]/)[0];
        // Capitalize first letter
        const capitalizedName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
        validEmails.push({
          first_name: capitalizedName,
          email: email
        });
      } else {
        invalidEmails.push(email);
      }
    });

    if (validEmails.length > 0) {
      setManualRecipients([...manualRecipients, ...validEmails]);
      toast.success(`Dodano ${validEmails.length} email adresa`);
    }

    if (invalidEmails.length > 0) {
      toast.error(`${invalidEmails.length} neispravnih email adresa preskočeno`);
    }

    setBulkEmails("");
  };

  // Template switcher for campaign types
  const switchCampaignTemplate = (type: "employee_of_month" | "quiz_invitation") => {
    setCampaignType(type);
    if (type === "quiz_invitation") {
      setCampaignForm({
        name: "Poziv za Test Sigurnosti - Februar 2026",
        subject: "RTVL: Obavezni Test Sigurnosti - Završite do kraja mjeseca",
        body: "Poštovani {{ime}},\n\nMolimo Vas da završite obavezni test sigurnosti koji je dio naše kontinuirane edukacije o cyber sigurnosti.\n\n📚 Prije testiranja, preporučujemo da prođete kroz naše edukativne materijale:\n🌐 Glavna stranica: https://rtvl.vercel.app\n📖 Akademija sigurnosti: https://rtvl.vercel.app/learn\n\n🔐 Test traje približno 10-15 minuta\n📊 Svako pitanje ima ograničeno vrijeme od 1 minute\n✅ Potrebno je postići minimum 70% za prolaz\n\nNakon što proučite materijale, pritisnite na link ispod da započnete test:\n{{link}}\n\nNapomena: Test se može raditi samo jednom, tako da budite pažljivi pri odgovaranju.\n\nHvala na razumijevanju i saradnji.\n\nSrdačan pozdrav,\nRTVL Tim za IT Sigurnost",
        month_year: "februar-2026",
      });
    } else {
      setCampaignForm({
        name: "Zaposlenik mjeseca - Januar 2026",
        subject: "RTVL: Glasanje za zaposlenika mjeseca",
        body: "Poštovani {{ime}},\n\nPogledaj kako su kolege glasale za zaposlenika mjeseca za mjesec januar.\n\nKliknite na link ispod da biste vidjeli analitiku:\n{{link}}\n\nSrdačan pozdrav,\nRTVL Tim",
        month_year: "januar-2026",
      });
    }
  };

  // Campaign handlers
  const handleCreateCampaign = async () => {
    // Use manual recipients if available, otherwise use quiz attempts
    const recipientSource =
      manualRecipients.length > 0 ? manualRecipients : attempts;

    if (recipientSource.length === 0) {
      toast.error("Molimo dodajte bar jednog primaoca");
      return;
    }

    const { data, error } = await supabase
      .from("email_campaigns")
      .insert([
        {
          name: campaignForm.name,
          subject: campaignForm.subject,
          body: campaignForm.body,
          campaign_type: campaignType,
          month_year: campaignForm.month_year,
          status: "draft",
          total_recipients: recipientSource.length,
        },
      ])
      .select()
      .single();

    if (!error && data) {
      // Add recipients with generated tracking tokens
      const recipients = recipientSource.map((r: any) => ({
        campaign_id: data.id,
        participant_id: r.id || null,
        email: r.email,
        first_name: r.first_name,
        tracking_token: generateUUID(),
      }));

      await supabase.from("campaign_recipients").insert(recipients);
      toast.success(
        "Kampanja je kreirana sa " + recipientSource.length + " primalaca",
      );
      setManualRecipients([]); // Clear manual recipients after creating campaign
      loadCampaigns();
    } else {
      toast.error("Greška pri kreiranju kampanje");
    }
  };

  const handleSendCampaign = async (
    campaignId: string,
    sendImmediately: boolean = false,
  ) => {
    if (!smtpSettings) {
      toast.error("Molimo konfigurirajte SMTP postavke prije slanja");
      return;
    }

    const confirmationMessage = sendImmediately
      ? "Da li ste sigurni da želite poslati sve e-mailove odmah?"
      : "Da li ste sigurni da želite poslati kampanju? E-mailovi će se slati u intervalima tokom 7 dana.";

    if (!confirm(confirmationMessage)) return;

    // Update campaign status
    await supabase
      .from("email_campaigns")
      .update({ status: "sending", sent_at: new Date().toISOString() })
      .eq("id", campaignId);

    // Fetch recipients for this campaign
    const { data: recipients } = await supabase
      .from("campaign_recipients")
      .select("*")
      .eq("campaign_id", campaignId);

    if (recipients && recipients.length > 0) {
      try {
        // Prepare campaign data for email sending
        const campaign = campaigns.find((c) => c.id === campaignId);

        if (campaign) {
          // Call the API route to send emails via SMTP
          const response = await fetch("/api/send-email", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              recipients: recipients,
              subject: campaign.subject,
              emailBody: campaign.body,
              campaignType: campaign.campaign_type,
              smtpConfig: {
                host: smtpSettings.host,
                port: smtpSettings.port.toString(),
                username: smtpSettings.username,
                password: smtpSettings.password,
                from_email: smtpSettings.from_email,
                from_name: smtpSettings.from_name,
              },
            }),
          });

          const result = await response.json();

          if (response.ok) {
            // Update all recipients as sent in the database
            if (sendImmediately) {
              // Mark all as sent immediately
              for (let i = 0; i < recipients.length; i++) {
                await supabase
                  .from("campaign_recipients")
                  .update({ sent_at: new Date().toISOString() })
                  .eq("id", recipients[i].id);
              }
            } else {
              // Schedule sends over 7 days (in batches)
              const batchSize = Math.ceil(recipients.length / 7);
              for (let i = 0; i < recipients.length; i++) {
                const sendDate = new Date();
                sendDate.setDate(
                  sendDate.getDate() + Math.floor(i / batchSize),
                );

                await supabase
                  .from("campaign_recipients")
                  .update({ sent_at: sendDate.toISOString() })
                  .eq("id", recipients[i].id);
              }
            }

            toast.success(result.message || "E-mailovi su uspješno poslani!");
          } else {
            toast.error(
              `Greška pri slanju e-mailova: ${result.error || "Nepoznata greška"}`,
            );
          }
        }
      } catch (error) {
        console.error("Error sending emails:", error);
        toast.error("Dogodila se greška prilikom slanja e-mailova");
      }
    }

    // Finalize campaign status
    await supabase
      .from("email_campaigns")
      .update({ status: "sent" })
      .eq("id", campaignId);

    const successMessage = sendImmediately
      ? "Svi e-mailovi su poslani odmah!"
      : "Kampanja je pokrenuta! E-mailovi se šalju tokom 7 dana.";

    toast.success(successMessage);
    loadCampaigns();
  };

  const handleSimulateClick = async (recipientId: string) => {
    // First check if this recipient has already been clicked
    const recipient = campaignRecipients.find((r) => r.id === recipientId);
    if (!recipient) return;

    // Check if already clicked to avoid double counting
    if (recipient.clicked_at) {
      toast.info("Primalac je već kliknuo");
      return;
    }

    await supabase
      .from("campaign_recipients")
      .update({ clicked_at: new Date().toISOString() })
      .eq("id", recipientId);

    // Update campaign click count only if this recipient wasn't already clicked
    const campaign = campaigns.find((c) => c.id === recipient.campaign_id);
    if (campaign) {
      await supabase
        .from("email_campaigns")
        .update({ total_clicked: (campaign.total_clicked || 0) + 1 })
        .eq("id", campaign.id);
    }

    toast.success("Klik je zabilježen");
    // Refresh the data to show the updated click status
    if (selectedCampaign) {
      await loadCampaignRecipients(selectedCampaign);
    }
    await loadCampaigns();
    await loadData(); // Reload all data to ensure the participant analytics table is updated
  };

  const handleDeleteRecipient = async (recipientId: string) => {
    if (!confirm("Da li ste sigurni da želite obrisati ovog primaoca?")) return;
    const { error } = await supabase
      .from("campaign_recipients")
      .delete()
      .eq("id", recipientId);

    if (!error) {
      toast.success("Primalac je obrisan");
      loadCampaignRecipients(selectedCampaign!);
    } else {
      toast.error("Greška pri brisanju primaoca");
    }
  };

  const handleDeleteCampaign = async (campaignId: string) => {
    if (
      !confirm(
        "Da li ste sigurni da želite obrisati ovu kampanju i sve njene primaoce?",
      )
    )
      return;
    // First delete all recipients associated with this campaign
    const { error: recipientError } = await supabase
      .from("campaign_recipients")
      .delete()
      .eq("campaign_id", campaignId);

    if (recipientError) {
      toast.error("Greška pri brisanju primalaca kampanje");
      return;
    }

    // Then delete the campaign itself
    const { error: campaignError } = await supabase
      .from("email_campaigns")
      .delete()
      .eq("id", campaignId);

    if (!campaignError) {
      toast.success("Kampanja i svi njeni primaoci su obrisani");
      loadCampaigns();
      loadAllCampaignRecipients();
      loadPhishingAttempts();
    } else {
      toast.error("Greška pri brisanju kampanje");
    }
  };

  // Phishing attempts management functions
  const handleDeletePhishingAttempt = async (attemptId: string) => {
    if (!confirm("Da li ste sigurni da želite obrisati ovaj Phishing pokušaj?"))
      return;

    const { error } = await supabase
      .from("phishing_attempts")
      .delete()
      .eq("id", attemptId);

    if (!error) {
      toast.success("Phishing pokušaj je obrisan");
      loadPhishingAttempts();
    } else {
      toast.error("Greška pri brisanju Phishing pokušaja");
    }
  };

  const handleBulkDeletePhishingAttempts = async () => {
    if (selectedPhishingAttempts.length === 0) {
      toast.error("Molimo odaberite pokušaje za brisanje");
      return;
    }

    if (
      !confirm(
        `Da li ste sigurni da želite obrisati ${selectedPhishingAttempts.length} Phishing pokušaja?`,
      )
    )
      return;

    try {
      const { error } = await supabase
        .from("phishing_attempts")
        .delete()
        .in("id", selectedPhishingAttempts);

      if (!error) {
        toast.success(
          `Obrisano ${selectedPhishingAttempts.length} Phishing pokušaja`,
        );
        setSelectedPhishingAttempts([]);
        loadPhishingAttempts();
      } else {
        toast.error("Greška pri brisanju Phishing pokušaja");
      }
    } catch (error) {
      toast.error("Greška pri brisanju Phishing pokušaja");
    }
  };

  const handleSelectAllPhishingAttempts = () => {
    if (selectedPhishingAttempts.length === filteredPhishingAttempts.length) {
      setSelectedPhishingAttempts([]);
    } else {
      setSelectedPhishingAttempts(
        filteredPhishingAttempts.map((attempt: any) => attempt.id),
      );
    }
  };

  const handleTogglePhishingAttemptSelection = (attemptId: string) => {
    setSelectedPhishingAttempts((prev) =>
      prev.includes(attemptId)
        ? prev.filter((id) => id !== attemptId)
        : [...prev, attemptId],
    );
  };

  const handleExportPhishingAttempts = () => {
    try {
      const csvContent = [
        [
          "E-mail",
          "Maskirana lozinka",
          "Datum pokušaja",
          "Kampanja",
          "Ime primaoca",
        ].join(","),
        ...filteredPhishingAttempts.map((attempt: any) =>
          [
            attempt.email,
            attempt.password,
            attempt.submitted_at
              ? new Date(attempt.submitted_at).toLocaleString("sr-Latn-RS")
              : "",
            attempt.email_campaigns?.name || "Nepoznata",
            attempt.campaign_recipients?.first_name || "Nepoznato",
          ].join(","),
        ),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute(
        "download",
        `phishing_attempts_${new Date().toISOString().split("T")[0]}.csv`,
      );
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("Podaci izvezeni u CSV formatu");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Greška pri izvozu podataka");
    }
  };

  // Filter phishing attempts based on search and campaign filter
  const filteredPhishingAttempts = phishingAttempts.filter((attempt: any) => {
    const matchesSearch =
      !searchPhishing ||
      attempt.email.toLowerCase().includes(searchPhishing.toLowerCase()) ||
      (attempt.campaign_recipients?.first_name || "")
        .toLowerCase()
        .includes(searchPhishing.toLowerCase());

    const matchesCampaign =
      filterCampaign === "all" ||
      attempt.email_campaigns?.id === filterCampaign;

    return matchesSearch && matchesCampaign;
  });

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
    const totalPhishingAttempts = phishingAttempts.length;

    return {
      totalParticipants,
      uniqueEmails,
      avgScore,
      totalCampaigns,
      totalClicks,
      totalVotes,
      totalPhishingAttempts,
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
              <h1 className="text-2xl font-bold text-google-text-primary">
                Admin Prijava
              </h1>
              <p className="text-google-text-secondary mt-2">
                Molimo prijavite se za pristup administracijskom panelu
              </p>
            </div>
          </div>

          <Card className="p-8">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label
                  htmlFor="username"
                  className="text-sm text-google-text-secondary"
                >
                  Korisničko ime
                </Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="google-input mt-1"
                  placeholder="Unesite korisničko ime"
                  required
                />
              </div>

              <div>
                <Label
                  htmlFor="password"
                  className="text-sm text-google-text-secondary"
                >
                  Lozinka
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="google-input mt-1"
                  placeholder="Unesite lozinku"
                  required
                />
              </div>

              {loginError && (
                <div className="p-3 bg-google-red/10 border border-google-red/20 rounded-lg">
                  <p className="text-sm text-google-red">{loginError}</p>
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-google-blue hover:bg-google-blue/90 text-white"
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Prijava...
                  </div>
                ) : (
                  "Prijavi se"
                )}
              </Button>
            </form>
          </Card>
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
                Upravljanje pitanjima, rezultatima i e-mail kampanjama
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4 mb-6">
          <div className="bg-white border border-google-border rounded-xl p-4">
            <div className="flex items-center gap-2 text-google-text-secondary mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs">Učesnici</span>
            </div>
            <p className="text-2xl font-medium text-google-text-primary">
              {analytics.totalParticipants}
            </p>
          </div>
          <div className="bg-white border border-google-border rounded-xl p-4">
            <div className="flex items-center gap-2 text-google-text-secondary mb-1">
              <Mail className="w-4 h-4" />
              <span className="text-xs">E-mailova</span>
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
          <div className="bg-white border border-google-border rounded-xl p-4">
            <div className="flex items-center gap-2 text-google-text-secondary mb-1">
              <AlertCircle className="w-4 h-4" />
              <span className="text-xs">Phishing pokušaji</span>
            </div>
            <p className="text-2xl font-medium text-google-red">
              {analytics.totalPhishingAttempts}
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
            E-mail kampanje ({campaigns.length})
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
                      placeholder="Npr. Da li je ovaj e-mail pokušaj Phishinga?"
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
                    placeholder="Zašto je ovo Phishing / legitimna poruka..."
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
                      E-mail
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
                          locale: srLatn,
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
              SMTP postavke za slanje e-mailova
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
                    E-mail pošiljatelja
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
                Nova e-mail kampanja - {campaignType === "quiz_invitation" ? "Test Sigurnosti" : "Zaposlenik mjeseca"}
              </h2>

              {/* Campaign Type Selector */}
              <div className="mb-6">
                <Label className="text-sm text-google-text-secondary mb-2 block">
                  Tip kampanje
                </Label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    onClick={() => switchCampaignTemplate("quiz_invitation")}
                    className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                      campaignType === "quiz_invitation"
                        ? "bg-google-blue text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    🔐 Test Sigurnosti
                  </Button>
                  <Button
                    type="button"
                    onClick={() => switchCampaignTemplate("employee_of_month")}
                    className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                      campaignType === "employee_of_month"
                        ? "bg-google-blue text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    🏆 Zaposlenik mjeseca
                  </Button>
                </div>
              </div>

              {/* Help text for quiz invitations */}
              {campaignType === "quiz_invitation" && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">
                    📧 Kako funkcionira Test Sigurnosti kampanja:
                  </h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Svaki zaposlenik bit će pozvan da uradi test sigurnosti</li>
                    <li>• Email sadrži jedinstveni link koji vodi direktno na kviz</li>
                    <li>• Svako pitanje ima ograničeno vrijeme od 1 minute</li>
                    <li>• Rezultati se automatski spremaju u bazu podataka</li>
                    <li>• Možete pratiti tko je kliknuo na link i uradio test</li>
                  </ul>
                </div>
              )}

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
                    Predmet e-maila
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
                    Tijelo e-maila
                  </Label>
                  <Textarea
                    value={campaignForm.body}
                    onChange={(e) =>
                      setCampaignForm({ ...campaignForm, body: e.target.value })
                    }
                    className="google-input mt-1 min-h-[150px]"
                    placeholder="Koristi {{ime}} za ime primaoca, {{link}} za tracking link"
                  />
                </div>

                {/* Manual Recipient Entry */}
                <div className="border border-google-border rounded-lg p-4 bg-gray-50">
                  <h4 className="text-sm font-medium text-google-text-primary mb-3">
                    Ručni unos primalaca
                  </h4>
                  <div className="flex gap-2 mb-3">
                    <Input
                      value={newRecipientName}
                      onChange={(e) => setNewRecipientName(e.target.value)}
                      placeholder="Ime i prezime"
                      className="google-input flex-1"
                    />
                    <Input
                      value={newRecipientEmail}
                      onChange={(e) => setNewRecipientEmail(e.target.value)}
                      placeholder="e-mail@primjer.com"
                      className="google-input flex-1"
                      type="email"
                    />
                    <Button
                      onClick={handleAddManualRecipient}
                      className="google-btn-primary"
                      type="button"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  {manualRecipients.length > 0 && (
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {manualRecipients.map((recipient, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-white p-2 rounded border border-google-border"
                        >
                          <div className="flex-1">
                            <span className="font-medium text-sm">
                              {recipient.first_name}
                            </span>
                            <span className="text-google-text-secondary text-sm ml-2">
                              {recipient.email}
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveManualRecipient(index)}
                            className="text-google-red hover:bg-google-red/10"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Bulk Email Input */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h5 className="text-sm font-medium text-google-text-primary mb-2">
                      Bulk unos email adresa
                    </h5>
                    <Textarea
                      value={bulkEmails}
                      onChange={(e) => setBulkEmails(e.target.value)}
                      placeholder="Unesite email adrese odvojene novim redom, zapetom ili tačka-zapetom:&#10;marko.petrovic@rtvlukavac.ba&#10;ana.stojanovic@rtvlukavac.ba&#10;milan.jovanovic@rtvlukavac.ba"
                      className="google-input min-h-[100px] text-sm"
                    />
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-xs text-google-text-secondary">
                        Podržani formati: novi red, zapeta (,) ili tačka-zapeta (;)
                      </p>
                      <Button
                        onClick={handleProcessBulkEmails}
                        className="google-btn-secondary text-sm"
                        type="button"
                        disabled={!bulkEmails.trim()}
                      >
                        Obradi email adrese
                      </Button>
                    </div>
                  </div>

                  <p className="text-xs text-google-text-secondary mt-2">
                    {manualRecipients.length > 0
                      ? `${manualRecipients.length} ručno dodanih primalaca`
                      : "Ili će se koristiti učesnici kviza ako nema ručno dodanih primalaca"}
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <Button
                    onClick={handleCreateCampaign}
                    className="google-btn-primary"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Kreiraj kampanju (
                    {manualRecipients.length > 0
                      ? manualRecipients.length
                      : attempts.length}{" "}
                    primalaca)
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
                            {c.total_recipients} primalaca
                          </span>
                          <span className="flex items-center gap-1">
                            <MousePointer className="w-3 h-3" />
                            {c.total_clicked || 0} klikova
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(c.created_at), "d.M.yyyy.", {
                              locale: srLatn,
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
                          <>
                            <Button
                              onClick={() => handleSendCampaign(c.id, true)}
                              className="google-btn-primary text-sm bg-red-500 hover:bg-red-600"
                              size="sm"
                            >
                              <Send className="w-3 h-3 mr-1" />
                              Pošalji odmah
                            </Button>
                            <Button
                              onClick={() => handleSendCampaign(c.id, false)}
                              className="google-btn-primary text-sm"
                              size="sm"
                            >
                              <Send className="w-3 h-3 mr-1" />
                              Pošalji (7 dana)
                            </Button>
                          </>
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
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteCampaign(c.id)}
                          className="text-google-red border-google-red/30 hover:bg-google-red/5"
                        >
                          <Trash2 className="w-3 h-3 mr-1" />
                          Obriši
                        </Button>
                      </div>
                    </div>

                    {/* Campaign Recipients Detail */}
                    {selectedCampaign === c.id &&
                      campaignRecipients.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-google-border">
                          <h5 className="text-sm font-medium text-google-text-secondary mb-3">
                            Primaoci i analitika
                          </h5>
                          <div className="max-h-60 overflow-y-auto">
                            <table className="w-full text-sm">
                              <thead className="bg-gray-50">
                                <tr>
                                  <th className="px-3 py-2 text-left text-xs text-google-text-secondary">
                                    Ime
                                  </th>
                                  <th className="px-3 py-2 text-left text-xs text-google-text-secondary">
                                    E-mail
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
                                      <button
                                        onClick={() =>
                                          handleDeleteRecipient(r.id)
                                        }
                                        className="text-xs text-google-red hover:underline ml-3"
                                      >
                                        <Trash2 className="w-3 h-3 inline mr-1" />
                                        Ukloni
                                      </button>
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
          <div className="bg-white border border-google-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-medium text-google-text-primary flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Pokušaji prijave (Phishing pokušaji)
                <span className="ml-2 px-2 py-1 text-xs font-medium bg-google-red/10 text-google-red rounded-full">
                  {phishingAttempts.length}
                </span>
              </h2>
              {phishingAttempts.length > 0 && (
                <button
                  onClick={handleExportPhishingAttempts}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-google-blue bg-google-blue/10 hover:bg-google-blue/20 rounded-lg transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  Izvezi CSV
                </button>
              )}
            </div>

            {/* Statistics Cards */}
            {phishingAttempts.length > 0 && (
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div className="bg-google-blue/5 border border-google-blue/20 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-google-blue/10 rounded-lg">
                      <Users className="w-5 h-5 text-google-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-google-text-secondary">
                        Ukupno pokušaja
                      </p>
                      <p className="text-xl font-bold text-google-text-primary">
                        {phishingAttempts.length}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-google-green/5 border border-google-green/20 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-google-green/10 rounded-lg">
                      <Mail className="w-5 h-5 text-google-green" />
                    </div>
                    <div>
                      <p className="text-sm text-google-text-secondary">
                        Jedinstveni e-mailovi
                      </p>
                      <p className="text-xl font-bold text-google-text-primary">
                        {new Set(phishingAttempts.map((a) => a.email)).size}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-google-yellow/5 border border-google-yellow/20 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-google-yellow/10 rounded-lg">
                      <Calendar className="w-5 h-5 text-google-yellow" />
                    </div>
                    <div>
                      <p className="text-sm text-google-text-secondary">
                        Posljednji pokušaj
                      </p>
                      <p className="text-sm font-bold text-google-text-primary">
                        {phishingAttempts[0]?.submitted_at
                          ? format(
                              new Date(phishingAttempts[0].submitted_at),
                              "d.M.yyyy",
                              { locale: srLatn },
                            )
                          : "Nema"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-google-red/5 border border-google-red/20 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-google-red/10 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-google-red" />
                    </div>
                    <div>
                      <p className="text-sm text-google-text-secondary">
                        Uspješnost
                      </p>
                      <p className="text-xl font-bold text-google-text-primary">
                        {campaignRecipients.length > 0
                          ? Math.round(
                              (phishingAttempts.length /
                                campaignRecipients.filter((r) => r.clicked_at)
                                  .length) *
                                100,
                            ) || 0
                          : 0}
                        %
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Search and Filter */}
            {phishingAttempts.length > 0 && (
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Pretraži po e-mailu ili imenu..."
                    value={searchPhishing}
                    onChange={(e) => setSearchPhishing(e.target.value)}
                    className="w-full px-4 py-2 border border-google-border rounded-lg focus:outline-none focus:ring-2 focus:ring-google-blue focus:border-transparent"
                  />
                </div>
                <select
                  value={filterCampaign}
                  onChange={(e) => setFilterCampaign(e.target.value)}
                  className="px-4 py-2 border border-google-border rounded-lg focus:outline-none focus:ring-2 focus:ring-google-blue focus:border-transparent"
                >
                  <option value="all">Sve kampanje</option>
                  {campaigns.map((campaign) => (
                    <option key={campaign.id} value={campaign.id}>
                      {campaign.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Bulk Operations */}
            {phishingAttempts.length > 0 && (
              <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={
                      selectedPhishingAttempts.length ===
                        filteredPhishingAttempts.length &&
                      filteredPhishingAttempts.length > 0
                    }
                    onChange={handleSelectAllPhishingAttempts}
                    className="w-4 h-4 text-google-blue border-gray-300 rounded focus:ring-google-blue"
                  />
                  <span className="text-sm text-google-text-secondary">
                    {selectedPhishingAttempts.length > 0
                      ? `Odabrano ${selectedPhishingAttempts.length} od ${filteredPhishingAttempts.length}`
                      : `Odaberite stavke (${filteredPhishingAttempts.length} ukupno)`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {selectedPhishingAttempts.length > 0 && (
                    <>
                      <button
                        onClick={handleBulkDeletePhishingAttempts}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-google-red bg-google-red/10 hover:bg-google-red/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        Obriši odabrane ({selectedPhishingAttempts.length})
                      </button>
                      <button
                        onClick={() => setSelectedPhishingAttempts([])}
                        className="px-3 py-1.5 text-sm font-medium text-google-text-secondary hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        Poništi odabir
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
            {filteredPhishingAttempts.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-y border-google-border">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase w-12">
                        <input
                          type="checkbox"
                          checked={
                            selectedPhishingAttempts.length ===
                              filteredPhishingAttempts.length &&
                            filteredPhishingAttempts.length > 0
                          }
                          onChange={handleSelectAllPhishingAttempts}
                          className="w-4 h-4 text-google-blue border-gray-300 rounded focus:ring-google-blue"
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                        E-mail
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                        Ime
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                        Prezime
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                        Poslano
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                        Kliknuto
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-google-text-secondary uppercase">
                        Akcija
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-google-border">
                    {filteredPhishingAttempts.map((attempt: any) => (
                      <tr
                        key={attempt.id}
                        className={
                          selectedPhishingAttempts.includes(attempt.id)
                            ? "bg-google-blue/5"
                            : "hover:bg-gray-50"
                        }
                      >
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={selectedPhishingAttempts.includes(
                              attempt.id,
                            )}
                            onChange={() =>
                              handleTogglePhishingAttemptSelection(attempt.id)
                            }
                            className="w-4 h-4 text-google-blue border-gray-300 rounded focus:ring-google-blue"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-google-text-primary">
                            {attempt.email}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-sm text-google-text-secondary">
                            {attempt.campaign_recipients?.first_name ||
                              "Nepoznato"}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-sm text-google-red font-mono bg-red-50 px-2 py-1 rounded">
                            {attempt.password}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 text-xs font-medium bg-google-blue/10 text-google-blue rounded-full">
                            {attempt.email_campaigns?.name || "Nepoznata"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-google-text-secondary">
                          {attempt.submitted_at
                            ? format(
                                new Date(attempt.submitted_at),
                                "d.M.yyyy. HH:mm",
                                { locale: srLatn },
                              )
                            : "-"}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() =>
                              handleDeletePhishingAttempt(attempt.id)
                            }
                            className="p-2 text-google-red hover:bg-google-red/10 rounded-lg"
                            title="Obriši pokušaj"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredPhishingAttempts.length !==
                  phishingAttempts.length && (
                  <div className="mt-4 text-center text-sm text-google-text-secondary">
                    Prikazano {filteredPhishingAttempts.length} od{" "}
                    {phishingAttempts.length} pokušaja
                  </div>
                )}
              </div>
            )}

            {filteredPhishingAttempts.length === 0 && (
              <div className="text-center py-8 text-google-text-secondary">
                <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>
                  {phishingAttempts.length === 0
                    ? "Nema zabilježenih Phishing pokušaja"
                    : "Nema rezultata koji odgovaraju pretrazi"}
                </p>
                <p className="text-sm mt-1">
                  {phishingAttempts.length === 0
                    ? "Kada korisnici unose svoje podatke na Phishing stranici, pojaviće se ovdje."
                    : "Pokušajte promijeniti filtere ili pretragu"}
                </p>
              </div>
            )}

            {/* Participant Analytics Section */}
            <div className="bg-white border border-google-border rounded-xl p-6">
              <h2 className="text-lg font-medium text-google-text-primary flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5" />
                Analitika učesnika
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-y border-google-border">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                        Ime učesnika
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                        E-mail adresa
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-google-text-secondary uppercase">
                        Kliknuo
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-google-text-secondary uppercase">
                        Vrijeme klika
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-google-border">
                    {attempts.map((attempt) => {
                      // Find if this participant has clicked on any campaign
                      // Match by participant_id OR by email (for manual recipients)
                      const clickedRecipient = campaignRecipients.find(
                        (recipient) =>
                          (recipient.participant_id === attempt.id ||
                            recipient.email === attempt.email) &&
                          recipient.clicked_at,
                      );

                      return (
                        <tr key={attempt.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <p className="font-medium text-google-text-primary">
                              {attempt.first_name}
                            </p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="text-sm text-google-text-secondary">
                              {attempt.email}
                            </p>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {clickedRecipient ? (
                              <span className="text-google-green font-medium">
                                Da
                              </span>
                            ) : (
                              <span className="text-google-text-secondary">
                                Ne
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-google-text-secondary">
                            {clickedRecipient
                              ? format(
                                  new Date(clickedRecipient.clicked_at!),
                                  "d.M.yyyy. HH:mm",
                                  { locale: srLatn },
                                )
                              : "-"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Voting Results */}
            <div className="bg-white border border-google-border rounded-xl p-6">
              <h2 className="text-lg font-medium text-google-text-primary flex items-center gap-2 mb-6">
                <Award className="w-5 h-5" />
                Glasovi za zaposlenika mjeseca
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
                                locale: srLatn,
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
                    Glasovi će se pojaviti kada učesnici kliknu na link u e-mail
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
                        <span>{c.total_recipients} primalaca</span>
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
