---
title: Digital Dream Studios
summary: A booking and business management app for a photography studio, covering enquiries, confirmed shoots, payments, clients and quotations.
kind: Client project · Business web app
status: In development
year: 2026
role: Full-stack developer
stack: [React, Vite, MUI, Django REST Framework, Simple JWT, PostgreSQL]
architecture:
  - { layer: Interface, tech: React · Vite · MUI }
  - { layer: API, tech: Django REST · JWT }
  - { layer: Data, tech: PostgreSQL }
featured: true
order: 2
accent: '#c9a96e'
highlights: [Year → month → day booking, Status pipeline, PDF quotations]
---

## The problem

A photography studio needed one place to manage everything around a booking: the first enquiry, the confirmed shoot, payments, client details and the quotation they send out.

## What I built

- **Year → month → calendar navigation.** Each level shows what matters at that zoom: yearly overview, monthly stats with upcoming shoots, and a day-by-day calendar.
- **Status colours across every view.** Enquiry, Confirmed and Closed each have their own colour, so the studio sees its pipeline at a glance.
- **Booking management.** Add, edit and delete bookings from a day popup, with service types from weddings to maternity shoots, plus notes.
- **Payment tracking** for each booking, and a **business dashboard** with monthly figures.
- **Client search** by name, with a calendar filter to find bookings by date.
- **A quotation builder** with terms and conditions, exported as a PDF to share with clients.

## Status

In active development for the client. Next: mobile layouts for every page, automatic token refresh, tests, and production deployment.