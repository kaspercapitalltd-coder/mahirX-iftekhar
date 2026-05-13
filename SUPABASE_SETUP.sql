-- ==========================================
-- THE CAPITAL GURU - SUPABASE DATABASE BUNDLE
-- ==========================================
-- This script sets up the entire database architecture for The Capital Guru terminal.

-- 1. USERS PROFILE TABLE
-- Syncs with auth.users to store profile data and admin status.
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone TEXT,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Policies for public.users
CREATE POLICY "Users can view their own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- 2. SUBSCRIPTIONS TABLE
-- Tracks payment intent, UTR verification, and active terminal access.
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  plan_name TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'rejected', 'expired')),
  utr_number TEXT NOT NULL,
  full_name TEXT,
  email TEXT,
  whatsapp_number TEXT,
  telegram_id TEXT,
  telegram_invite_link TEXT,
  rejection_reason TEXT,
  starts_at TIMESTAMP WITH TIME ZONE,
  ends_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Policies for public.subscriptions
CREATE POLICY "Users can view their own subscriptions" ON public.subscriptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own subscriptions" ON public.subscriptions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Admin Overrides (IMPORTANT: Ensure is_admin = true in users table)
CREATE POLICY "Admins can view all subscriptions" ON public.subscriptions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE public.users.id = auth.uid() AND public.users.is_admin = true
    )
  );

CREATE POLICY "Admins can update all subscriptions" ON public.subscriptions
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE public.users.id = auth.uid() AND public.users.is_admin = true
    )
  );

-- 3. AUTOMATION: AUTH SYNC
-- Automatically create a profile entry when a new user signs up.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name)
  VALUES (
    new.id, 
    new.email, 
    COALESCE(new.raw_user_meta_data->>'full_name', 'Strategist')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for auth sync
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ==========================================
-- POST-SETUP ACTIONS (HIGH PRIORITY)
-- ==========================================

-- A. PROMOTE TO ADMIN
-- To access the terminal admin panel, run this for your email:
-- UPDATE public.users SET is_admin = true WHERE email = 'your-email@example.com';

-- B. RESEND SMTP INTEGRATION (For System Emails)
-- 1. In Supabase Dash: Project Settings -> Auth -> SMTP
-- 2. Host: smtp.resend.com
-- 3. Port: 465 (SSL)
-- 4. User: resend
-- 5. Password: [Your Resend API Key]
-- 6. Sender: [Your Verified Domain Email]

-- C. SITE URLS
-- In Supabase Dash: Project Settings -> Auth -> Site URL
-- Set Site URL to your staging/production link.
