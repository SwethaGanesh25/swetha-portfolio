---
title: ShopMate
summary: A full-stack e-commerce store with a customer storefront, Stripe checkout, order tracking and an admin dashboard.
kind: Personal project · E-commerce
status: Source on GitHub
year: 2026
role: Solo developer
stack: [React, React Router, Bootstrap 5, Django REST Framework, JWT, Stripe, MySQL]
architecture:
  - { layer: Interface, tech: React · Bootstrap }
  - { layer: API, tech: Django REST · 6 apps }
  - { layer: Data, tech: MySQL }
integrations: [Stripe]
repoUrl: https://github.com/SwethaGanesh25/ShopMate-App
featured: true
order: 3
accent: '#8b5cf6'
highlights: [Stripe payment intents, JWT role routing, Admin analytics]
---

## Overview

My first complete full-stack project, built solo in 30 days. The backend is split into six Django apps (accounts, products, cart, orders, payments and admin panel), and the React frontend talks to it through a single API service layer.

## Customer side

- **JWT login**, with the user's role deciding whether they land in the store or the admin dashboard.
- **Product browsing** with search, category, price range, minimum rating and sorting.
- **Product pages** with stock, quantity selection and reviews.
- **Cart and a two-step checkout:** shipping address, then card payment with Stripe.
- **Order history** with status filters and a tracking timeline.

## Admin side

- **Overview** of revenue, orders, customers and products, with an order status breakdown.
- **Order management** with filters and status updates.
- **Product and customer tables**, including order count and total spent per customer.

## Payments

The React app collects card details with Stripe's card element and creates a payment intent. The Django backend confirms the payment with Stripe before the order is marked as paid, so the frontend is never trusted on its own.