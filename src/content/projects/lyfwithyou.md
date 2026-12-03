---
title: LyfWithYou
summary: A verified matrimony platform for young people in Chennai. A real person checks every profile before anyone else can see it.
kind: Client project · Full-stack web app
status: Live · Pre-launch
year: 2026
role: Full-stack developer
stack: [Django 6, Django REST Framework, PostgreSQL, Daphne, React, Vite, MUI, TanStack Query, Zod, Razorpay, Gemini API, GitHub CI]
architecture:
  - { layer: Interface, tech: React · Vite · MUI }
  - { layer: API, tech: Django REST · 11 apps }
  - { layer: Data, tech: PostgreSQL }
  - { layer: Deploy, tech: Hostinger VPS · LiteSpeed }
integrations: [Razorpay, Gemini API]
liveUrl: https://lyfwithyou.com
featured: true
order: 1
accent: '#c8664a'
highlights: [11 Django domain apps, Server-side privacy rules, Razorpay + Gemini]
---

## The problem

Big matrimony platforms are full of fake profiles, expose private details, and feel dated to people under 30. The client wanted a Chennai-only platform, open to every community and built for marriage rather than dating, with trust and privacy designed into every step.

## What I built

- **Passwordless login** with a one-time code sent by email. Codes are hashed, rate-limited and expire. Email instead of SMS keeps running costs at zero.
- **A profile wizard** that saves every step on its own: basics, marriage plans, career, family, horoscope upload and NRI details. It's driven entirely by config, so a new field means new config, not new code.
- **Moderation before anything goes live.** A moderator approves every profile and photo, and members verify with a selfie in a random pose, so a copied photo can't pass.
- **Two-way matching.** Daily picks show only people who fit your preferences *and* whose preferences you fit.
- **Search with 15+ filters.** Private fields like income only match members who chose to share them.
- **Interest-first chat.** Chat opens only after both people accept, and phone numbers and emails are blocked in messages to stop scams.
- **Silent safety tools.** Blocking, reporting and declines never notify the other person. Photo location data is stripped, and deleting an account removes everything, in line with India's DPDP Act.
- **Paid plans through Razorpay**, with GST at checkout, and an **AI "About me"** that rewrites a member's own words into a clean profile paragraph using Gemini.
- **An admin panel** for moderators: profiles, photos, verifications, reports and bans.

## Engineering decisions

- **Business logic lives in a service layer.** Eleven domain apps each keep their rules in `services.py`, so views stay thin and the rules are testable on their own.
- **Privacy is enforced on the server, not the UI.** Blocked users, private fields and visibility rules are filtered out of every API response, not just hidden on screen.
- **Config-driven frontend.** Wizard steps, form fields, filters and match lists are all defined in config, with a 300-line limit per file enforced by lint.
- **CI on every push** runs ruff and pytest through GitHub CI.

## Status

Deployed to production and in pre-launch testing with seeded sample profiles. Next: real-user launch, photo storage on Cloudflare R2, and legal pages.