/*
  # Phishing Quiz Application Database Schema

  ## Overview
  This migration creates the database structure for a phishing awareness quiz application
  with admin functionality to manage questions and track user performance.

  ## New Tables
  
  ### `quiz_questions`
  Stores all phishing quiz questions with their answers and explanations
  - `id` (uuid, primary key) - Unique identifier for each question
  - `question_text` (text) - The main question text
  - `example_content` (text) - Example email/message/URL to analyze
  - `options` (jsonb) - Array of answer options
  - `correct_answer` (integer) - Index of the correct answer (0-based)
  - `explanation` (text) - Detailed explanation of the correct answer
  - `difficulty` (text) - Question difficulty level (easy, medium, hard)
  - `category` (text) - Type of phishing (email, url, message, etc.)
  - `order_number` (integer) - Display order for questions
  - `created_at` (timestamptz) - Timestamp of question creation
  - `updated_at` (timestamptz) - Timestamp of last update

  ### `quiz_attempts`
  Tracks user quiz attempts and scores
  - `id` (uuid, primary key) - Unique identifier for each attempt
  - `user_name` (text) - Name of the person taking the quiz (optional)
  - `score` (integer) - Total correct answers
  - `total_questions` (integer) - Total number of questions in the quiz
  - `percentage` (decimal) - Score as percentage
  - `answers` (jsonb) - User's answers and correctness
  - `completed_at` (timestamptz) - When the quiz was completed
  - `time_taken_seconds` (integer) - Time taken to complete quiz

  ## Security
  - Enable RLS on all tables
  - Allow public read access to quiz_questions (for taking the quiz)
  - Allow anyone to insert quiz_attempts (for recording scores)
  - Restrict quiz_questions modifications to authenticated users only (admin)
  - Allow public read of quiz_attempts for leaderboard functionality
*/

CREATE TABLE IF NOT EXISTS quiz_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_text text NOT NULL,
  example_content text NOT NULL,
  options jsonb NOT NULL,
  correct_answer integer NOT NULL,
  explanation text NOT NULL,
  difficulty text DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  category text DEFAULT 'email' CHECK (category IN ('email', 'url', 'message', 'social', 'phone')),
  order_number integer NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_name text DEFAULT '',
  score integer NOT NULL,
  total_questions integer NOT NULL,
  percentage decimal(5,2) NOT NULL,
  answers jsonb NOT NULL,
  completed_at timestamptz DEFAULT now(),
  time_taken_seconds integer DEFAULT 0
);

ALTER TABLE quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view quiz questions"
  ON quiz_questions
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert questions"
  ON quiz_questions
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update questions"
  ON quiz_questions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete questions"
  ON quiz_questions
  FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can view quiz attempts"
  ON quiz_attempts
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert quiz attempts"
  ON quiz_attempts
  FOR INSERT
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_quiz_questions_order ON quiz_questions(order_number);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_completed ON quiz_attempts(completed_at DESC);

