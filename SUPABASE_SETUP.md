# Supabase Setup Guide

This guide will help you set up Supabase for the Portfolio Builder application.

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose an organization and enter project details:
   - **Name**: Portfolio Builder (or your preferred name)
   - **Database Password**: Choose a strong password
   - **Region**: Select the closest region to your users
4. Click "Create new project"
5. Wait for the project to be provisioned (usually 1-2 minutes)

## 2. Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** (looks like `https://xxxxxxxxxxxxx.supabase.co`)
   - **Project API Keys** > **anon public** (starts with `eyJ...`)

## 3. Configure Environment Variables

1. In your Portfolio Builder project root, create/update `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

2. Replace the values with your actual Supabase credentials

## 4. Set Up Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy and paste the entire content from `supabase/schema.sql`
4. Click **Run** to execute the schema

### What the schema creates:
- **profiles** table: User profile information
- **portfolios** table: Saved portfolio data
- **Row Level Security (RLS)** policies for data protection
- **Triggers** for automatic profile creation and timestamp updates

## 5. Verify Setup

1. Go to **Database** > **Tables** in your Supabase dashboard
2. You should see two new tables:
   - `profiles`
   - `portfolios`
3. Each table should have RLS enabled (green shield icon)

## 6. Test Authentication

1. Start your Next.js application: `npm run dev`
2. Navigate to [http://localhost:3000](http://localhost:3000)
3. Click on the navbar to access **Sign In**
4. Try creating a new account
5. Check your Supabase dashboard > **Authentication** > **Users** to see the new user

## 7. Optional: Email Configuration

For production use, you may want to configure email settings:

1. Go to **Authentication** > **Settings**
2. Configure your email provider (SMTP settings)
3. Customize email templates for signup confirmation, password reset, etc.

## Security Features

The setup includes several security measures:

- **Row Level Security (RLS)**: Users can only access their own data
- **Email confirmation**: Optional email verification for new accounts
- **Secure by default**: All API requests are authenticated
- **Automatic profile creation**: User profiles are created automatically on signup

## Troubleshooting

### Common Issues:

1. **"Invalid API key"**: Double-check your environment variables
2. **Tables not found**: Ensure you ran the schema SQL completely
3. **Permission denied**: RLS policies might not be set up correctly
4. **CORS errors**: Make sure you're using the correct Supabase URL

### Getting Help:

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Community Discord](https://discord.supabase.com)
- [GitHub Issues](https://github.com/supabase/supabase/issues)

## Production Deployment

When deploying to production:

1. Set the same environment variables in your hosting platform
2. Consider upgrading your Supabase plan for higher limits
3. Set up custom domain (optional)
4. Configure email providers for authentication emails
5. Monitor usage in the Supabase dashboard

Your Portfolio Builder is now ready with full backend functionality! 🚀