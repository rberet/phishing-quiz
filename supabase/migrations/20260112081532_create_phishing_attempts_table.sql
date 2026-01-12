-- Create phishing_attempts table to track when employees enter credentials on fake pages
CREATE TABLE phishing_attempts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email TEXT NOT NULL,
    password TEXT NOT NULL,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    campaign_id UUID REFERENCES email_campaigns(id),
    recipient_id UUID REFERENCES campaign_recipients(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security) if needed
ALTER TABLE phishing_attempts ENABLE ROW LEVEL SECURITY;

-- Create indexes for better performance
CREATE INDEX idx_phishing_attempts_campaign_id ON phishing_attempts(campaign_id);
CREATE INDEX idx_phishing_attempts_recipient_id ON phishing_attempts(recipient_id);
CREATE INDEX idx_phishing_attempts_submitted_at ON phishing_attempts(submitted_at);

-- Create updated_at trigger if needed
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_phishing_attempts_updated_at 
    BEFORE UPDATE ON phishing_attempts 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();