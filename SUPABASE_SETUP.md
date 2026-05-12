# Supabase Setup Guide — The Capital Guru

Follow these steps to configure your backend:

## 1. Project Initialization
- Create a new project on [Supabase.com](https://supabase.com).
- Copy the `Project URL` and `Anon Key` to your `.env` file.

## 2. Database Setup
- Open the **SQL Editor** in Supabase.
- Paste and run the contents of `init.sql` from the root directory.
- This will create the `subscriptions` table and setup Row Level Security (RLS).

## 3. Storage Configuration
- Go to the **Storage** tab in Supabase.
- Create a new bucket named `payment-screenshots`.
- Set the bucket to **Public**.
- Add the following policies:
  - **Select**: Allow public access.
  - **Insert**: Allow access for authenticated users only.

## 4. Authentication
- Enable **Email Auth** in the Authentication settings.
- Disable "Confirm Email" if you want instant access for users during development.
- Add your development URL to the **Redirect URLs** if using OAuth (but we are using Email for now).

## 5. Admin Access
To make yourself an admin and access `/admin`:
- Go to **Table Editor** -> `auth` schema -> `users` table.
- Find your user ID and set `is_admin` to `true`.

## 6. Environment Variables
Ensure your `.env` (or Vercel environment variables) include:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key (optional, for admin actions)
RESEND_API_KEY=your_resend_apiKey
```
