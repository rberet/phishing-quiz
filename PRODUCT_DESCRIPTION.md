# Phishing Quiz — Cybersecurity Training Platform

## Purpose

Phishing Quiz is an interactive cybersecurity training platform designed to help employees identify phishing attacks. It provides simulated email scenarios, educational modules, and diagnostic quizzes to improve organizational security awareness and measure vulnerability to social engineering threats.

## Key Features

- **Phishing Simulations**: Realistic email simulation cards mimicking Gmail/Outlook for user classification practice.
- **Interactive Quizzes**: Randomized phishing scenarios with timed assessments and detection rate scoring.
- **Security Academy**: Educational curriculum with interactive markdown-based lessons on threat identification and mitigation.
- **Campaign Management**: Admin dashboard for orchestrating bulk phishing simulation email campaigns.
- **Email Dispatch**: Server-side SMTP integration with batching, rate limiting, and drip cycle scheduling over 7-day periods.
- **Tracking & Analytics**: Unique tracking tokens per recipient for measuring click-through rates and vulnerability metrics.
- **Leaderboard**: Performance metrics and aggregate success rate analytics across teams.
- **URL Inspection**: Hover-based link highlighting mechanic teaching users to verify URLs before clicking.
- **Campaign Templates**: Pre-built social engineering lures (e.g., "Employee of the Month") for realistic simulations.
- **Admin Dashboard**: Threat analytics, campaign lifecycle management, and team performance monitoring.
- **Masked Password Storage**: Security-conscious handling of captured phishing form inputs.
- **Multi-Channel Notifications**: Configurable notification system for campaign events and results.

## Technology Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Supabase (Auth, Database), Redis (ioredis)
- **Email**: Nodemailer with batched SMTP dispatch
- **Validation**: Zod
- **UI Components**: Radix UI, Lucide React
