# StreamVault

A cinematic, Netflix-inspired subscription SaaS platform built with **Next.js 16**, **Supabase**, and **Tailwind CSS v4**. Features three-tier subscriptions, a creator blog system, a fake payment flow, and role-based access control — all wrapped in a dark, premium UI.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-2.x-3ECF8E?style=flat-square&logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)

---

## Features

- **Netflix-style homepage** — animated hero, features grid, pricing section, FAQ accordion
- **Authentication** — sign up / log in via Supabase Auth with session persistence
- **User dashboard** — plan overview, feature access list, quick actions
- **Three subscription tiers** — Free, Basic ($9/mo), Premium ($19/mo)
- **Fake payment modal** — simulated card entry; stores last 4 digits + plan in Supabase
- **Creator blog** — public reading for all; posting locked to Basic/Premium users
- **Blog editor** — live preview mode, word count, excerpt auto-generation
- **Role-based access** — plan checked before allowing write operations
- **Fully responsive** — mobile-first layout across all pages

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 + custom CSS |
| Backend / Auth | Supabase |
| Animations | Framer Motion v12 |
| Icons | Lucide React |
| Fonts | Bebas Neue, DM Sans, DM Serif Display |

---

## Project Structure

```
streamvault/
├── app/
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Design system (colors, fonts, utilities)
│   ├── auth/
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── callback/route.ts     # Supabase auth callback handler
│   ├── dashboard/page.tsx
│   ├── pricing/page.tsx
│   ├── blog/
│   │   ├── page.tsx              # Blog listing with search
│   │   ├── new/page.tsx          # Create post (Basic/Premium only)
│   │   └── [id]/page.tsx         # Post detail + delete
│   └── faq/page.tsx
├── components/
│   ├── Navbar.tsx                # Sticky nav with scroll glass effect
│   ├── HeroSection.tsx           # Full-screen animated hero
│   ├── FeaturesSection.tsx       # Scroll-reveal feature cards
│   ├── PricingCards.tsx          # Monthly/annual toggle pricing
│   ├── FAQSection.tsx            # Accordion FAQ
│   ├── Footer.tsx
│   ├── PaymentModal.tsx          # Fake payment flow
│   └── BlogCard.tsx
├── lib/
│   └── supabaseClient.ts
├── types/
│   ├── database.ts               # Typed Supabase schema
│   └── index.ts                  # Plan types, PLANS config, PLAN_COLORS
└── supabase/
    └── schema.sql                # Run this in Supabase SQL editor
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/SanskaarUndale21/streamvault.git
cd streamvault
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Open the **SQL Editor** inside your project dashboard
3. Paste the entire contents of `supabase/schema.sql` and click **Run**
   - This creates the `users`, `payments`, and `blogs` tables with Row Level Security

### 4. Add environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Find both values in your Supabase project under **Settings → API**.

> **Tip:** In your Supabase dashboard go to **Authentication → Settings** and turn off **"Confirm email"** so users can log in immediately after signing up without needing to verify their email.

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Database Schema

### `users`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | References `auth.users` |
| `email` | text | |
| `name` | text | |
| `plan` | text | `free` / `basic` / `premium` |
| `created_at` | timestamptz | |

### `payments`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Auto-generated |
| `user_id` | uuid | References `users` |
| `plan` | text | Plan purchased |
| `card_last4` | text | Last 4 digits only — never the full number |
| `status` | text | Always `success` (demo) |
| `created_at` | timestamptz | |

### `blogs`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Auto-generated |
| `user_id` | uuid | References `users` |
| `title` | text | |
| `content` | text | Full post body |
| `excerpt` | text | Auto-generated first 160 chars |
| `created_at` | timestamptz | |
| `updated_at` | timestamptz | Auto-updated via DB trigger |

All tables have **Row Level Security** enabled. Policies are included in `schema.sql`.

---

## Subscription Plans

| Feature | Free | Basic | Premium |
|---|:---:|:---:|:---:|
| Read all blog posts | ✅ | ✅ | ✅ |
| Dashboard access | Limited | ✅ | ✅ |
| Create blog posts | ❌ | ✅ | ✅ |
| Content scheduling | ❌ | ❌ | ✅ |
| Advanced analytics | ❌ | ❌ | ✅ |
| Priority support 24/7 | ❌ | ❌ | ✅ |
| API access | ❌ | ❌ | ✅ |
| **Price** | $0 | $9/mo | $19/mo |

Annual billing saves 25% on paid plans.

---

## Payment System

The payment flow is **fully simulated** — no real charges happen. How it works:

1. User clicks **Upgrade** on a plan
2. A modal collects card number, name, expiry, and CVV (client-side only)
3. A 2-second fake processing delay runs
4. On "success", the `payments` table stores `user_id`, `plan`, `card_last4`, and timestamp
5. The `users` table updates the user's `plan` field
6. The dashboard immediately reflects the new plan

To add real payments, replace the modal logic in `components/PaymentModal.tsx` with a [Stripe Elements](https://stripe.com/docs/stripe-js) integration.

---

## Deployment on Vercel

1. Push your fork to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository
3. In **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**

No other configuration is needed — Next.js is auto-detected.

---

## Scripts

```bash
npm run dev      # Development server at localhost:3000
npm run build    # Production build
npm run start    # Run production build locally
npm run lint     # ESLint
```

---

## License

MIT — free to use, modify, and distribute.
