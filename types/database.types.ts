export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5";
  };
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string | null;
          id: string;
          is_active: boolean | null;
          password_hash: string;
          updated_at: string | null;
          username: string;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          is_active?: boolean | null;
          password_hash: string;
          updated_at?: string | null;
          username: string;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          is_active?: boolean | null;
          password_hash?: string;
          updated_at?: string | null;
          username?: string;
        };
        Relationships: [];
      };
      campaign_recipients: {
        Row: {
          campaign_id: string | null;
          clicked_at: string | null;
          created_at: string | null;
          email: string;
          first_name: string;
          id: string;
          opened_at: string | null;
          participant_id: string | null;
          sent_at: string | null;
          tracking_token: string | null;
        };
        Insert: {
          campaign_id?: string | null;
          clicked_at?: string | null;
          created_at?: string | null;
          email: string;
          first_name: string;
          id?: string;
          opened_at?: string | null;
          participant_id?: string | null;
          sent_at?: string | null;
          tracking_token?: string | null;
        };
        Update: {
          campaign_id?: string | null;
          clicked_at?: string | null;
          created_at?: string | null;
          email?: string;
          first_name?: string;
          id?: string;
          opened_at?: string | null;
          participant_id?: string | null;
          sent_at?: string | null;
          tracking_token?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "campaign_recipients_campaign_id_fkey";
            columns: ["campaign_id"];
            isOneToOne: false;
            referencedRelation: "email_campaigns";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "campaign_recipients_participant_id_fkey";
            columns: ["participant_id"];
            isOneToOne: false;
            referencedRelation: "quiz_attempts";
            referencedColumns: ["id"];
          },
        ];
      };
      email_campaigns: {
        Row: {
          body: string;
          campaign_type: string;
          created_at: string | null;
          id: string;
          month_year: string;
          name: string;
          scheduled_at: string | null;
          sent_at: string | null;
          status: string;
          subject: string;
          total_clicked: number | null;
          total_opened: number | null;
          total_recipients: number | null;
          updated_at: string | null;
        };
        Insert: {
          body: string;
          campaign_type?: string;
          created_at?: string | null;
          id?: string;
          month_year: string;
          name: string;
          scheduled_at?: string | null;
          sent_at?: string | null;
          status?: string;
          subject: string;
          total_clicked?: number | null;
          total_opened?: number | null;
          total_recipients?: number | null;
          updated_at?: string | null;
        };
        Update: {
          body?: string;
          campaign_type?: string;
          created_at?: string | null;
          id?: string;
          month_year?: string;
          name?: string;
          scheduled_at?: string | null;
          sent_at?: string | null;
          status?: string;
          subject?: string;
          total_clicked?: number | null;
          total_opened?: number | null;
          total_recipients?: number | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      employee_votes: {
        Row: {
          campaign_id: string | null;
          id: string;
          month_year: string;
          tracking_token: string | null;
          voted_at: string | null;
          voted_for_email: string | null;
          voted_for_name: string;
          voter_email: string;
          voter_name: string;
        };
        Insert: {
          campaign_id?: string | null;
          id?: string;
          month_year: string;
          tracking_token?: string | null;
          voted_at?: string | null;
          voted_for_email?: string | null;
          voted_for_name: string;
          voter_email: string;
          voter_name: string;
        };
        Update: {
          campaign_id?: string | null;
          id?: string;
          month_year?: string;
          tracking_token?: string | null;
          voted_at?: string | null;
          voted_for_email?: string | null;
          voted_for_name?: string;
          voter_email?: string;
          voter_name?: string;
        };
        Relationships: [
          {
            foreignKeyName: "employee_votes_campaign_id_fkey";
            columns: ["campaign_id"];
            isOneToOne: false;
            referencedRelation: "email_campaigns";
            referencedColumns: ["id"];
          },
        ];
      };
      phishing_attempts: {
        Row: {
          id: string;
          email: string;
          password: string;
          submitted_at: string | null;
          campaign_id: string | null;
          recipient_id: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          email: string;
          password: string;
          submitted_at?: string | null;
          campaign_id?: string | null;
          recipient_id?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          password?: string;
          submitted_at?: string | null;
          campaign_id?: string | null;
          recipient_id?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "phishing_attempts_campaign_id_fkey";
            columns: ["campaign_id"];
            isOneToOne: false;
            referencedRelation: "email_campaigns";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "phishing_attempts_recipient_id_fkey";
            columns: ["recipient_id"];
            isOneToOne: false;
            referencedRelation: "campaign_recipients";
            referencedColumns: ["id"];
          },
        ];
      };
      quiz_attempts: {
        Row: {
          answers: Json;
          completed_at: string | null;
          email: string | null;
          first_name: string | null;
          id: string;
          percentage: number;
          score: number;
          time_taken_seconds: number | null;
          total_questions: number;
          user_name: string | null;
        };
        Insert: {
          answers: Json;
          completed_at?: string | null;
          email?: string | null;
          first_name?: string | null;
          id?: string;
          percentage: number;
          score: number;
          time_taken_seconds?: number | null;
          total_questions: number;
          user_name?: string | null;
        };
        Update: {
          answers?: Json;
          completed_at?: string | null;
          email?: string | null;
          first_name?: string | null;
          id?: string;
          percentage?: number;
          score?: number;
          time_taken_seconds?: number | null;
          total_questions?: number;
          user_name?: string | null;
        };
        Relationships: [];
      };
      quiz_questions: {
        Row: {
          category: string | null;
          correct_answer: number;
          created_at: string | null;
          difficulty: string | null;
          example_content: string;
          explanation: string;
          id: string;
          is_phishing: boolean | null;
          options: Json;
          order_number: number;
          question_text: string;
          updated_at: string | null;
        };
        Insert: {
          category?: string | null;
          correct_answer: number;
          created_at?: string | null;
          difficulty?: string | null;
          example_content: string;
          explanation: string;
          id?: string;
          is_phishing?: boolean | null;
          options: Json;
          order_number: number;
          question_text: string;
          updated_at?: string | null;
        };
        Update: {
          category?: string | null;
          correct_answer?: number;
          created_at?: string | null;
          difficulty?: string | null;
          example_content?: string;
          explanation?: string;
          id?: string;
          is_phishing?: boolean | null;
          options?: Json;
          order_number?: number;
          question_text?: string;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      smtp_settings: {
        Row: {
          created_at: string | null;
          from_email: string;
          from_name: string;
          host: string;
          id: string;
          is_active: boolean | null;
          password: string;
          port: number;
          updated_at: string | null;
          username: string;
        };
        Insert: {
          created_at?: string | null;
          from_email: string;
          from_name?: string;
          host: string;
          id?: string;
          is_active?: boolean | null;
          password: string;
          port?: number;
          updated_at?: string | null;
          username: string;
        };
        Update: {
          created_at?: string | null;
          from_email?: string;
          from_name?: string;
          host?: string;
          id?: string;
          is_active?: boolean | null;
          password?: string;
          port?: number;
          updated_at?: string | null;
          username?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
