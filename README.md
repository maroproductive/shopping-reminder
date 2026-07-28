# Nudge — Shopping Reminder App

A dark-mode, mobile-first app for remembering what to buy — today, tomorrow, or months from now.

Built with React + Vite + TypeScript + Tailwind CSS, with Supabase as the optional backend (auth, database, storage). Works fully offline on localStorage even without Supabase configured.

## What's included

- Home screen with reminders grouped by Today / Tomorrow / Upcoming / Overdue
- Add reminder in one screen: name, category, date, time, priority, store, price, notes, repeat
- Swipe right to mark purchased, swipe left to delete, double-tap to edit
- Calendar tab with month view and dot markers
- Purchased history with stats (pending, purchased, overdue, estimated spend)
- Search and filters (today / tomorrow / week / month / priority)
- Settings: dark mode toggle, notification prefs, default reminder time, export/import JSON
- Installable as a PWA with a custom icon
- Supabase-ready: works offline-first, syncs automatically once you add credentials

**Not included yet** (left for a later pass, as noted in the brief): voice input, barcode scanner, OCR from receipts, AI natural-language input, home screen widgets, real push notifications, multi-device cloud sync UI polish. Local reminder scheduling notifications are stubbed (browser Notifications API is easy to wire in `App.tsx` when you're ready).

## 1. Install dependencies

```bash
npm install
```

## 2. (Optional but recommended) Set up Supabase

Without this, the app still works — it just stores reminders in the browser's localStorage only.

1. Create a free project at [supabase.com](https://supabase.com).
2. In the SQL editor, run:

```sql
create table shopping_reminders (
  id uuid primary key,
  item_name text not null,
  category text not null,
  reminder_date date not null,
  reminder_time text,
  priority text not null check (priority in ('high','medium','low')),
  status text not null default 'pending' check (status in ('pending','buying','purchased','cancelled')),
  store text,
  estimated_price numeric,
  notes text,
  photo_url text,
  repeat_type text not null default 'never',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table shopping_reminders enable row level security;

-- Open policy for a single-user/demo app. Tighten this once you add auth.
create policy "Allow all" on shopping_reminders for all using (true) with check (true);
```

3. Create a storage bucket named `photos` if you want photo uploads (Storage → New bucket → public).
4. Copy `.env.example` to `.env.local` and fill in your project URL and anon key from Project Settings → API.

## 3. Run locally

```bash
npm run dev
```

## 4. Push to GitHub

```bash
cd shopping-reminder
git init
git add .
git commit -m "Initial commit: Nudge shopping reminder app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

(Create the empty repo on GitHub first at github.com/new — don't initialize it with a README, or the push above will conflict.)

## 5. Deploy to Vercel

Easiest path — no local build needed:

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo you just pushed.
2. Vercel auto-detects Vite. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. If you set up Supabase, add the two env vars under **Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Click **Deploy**.

Every future push to `main` auto-deploys.

## Project structure

```
src/
  components/     Reusable UI: cards, nav, add-reminder sheet, FAB, search/filters
  screens/        Home, Calendar, Purchased, Settings
  hooks/          useReminders — local + Supabase data layer
  lib/            supabase.ts client
  data/           categories, priority, status reference data
  types.ts        Shared TypeScript types
public/
  icon-192.png, icon-512.png, favicon.png   Custom app icon (tag + checkmark mark)
```
