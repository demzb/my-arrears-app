# Arrears Management Tool for the Government of The Gambia

This is a Next.js application for recording and managing arrears. It uses Supabase for authentication and database.

## Features

- User authentication with Supabase
- Role-based access control (admin, clerk)
- Record, view, edit, and delete arrears
- Dashboard with arrears list

## Prerequisites

- Node.js (version 18 or later)
- Supabase account ([create one here](https://supabase.com))

## Quick Start

### 1. Set up Supabase Project

- Create a new Supabase project at [supabase.com](https://supabase.com)
- Go to Settings > API and copy your Project URL and Anon Key

### 2. Create Database Tables

In your Supabase project, go to SQL Editor and run these queries:

**profiles table:**
```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT DEFAULT 'clerk' CHECK (role IN ('admin', 'clerk')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**arrears table:**
```sql
CREATE TABLE arrears (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  debtor_name TEXT NOT NULL,
  amount DECIMAL NOT NULL,
  due_date DATE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'overdue')),
  description TEXT,
  recorded_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 4. Install Dependencies and Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you'll be redirected to the login page.

## Usage

1. Sign up or log in with your Supabase credentials
2. Navigate to the dashboard to view arrears
3. Click "Add Arrear" to create a new record
4. Use the Edit link to modify arrears
5. Admin users can manage other users

## Development

- Frontend is built with Next.js 15 and React 19
- Styling uses Tailwind CSS
- Authentication with Supabase
- Database hosted on Supabase

## Deployment

To deploy on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel settings
4. Deploy!

For other platforms, ensure they support Next.js and that environment variables are properly configured.

## Support

For issues or questions, refer to the documentation:
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
