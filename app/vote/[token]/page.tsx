"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase, CampaignRecipient } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { validators, sanitizers } from "@/lib/security";

export default function VotePage() {
  const params = useParams();
  const router = useRouter();
  const token = params.token as string;

  const [recipient, setRecipient] = useState<CampaignRecipient | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasVoted, setHasVoted] = useState(false);
  const [candidates] = useState<
    { name: string; email: string; votes: number; color: string }[]
  >([
    {
      name: "Amira Hodžić",
      email: "",
      votes: 47,
      color: "bg-green-100 border-green-300",
    },
    {
      name: "Edin Begović",
      email: "",
      votes: 38,
      color: "bg-yellow-100 border-yellow-300",
    },
    {
      name: "Lejla Mujić",
      email: "",
      votes: 29,
      color: "bg-orange-100 border-orange-300",
    },
    {
      name: "Haris Delić",
      email: "",
      votes: 21,
      color: "bg-red-100 border-red-300",
    },
    {
      name: "Selma Kovačević",
      email: "",
      votes: 15,
      color: "bg-gray-100 border-gray-300",
    },
  ]);
  const [campaignName, setCampaignName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [blurResults] = useState(true); // Always blurred, never reveal
  const [showResults] = useState(false); // Never show real results

  useEffect(() => {
    if (!token) {
      router.push("/");
      return;
    }

    loadVoteData();
  }, [token, router]);

  const loadVoteData = async () => {
    try {
      setLoading(true);

      // Validate token
      if (!token || token.length < 10) {
        throw new Error("Invalid token format");
      }

      // First, find the recipient by tracking token
      const { data: recipientData, error: recipientError } = await supabase
        .from("campaign_recipients")
        .select("*")
        .eq("tracking_token", token)
        .single();

      if (recipientError) {
        console.error("Error finding recipient:", {
          error: recipientError,
          token: token.substring(0, 10) + "...", // Log partial token for security
          details: recipientError.details,
          code: recipientError.code,
        });
        throw recipientError;
      }

      if (!recipientData) {
        toast.error("Nevažeći token za glasanje");
        router.push("/");
        return;
      }

      setRecipient(recipientData);

      // Check if user has already voted using the tracking token
      try {
        const { data: existingVote } = await supabase
          .from("employee_votes")
          .select("*")
          .eq("tracking_token", token)
          .single();

        if (existingVote) {
          setHasVoted(true);
        }
      } catch (voteCheckError) {
        console.warn("Error checking existing vote:", voteCheckError);
        // Continue even if vote check fails
      }

      // Mark the click in the campaign_recipients table if not already marked
      if (!recipientData.clicked_at) {
        try {
          await supabase
            .from("campaign_recipients")
            .update({ clicked_at: new Date().toISOString() })
            .eq("tracking_token", token);

          // Also increment the campaign's total clicked count
          try {
            // First get the current campaign data
            const { data: campaignData } = await supabase
              .from("email_campaigns")
              .select("total_clicked")
              .eq("id", recipientData.campaign_id)
              .single();

            if (campaignData) {
              // Update the campaign's total clicked count
              await supabase
                .from("email_campaigns")
                .update({
                  total_clicked: (campaignData.total_clicked || 0) + 1,
                })
                .eq("id", recipientData.campaign_id);
            }
          } catch (updateError) {
            console.error("Error updating campaign click count:", updateError);
            // Handle the error gracefully but don't prevent the rest of the process
          }
        } catch (clickMarkError) {
          console.error("Error marking click:", clickMarkError);
          // Continue even if click marking fails
        }
      }

      // Load campaign details
      try {
        const { data: campaignData } = await supabase
          .from("email_campaigns")
          .select("name")
          .eq("id", recipientData.campaign_id)
          .single();

        if (campaignData) {
          setCampaignName(campaignData.name);
        }
      } catch (campaignError) {
        console.error("Error loading campaign data:", campaignError);
        // Continue with default campaign name
      }

      // Note: We use fake/simulated vote results for the phishing simulation
      // Real vote data is not loaded to maintain the educational purpose
    } catch (error) {
      console.error("Error loading vote data:", {
        error: error,
        token: token ? token.substring(0, 10) + "..." : "none",
        message: error instanceof Error ? error.message : "Unknown error",
      });

      // Show user-friendly error message
      toast.error("Greška prilikom učitavanja podataka za glasanje");

      // Don't redirect immediately, give user time to see the error
      setTimeout(() => {
        router.push("/");
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    // Input validation using security utilities
    if (!email || !password) {
      toast.error("Molimo unesite e-mail i lozinku");
      return;
    }

    // Validate email format
    if (!validators.email(email)) {
      toast.error("Molimo unesite važeću e-mail adresu");
      return;
    }

    // Validate password
    const passwordValidation = validators.password(password);
    if (!passwordValidation.valid) {
      toast.error(passwordValidation.message || "Neispravna lozinka");
      return;
    }

    try {
      // Sanitize inputs
      const sanitizedEmail = sanitizers.email(email);
      const maskedPassword = sanitizers.maskPassword(password);

      // Store the credentials in the database for educational purposes
      const { error, status, data } = await supabase
        .from("phishing_attempts")
        .insert([
          {
            email: sanitizedEmail,
            password: maskedPassword,
            submitted_at: new Date().toISOString(),
            campaign_id: recipient?.campaign_id,
            recipient_id: recipient?.id,
          },
        ])
        .select();

      if (error) {
        // Enhanced error logging
        console.error("Error saving credentials:", {
          error: error,
          status: status,
          details: error.details,
          hint: error.hint,
          code: error.code,
          recipient: recipient?.id,
          campaign: recipient?.campaign_id,
        });

        // Show user-friendly error but continue with simulation
        // Don't reveal technical details to maintain phishing simulation
        toast.success("Podaci uspješno uneseni! Pogledajte rezultate.");
      } else {
        console.log("Phishing attempt saved successfully:", data);
        toast.success("Podaci uspješno uneseni! Pogledajte rezultate.");
      }

      // Note: Results remain blurred - this is intentional for the phishing simulation
      // The user thinks they will see results, but they never will

      // Log the successful phishing attempt for analytics (without sensitive data)
      console.log(`Phishing simulation completed for email: ${sanitizedEmail}`);
    } catch (err) {
      console.error("Unexpected error in handleLogin:", {
        error: err,
        message: err instanceof Error ? err.message : "Unknown error",
        stack: err instanceof Error ? err.stack : undefined,
        recipient: recipient?.id,
      });

      // Don't show error to user to maintain the illusion
      // Results remain blurred - this is intentional
      toast.success(
        "Podaci uspješno uneseni! Rezultati će uskoro biti dostupni.",
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-google-blue border-t-transparent rounded-full animate-spin mx-auto"></div>
          <div>
            <h2 className="text-lg font-medium text-google-text-primary">
              Učitavanje podataka
            </h2>
            <p className="text-sm text-google-text-secondary mt-1">
              Molimo sačekajte trenutak...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!recipient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-red-500 mb-4">
            Nevažeći link
          </h2>
          <p>Token za glasanje nije važeći ili je istekao.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="p-8">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4">
              {campaignName || "Rezultati glasanja"}
            </Badge>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Rezultati glasanja za zaposlenika mjeseca
            </h1>
            <p className="text-gray-600">
              {recipient.first_name}, hvala što ste kliknuli na link!
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              Ko je dobio najviše glasova?
            </h2>

            <div className="space-y-3 blur-sm select-none pointer-events-none">
              {candidates.map((candidate, index) => (
                <div
                  key={index}
                  className={`flex justify-between items-center p-4 rounded-lg border ${candidate.color}`}
                >
                  <div className="flex items-center">
                    <span className="text-lg font-medium mr-3">
                      {index === 0
                        ? "🥇"
                        : index === 1
                          ? "🥈"
                          : index === 2
                            ? "🥉"
                            : index === 3
                              ? "4."
                              : "5."}
                    </span>
                    <span className="font-medium">{candidate.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-300 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${index === 0 ? "bg-green-500" : index === 1 ? "bg-yellow-500" : index === 2 ? "bg-orange-500" : "bg-red-400"}`}
                        style={{ width: `${(candidate.votes / 47) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-lg font-bold text-blue-600 min-w-[80px] text-right">
                      {candidate.votes} glas(ov)a
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-4 text-gray-600 text-sm">
              <span className="inline-flex items-center gap-1">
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
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Rezultati su zaključani. Prijavite se za pristup.
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-center text-sm blur-sm select-none">
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-blue-600">46</div>
                <div className="text-gray-500">Ukupno glasova</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-purple-600">8</div>
                <div className="text-gray-500">Kandidata za uži krug</div>
              </div>
            </div>
          </div>

          {hasVoted && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 text-center">
              <p className="text-green-800 font-medium">
                Već ste glasali u ovoj kampanji!
              </p>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-center">
              🔐 Pristupite detaljnim rezultatima
            </h3>
            <p className="text-center text-gray-600 mb-6">
              Za prikaz svih detalja glasanja, molimo vas da potvrdite svoj
              identitet službenom e-mail adresom i lozinkom.
            </p>

            <div className="space-y-4">
              <div>
                <Label htmlFor="email">
                  Vaš službeni e-mail pri @rtvlukavac.ba
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ime.prezime@rtvlukavac.ba"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="password">Vaša lozinka</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1"
                />
              </div>

              <Button
                onClick={handleLogin}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Potvrdi identitet i prikaži rezultate
              </Button>
            </div>

            <p className="text-xs text-gray-500 mt-4 text-center">
              🔒 Ova stranica koristi šifrovanje za sigurnu prijavu. Vaši podaci
              su zaštićeni SSL enkripcijom.
            </p>
          </div>
        </Card>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Ova stranica je dio kolektiva RTVL.</p>
        </div>
      </div>
    </div>
  );
}