INSERT INTO quiz_questions (question_text, example_content, options, correct_answer, explanation, difficulty, category, order_number) VALUES
(
  'Is this email legitimate or a phishing attempt?',
  'From: security@paypa1-alerts.com
Subject: Urgent: Verify Your Account Now!

Dear Valued Customer,

Your PayPal account has been temporarily suspended due to unusual activity. Click here immediately to verify your identity: http://paypa1-secure.com/verify

Failure to verify within 24 hours will result in permanent account closure.

PayPal Security Team',
  '["Legitimate email", "Phishing attempt", "Spam but harmless", "Cannot determine"]',
  1,
  'This is a phishing attempt. Red flags: 1) Suspicious sender domain (paypa1 instead of paypal), 2) Creates urgency and fear, 3) Suspicious URL, 4) Generic greeting instead of your name, 5) Threatens account closure.',
  'easy',
  'email',
  1
),
(
  'What is the main red flag in this URL?',
  'https://www.micros0ft-support.com/account/login',
  '["The URL is completely safe", "Uses zero (0) instead of letter O", "Domain is too long", "HTTPS makes it suspicious"]',
  1,
  'The URL uses a zero (0) instead of the letter O in "microsoft". This is a common phishing technique called typosquatting. The legitimate Microsoft domain is microsoft.com, not micros0ft-support.com.',
  'easy',
  'url',
  2
),
(
  'Is this text message from your bank legitimate?',
  'SMS from: +1-555-0199
"ALERT: Unusual activity detected on your Bank of America account. Verify now: bit.ly/boa-verify-2847 or your card will be blocked."',
  '["Yes, banks commonly use SMS alerts", "No, this is likely a phishing scam", "Yes, but only if you have alerts enabled", "Cannot determine from this information"]',
  1,
  'This is a phishing scam. Red flags: 1) Uses a shortened URL (bit.ly) which hides the real destination, 2) Creates urgency with threats, 3) Banks typically don''t ask you to verify via text message links, 4) The number appears unofficial.',
  'medium',
  'message',
  3
),
(
  'Which element of this email is the MOST suspicious?',
  'From: admin@company-internal.com
Subject: Password Reset Required

Hello,

As part of our new security policy, all employees must reset their passwords by clicking this link: https://password-reset.company-secure.net

Your IT Department',
  '["The sender email domain", "The generic greeting", "The external password reset link", "All of the above"]',
  3,
  'All elements are suspicious. However, the most critical red flag is the external password reset link. Legitimate IT departments use internal systems, not external websites. The domain mismatch (company-internal.com vs company-secure.net) is also concerning.',
  'medium',
  'email',
  4
),
(
  'Is this LinkedIn connection request suspicious?',
  'From: LinkedIn <notifications@linkedin.com>
"John Smith wants to connect. John is CEO at Microsoft. View Profile: https://linkedln.com/in/john-smith-ceo"

Note: The link uses "linkedln" (L-N) not "linkedin"',
  '["No, it is from LinkedIn official email", "Yes, the URL has a typo", "No, CEOs often reach out", "Cannot tell without more info"]',
  1,
  'This is suspicious due to URL typosquatting. The link uses "linkedln" (with L and N) instead of "linkedin". Even though the sender appears legitimate, attackers can spoof email addresses. Always check links carefully before clicking.',
  'hard',
  'social',
  5
),
(
  'What should you do with this email?',
  'From: noreply@amazon-security.net
Subject: Your order #2847-9384-2847

Your recent order for iPhone 15 Pro ($1,299) will be shipped tomorrow. If you did not make this purchase, cancel here: http://amzn-cancel.net/order/2847',
  '["Click the link to cancel the fraudulent order", "Forward to Amazon official support", "Delete and ignore it", "Reply asking for more details"]',
  1,
  'Forward it to Amazon''s official phishing report email (stop-spoofing@amazon.com) or report through your Amazon account. Never click links in suspicious emails. The domain "amazon-security.net" is not official, and this is a common phishing tactic using fake orders.',
  'medium',
  'email',
  6
),
(
  'Identify the phishing technique used in this scenario:',
  'You receive a call from "Windows Technical Support" saying your computer is infected with viruses. They ask you to install remote access software so they can fix it.',
  '["Vishing (Voice Phishing)", "Smishing (SMS Phishing)", "Whaling", "Pharming"]',
  0,
  'This is Vishing (Voice Phishing) - phishing conducted via phone calls. Microsoft/Windows never makes unsolicited calls about computer problems. This scam aims to gain remote access to your computer or steal personal information.',
  'easy',
  'phone',
  7
),
(
  'Is this password reset email legitimate?',
  'From: no-reply@accounts.google.com
Subject: Password Reset Request

Someone requested a password reset for your Google Account (yourname@gmail.com).

If this was you, use this code: 847293
If not, ignore this email.

This code expires in 10 minutes.

Google Accounts Team',
  '["Yes, it appears legitimate", "No, definitely phishing", "Cannot determine", "Only legitimate if you requested it"]',
  3,
  'This email appears legitimate based on the official sender, specific account mention, and security best practices (code instead of link, expiration time). However, it is only legitimate if YOU requested the reset. If you didn''t, ignore it or report it.',
  'hard',
  'email',
  8
),
(
  'What is wrong with this Facebook message?',
  'Message from "Facebook Security Team":
"Your account will be deleted in 24 hours due to copyright violation. Click here to appeal: facebook-appeal-center.com/verify?id=928475"',
  '["Nothing, Facebook sends these notices", "External domain used instead of facebook.com", "Facebook doesn''t delete accounts this way", "Both B and C"]',
  3,
  'Both B and C are correct. Facebook would never use an external domain like "facebook-appeal-center.com" - they use facebook.com or official subdomains. Additionally, Facebook has a formal process for violations that doesn''t involve threatening immediate deletion via messages.',
  'medium',
  'social',
  9
),
(
  'Which of these is a legitimate two-factor authentication request?',
  'Option A: Email saying "Someone is trying to access your account. Reply with your 2FA code to block them."
Option B: App notification: "Login attempt from New York. Approve or Deny?"
Option C: Text: "Your verification code is 739284. Never share this code with anyone."',
  '["Only Option A", "Only Option B", "Options B and C", "All three options"]',
  2,
  'Options B and C are legitimate 2FA patterns. Option A is phishing - you should NEVER share your 2FA code with anyone, including via email replies. Legitimate services send you codes to enter on their website, or use push notifications for approval.',
  'hard',
  'message',
  10
),
(
  'Is this PayPal email suspicious?',
  'From: service@paypal.com
Subject: Receipt for Your Payment

You sent a payment of $549.99 to TechStore Solutions.

Transaction ID: 7HJ89K4L5M6N
View transaction details in your PayPal account.

[View Details Button - links to paypal.com]',
  '["Yes, PayPal never sends receipts", "No, but verify by logging in separately", "Yes, the transaction ID format is wrong", "No, it is completely safe"]',
  1,
  'While this email appears legitimate (correct domain, professional format), you should NEVER trust payment notifications in email alone. Always verify by logging into your PayPal account directly (not through email links) to check for unauthorized transactions.',
  'medium',
  'email',
  11
),
(
  'What makes this URL dangerous?',
  'https://www.google.com@phishing-site.com/search',
  '["It uses HTTPS so it is safe", "The @ symbol redirects to phishing-site.com", "Google.com appears in the URL", "Nothing is dangerous about it"]',
  1,
  'The @ symbol in a URL means everything before it is treated as credentials/username, and the actual domain is after the @. So this URL goes to "phishing-site.com", not "google.com". This is a deceptive technique to trick users.',
  'hard',
  'url',
  12
),
(
  'Identify the social engineering tactic:',
  'Email: "Hi! I am from the new marketing team on Floor 3. Can you send me the client contact list? Our manager Sarah Chen said you have it. Thanks!"',
  '["Pretexting - creating a fabricated scenario", "Baiting - offering something enticing", "Tailgating - following someone physically", "Quid pro quo - offering a service"]',
  0,
  'This is Pretexting - the attacker creates a believable scenario (new employee, mentions specific manager name) to manipulate you into sharing confidential information. Always verify requests through official channels, even if they mention people you know.',
  'medium',
  'email',
  13
),
(
  'Should you trust this browser security warning?',
  'A pop-up appears while browsing: "VIRUS ALERT! Your computer is infected with (3) viruses. Your personal data is at risk. Download PC Cleaner Pro now to remove threats. [Download Now]"',
  '["Yes, download the cleaner immediately", "No, this is a scareware scam", "Yes, but scan first with antivirus", "Partially - check reviews first"]',
  1,
  'This is scareware - fake security warnings designed to trick you into downloading malware or paying for fake software. Legitimate antivirus software doesn''t advertise through browser pop-ups. Close the pop-up and run your actual antivirus if concerned.',
  'easy',
  'message',
  14
),
(
  'What is the biggest red flag in this email?',
  'From: ceo@company.com
Subject: Urgent Wire Transfer Needed

I am in a meeting with clients and need you to wire $15,000 to this account immediately for the deal. I cannot talk now. Please confirm when done.

Account: 8472-9384-2847
Bank: International Trust Bank

CEO Name',
  '["The urgency and pressure", "Request to wire money via email", "CEO unable to talk/verify", "All of the above are major red flags"]',
  3,
  'All of these are major red flags for a Business Email Compromise (BEC) attack. Even if the email appears to come from your CEO, always verify unusual financial requests through a separate communication channel (call them directly, in person, etc.). Never wire money based solely on email.',
  'hard',
  'email',
  15
);
