import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type QuizQuestion = {
  id: string;
  question_text: string;
  example_content: string;
  options: string[];
  correct_answer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'email' | 'url' | 'message' | 'social' | 'phone';
  order_number: number;
  created_at: string;
  updated_at: string;
};

export type QuizAttempt = {
  id: string;
  user_name: string;
  first_name: string;
  last_name: string;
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
