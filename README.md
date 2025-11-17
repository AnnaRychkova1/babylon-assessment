Зрозумів, ти хочеш **точну версію README в MD без зайвих додатків**. Ось переписаний варіант повністю англійською і у форматі Markdown:

````md
# Babylon Radio — Next.js (TypeScript) + Firebase Authentication

## Overview

This is a minimal TypeScript-based Next.js application demonstrating Email/Password authentication via Firebase. It includes:

- A login/register page with fields for Full Name, Email, and Password
- Firebase Authentication integration
- A protected Home page that greets the user by name and provides a Logout button

> Note: The goal of this assessment is functionality, not polished UI.

## Files provided

The repository contains a full example using the Next.js App Router (Next 13+) and TypeScript. Key files:

- `lib/firebase.ts` — Firebase initialization and exported `auth` instance
- `components/LoginForm.tsx` — Client component handling registration & login
- `app/login/page.tsx` — Login page (client)
- `app/home/page.tsx` — Home page (client)
- `app/layout.tsx` — Root layout
- `styles/globals.css` — Minimal styles

## Local setup

1. Copy `.env.local.example` to `.env.local` and add your Firebase config values from the Firebase Console.

2. Install dependencies:

```bash
npm install
```
````

3. Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/login`.

## Firebase setup

Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).

In your project, enable **Authentication → Sign-in method → Email/Password**.

Get the app configuration from **Project settings → General → Your apps** and add it to `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Author

Anna Rychkova — assessment for Babylon Radio
