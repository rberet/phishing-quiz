-- Migration to tighten Row Level Security policies for better security
-- This migration restricts access to sensitive operations and data

-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Authenticated users can insert questions" ON quiz_questions;
DROP POLICY IF EXISTS "Authenticated users can update questions" ON quiz_questions;
DROP POLICY IF EXISTS "Authenticated users can delete questions" ON quiz_questions;

-- Create more restrictive policies for quiz_questions
-- Only service role (admin operations) can modify questions
CREATE POLICY "Service role can manage quiz questions"
  ON quiz_questions
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Anon users can still view questions for taking the quiz
-- (This policy already exists: "Anyone can view quiz questions")

-- Update quiz_attempts policies to be more privacy-conscious
-- Keep the existing policies but add admin access
CREATE POLICY "Service role can manage quiz attempts"
  ON quiz_attempts
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Add RLS for campaign-related tables if they exist
DO $$
BEGIN
    -- Email campaigns table
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'email_campaigns') THEN
        ALTER TABLE email_campaigns ENABLE ROW LEVEL SECURITY;
        
        CREATE POLICY "Service role can manage email campaigns"
          ON email_campaigns
          FOR ALL
          TO service_role
          USING (true)
          WITH CHECK (true);
    END IF;

    -- Campaign recipients table
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'campaign_recipients') THEN
        ALTER TABLE campaign_recipients ENABLE ROW LEVEL SECURITY;
        
        CREATE POLICY "Service role can manage campaign recipients"
          ON campaign_recipients
          FOR ALL
          TO service_role
          USING (true)
          WITH CHECK (true);
          
        -- Allow public access for voting links (via tracking token)
        CREATE POLICY "Public can access recipients by tracking token"
          ON campaign_recipients
          FOR SELECT
          TO anon
          USING (tracking_token IS NOT NULL);
    END IF;

    -- Employee votes table
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'employee_votes') THEN
        ALTER TABLE employee_votes ENABLE ROW LEVEL SECURITY;
        
        CREATE POLICY "Service role can manage employee votes"
          ON employee_votes
          FOR ALL
          TO service_role
          USING (true)
          WITH CHECK (true);
          
        -- Allow public to insert votes (for voting functionality)
        CREATE POLICY "Public can insert votes"
          ON employee_votes
          FOR INSERT
          TO anon
          WITH CHECK (true);
    END IF;

    -- Phishing attempts table
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'phishing_attempts') THEN
        ALTER TABLE phishing_attempts ENABLE ROW LEVEL SECURITY;
        
        CREATE POLICY "Service role can manage phishing attempts"
          ON phishing_attempts
          FOR ALL
          TO service_role
          USING (true)
          WITH CHECK (true);
          
        -- Allow public to insert phishing attempts (for simulation functionality)
        CREATE POLICY "Public can insert phishing attempts"
          ON phishing_attempts
          FOR INSERT
          TO anon
          WITH CHECK (true);
    END IF;

    -- SMTP settings table
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'smtp_settings') THEN
        ALTER TABLE smtp_settings ENABLE ROW LEVEL SECURITY;
        
        CREATE POLICY "Service role can manage smtp settings"
          ON smtp_settings
          FOR ALL
          TO service_role
          USING (true)
          WITH CHECK (true);
    END IF;

END $$;

-- Additional security constraints
-- Ensure admin_users table has proper constraints if it exists
DO $$
BEGIN
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'admin_users') THEN
        -- Add constraint to ensure password_hash is not empty
        ALTER TABLE admin_users 
        ADD CONSTRAINT password_hash_not_empty 
        CHECK (password_hash IS NOT NULL AND password_hash != '');
        
        -- Add constraint to ensure username is not empty
        ALTER TABLE admin_users 
        ADD CONSTRAINT username_not_empty 
        CHECK (username IS NOT NULL AND username != '');
        
        -- Add constraint to ensure usernames are reasonable length
        ALTER TABLE admin_users 
        ADD CONSTRAINT username_length 
        CHECK (length(username) >= 3 AND length(username) <= 50);
    END IF;
END $$;

-- Add additional indexes for performance
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_email ON quiz_attempts(email);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_percentage ON quiz_attempts(percentage DESC);

-- Add indexes for campaign tables if they exist
DO $$
BEGIN
    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'campaign_recipients') THEN
        CREATE INDEX IF NOT EXISTS idx_campaign_recipients_campaign_id ON campaign_recipients(campaign_id);
        CREATE INDEX IF NOT EXISTS idx_campaign_recipients_tracking_token ON campaign_recipients(tracking_token);
        CREATE INDEX IF NOT EXISTS idx_campaign_recipients_email ON campaign_recipients(email);
    END IF;

    IF EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'phishing_attempts') THEN
        CREATE INDEX IF NOT EXISTS idx_phishing_attempts_campaign_id ON phishing_attempts(campaign_id);
        CREATE INDEX IF NOT EXISTS idx_phishing_attempts_submitted_at ON phishing_attempts(submitted_at DESC);
    END IF;
END $$;
