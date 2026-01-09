import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Missing Supabase environment variables. Please check your .env.local file.",
  );
}

export const supabase: SupabaseClient = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-key",
);

export type QuizQuestion = {
  id: string;
  question_text: string;
  example_content: string;
  options: string[];
  correct_answer: number;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
  category: "email" | "url" | "message" | "social" | "phone";
  order_number: number;
  is_phishing: boolean; // Indicates if the example content is a phishing attempt
  created_at: string;
  updated_at: string;
};

export type QuizAttempt = {
  id: string;
  user_name: string;
  first_name: string;
  email: string;
  score: number;
  total_questions: number;
  percentage: number;
  answers: {
    question_id: string;
    user_answer: number;
    correct: boolean;
  }[];
  completed_at: string;
  time_taken_seconds: number;
};

export type SmtpSettings = {
  id: string;
  host: string;
  port: number;
  username: string;
  password: string;
  from_email: string;
  from_name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type EmailCampaign = {
  id: string;
  name: string;
  subject: string;
  body: string;
  campaign_type: string;
  month_year: string;
  scheduled_at: string | null;
  sent_at: string | null;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'cancelled';
  total_recipients: number;
  total_opened: number;
  total_clicked: number;
  created_at: string;
  updated_at: string;
};

export type CampaignRecipient = {
  id: string;
  campaign_id: string;
  participant_id: string;
  email: string;
  first_name: string;
  sent_at: string | null;
  opened_at: string | null;
  clicked_at: string | null;
  tracking_token: string;
  created_at: string;
};

export type EmployeeVote = {
  id: string;
  campaign_id: string;
  voter_email: string;
  voter_name: string;
  voted_for_name: string;
  voted_for_email: string | null;
  month_year: string;
  tracking_token: string | null;
  voted_at: string;
};
