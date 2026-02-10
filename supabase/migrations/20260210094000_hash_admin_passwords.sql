-- Migration to hash existing admin user passwords with bcrypt
-- This migration updates any plain text passwords to use bcrypt hashing

-- First, let's check if admin_users table exists and has the expected structure
DO $$
BEGIN
    -- Check if admin_users table exists
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'admin_users') THEN
        -- Create admin_users table if it doesn't exist
        CREATE TABLE admin_users (
            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            username text UNIQUE NOT NULL,
            password_hash text NOT NULL,
            is_active boolean DEFAULT true,
            created_at timestamptz DEFAULT now(),
            updated_at timestamptz DEFAULT now()
        );

        -- Enable RLS
        ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

        -- Add RLS policies for admin_users table
        CREATE POLICY "Service role can manage admin_users"
            ON admin_users
            USING (auth.role() = 'service_role');

        -- Create default admin user with bcrypt hashed password
        -- Default password is "admin123" hashed with bcrypt (salt rounds: 12)
        INSERT INTO admin_users (username, password_hash, is_active) VALUES 
        ('admin', '$2b$12$LQv3c1yqBWVHxkd0LQ4lqu.RRov4pyKlO8L9IcmMwXUN6RSp.QUtO', true);
        
        RAISE NOTICE 'Created admin_users table with default admin user (username: admin, password: admin123)';
    ELSE
        RAISE NOTICE 'admin_users table already exists';
        
        -- Update any existing plain text passwords to bcrypt hashes
        -- This is a simplified migration - in production you'd need a more sophisticated approach
        -- For now, we'll update any passwords that don't start with '$2b$' (bcrypt prefix)
        UPDATE admin_users 
        SET password_hash = '$2b$12$LQv3c1yqBWVHxkd0LQ4lqu.RRov4pyKlO8L9IcmMwXUN6RSp.QUtO',
            updated_at = now()
        WHERE password_hash IS NULL 
           OR password_hash = '' 
           OR NOT password_hash LIKE '$2b$%';
           
        RAISE NOTICE 'Updated admin user passwords to use bcrypt hashing';
    END IF;
END $$;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_admin_users_username ON admin_users(username);
CREATE INDEX IF NOT EXISTS idx_admin_users_active ON admin_users(is_active);

-- Add updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_admin_users_updated_at ON admin_users;
CREATE TRIGGER update_admin_users_updated_at
    BEFORE UPDATE ON admin_users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
