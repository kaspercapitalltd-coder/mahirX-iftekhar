# Supabase Setup Guide

This guide details exactly how to configure your Supabase backend to work with The Capital Guru platform.

## 1. Create a Project

1. Go to [supabase.com](https://supabase.com/).
2. Create a new organization (if you don't have one) and a new project.
3. Choose a strong database password and select a region closest to your users (e.g., Mumbai for Indian users).
4. Wait for the database to provision.

## 2. Configure Authentication

1. In the Supabase Dashboard, go to **Authentication -> Providers**.
2. To enable Google Login (recommended), enable the Google Provider and configure your Client ID and Client Secret from the Google Cloud Console.
3. To enable standard Email login, ensure the "Email" option is enabled.
4. Go to **Authentication -> URL Configuration**.
5. Ensure your Site URL is set accurately (e.g., \`http://localhost:3000\` for local testing or your production URL). In production, also ensure redirect URLs such as \`https://yourdomain.com/auth/callback\` are added to the "Redirect URLs" list.

## 3. Apply the SQL Schema (Important)

We need to create the `users` and `subscriptions` tables.

1. Go to the **SQL Editor** in the Supabase Dashboard.
2. Click **New Query**.
3. Copy and paste the contents of `init.sql` (found in the root of this project).
4. Click **Run** to execute the query.

## 4. Get Your API Keys

You need two pieces of information to connect your Next.js frontend to Supabase:
1. Go to **Project Settings -> API**
2. Copy the **Project URL**. This is your `NEXT_PUBLIC_SUPABASE_URL`.
3. Copy the **anon / public** key. This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## 5. Configure Your Local Environment

Create a `.env.local` file in the root of your Next.js project and add your keys:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM_EMAIL=your_verified_domain_email_here
NEXT_PUBLIC_UPI_ID=mahir.7056@waaxis
```

## 6. Accessing the Admin Dashboard

By default, the first user you register will not have admin privileges.
To make a user an admin (so they can approve UTR payments):

1. Go to the **Table Editor** in Supabase.
2. Open the `users` table.
3. Find your user row.
4. Set the `is_admin` column to `true`.

You can now log in and navigate to `/admin` to approve or reject pending subscriptions.
