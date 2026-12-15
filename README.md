<div align="center">

<img src="apps/web/public/brokeros-logo.png" alt="BrokerOS Logo"/>

<p align="center" style="margin-top: 20px">
  <p align="center">
  The Open-Source Operating System for Enterprise Real Estate Brokerages & Channel Partner Networks.
  </p>
</p>

[Website](https://trybrokeros.com) ·&nbsp; [Docs](https://docs.trybrokeros.com) ·&nbsp; [API Reference](https://docs.trybrokeros.com/api-reference/overview) ·&nbsp; [MCP Server](https://trybrokeros.com/mcp-server) ·&nbsp; [Pricing](https://trybrokeros.com/pricing)

[![NestJS](https://img.shields.io/badge/Backend-NestJS%2011-E0234E?logo=nestjs)](apps/api/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2016-000000?logo=next.js)](apps/web/)
[![Expo](https://img.shields.io/badge/Mobile-Expo%2054-4630EB?logo=expo)](apps/mobile/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%2016-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Turborepo](https://img.shields.io/badge/Monorepo-Turborepo-EF4444?logo=turborepo&logoColor=white)](https://turbo.build/)
[![Docker](https://img.shields.io/badge/Docker-5%20Containers-2496ED?logo=docker&logoColor=white)](docker-compose.yml)
[![License: AGPL-3.0](https://img.shields.io/badge/License-AGPL--3.0-blue.svg)](LICENSE)

</div>


## <img src=".github/assets/icons/lightbulb.svg" width="19" height="19" align="absmiddle" alt="" /> Why This Exists

Most real estate CRMs are built as generic contact lists that charge per seat and lock your pipeline behind rigid SaaS walls. BrokerOS gives you the entire operating system for modern real estate brokerages in software you own:

- **Two business lines, one roof:** Run **Brokerage** (in-house sales selling developer inventory) and **Channel Partner (CP)** (external broker networks, field visits, and multi-tier commissions) in strict isolation.
- **No per-seat pricing walls:** Scale your pre-sales, sales, post-sales, and external partner teams without paying extra per user.
- **AI-native out of the box:** Automated call transcription and lead insights via Groq, AI voice calling agents bridged to PSTN carriers, and AI-assisted WhatsApp/Email/SMS outreach.
- **Built for field + phone velocity:** Native Android sequential auto-dialer, GPS-verified site visits with selfie check-ins, and real-time approvals.

## <img src=".github/assets/icons/sparkles.svg" width="19" height="19" align="absmiddle" alt="" /> Features

### Marketing & Omnichannel Outreach

- **Email Campaigns**: Create, schedule, and send targeted campaigns to filtered lead segments or CSV audiences with a rich HTML template editor and dynamic merge tags. Features an interactive pre-flight validation modal, automated trigger-based drip flows, AI message drafting and a dedicated two-way Team Inbox with conversation assignment for managing inbound replies. Includes detailed deliverability analytics tracking opens, link clicks, bounces, and lead conversions.
- **SMS Campaigns**: Compose personalized SMS messages with live smartphone mockup previews, character and GSM segment counters, dynamic personalization tags, and an integrated URL shortener with click tracking. Includes automated keyword-triggered workflows, follow-up drip flows, AI message drafting, and a real-time two-way SMS Team Inbox for instant prospect conversations linked directly to CRM lead profiles.
- **WhatsApp Business & Team Inbox**: A full WhatsApp Business Cloud API workspace integrated with the CRM. It includes a shared multi-agent inbox for real-time customer conversations, conversation assignment (manual or round-robin), custom contact tags, quick replies, and deal pipelines. You can build interactive chatbot flows with buttons and lists, set up keyword and status-triggered automations, send template broadcasts, and enable AI-assisted draft replies or automated answers with human agent handoff.
- **AI Voice Calling & Carrier Bridge**: Run outbound voice outreach using AI voice agents connected to telephony carriers. Design conversational personas in dedicated assistant studios with dynamic lead variables (prospect name, project details, budget), conduct dual-mode test calls (in-browser WebRTC audio or live phone test calls), and stream bidirectional audio via WebSocket media gateways. Includes a comprehensive Call Logs Studio with in-browser recording playback, AI transcriptions, latency and sentiment analytics, and end-to-end conversion funnels.
- **Lead Ad Capture & Performance Tracking**: Ingest leads in real time through verified webhooks from Meta, Instagram ads, Google Ads (Search and Performance Max), and YouTube ads. Incoming leads are automatically matched to existing records or created as new CRM prospects with full campaign, ad creative, and form attribution. Track marketing spend, cost per lead (CPL), conversions, view metrics, and impressions across Meta, Instagram, Google, and YouTube in a unified ads dashboard and also provides cross-channel comparison studios, creative asset galleries, search keyword quality scores, video retention curves, and direct bulk lead assignment or exports.

### Departmental Inbox
- A centralized conversation hub (`/dashboard/inbox`) accessible to all 14 CRM roles, supporting real-time two-way WhatsApp, SMS, and Email conversations with automatic role-based scoping and assignment.

### Lead Management & AI

- **Lead Ingestion & Assignment**: Capture leads automatically from digital ads, CSV file uploads, or manual entry. Leads can be assigned directly to sales executives or distributed automatically across active team members using round-robin routing.
- **Direct Communication**: Initiate phone calls, launch WhatsApp conversations, schedule follow-ups, and coordinate on-site visits directly from the lead profile.
- **AI Call Transcription & Insights**: Automatically transcribes call recordings via **Groq LLMs**, generates clear conversation summaries, and extracts prospect requirements such as budget and preferred locations without overwriting existing manual entries.
- **Lead Scoring & Temperature**: Prioritize prospects by interaction quality and interest level (Hot, Warm, or Cold), helping sales agents focus their attention on high-intent buyers.
- **AI Next-Step Recommendations**: Recommends the next best follow-up action based on recent call summaries and activity logs, with one-click automated stage progression.
- **Activity Timeline**: A complete chronological timeline of every customer touchpoint, including call recordings, notes, scheduled visits, and stage transitions.

### Team Management & Analytics

- **Daily Targets & Workload Balancing**: Managers can configure daily calling targets for teams or individual executives, reassign leads on demand, and adjust project responsibilities.
- **Backlog & Follow-Up Tracking**: Incomplete calls and missed follow-ups carry over into an executive's daily backlog, ensuring prospect inquiries are not lost.
- **Attendance & Announcements**: Built-in daily attendance tracking (check-in and check-out) and announcement boards to share updates across sales teams.
- **Goals & Team Recognition**: Set monthly performance targets for calls, scheduled visits, bookings, and closed revenue, with leaderboard recognition for top performers.
- **Performance Dashboards**: Tailored views for executives, managers, and leadership showing conversion rates, daily activity logs, and team progress.

### Mobile App & Auto-Dialer

- **Sequential Auto-Dialer**: A native Android auto-dialer module built into the mobile app, allowing pre-sales agents to work through daily lead queues without manual dialing.
- **Automatic Call Sync**: Records call connections, durations, and logs directly to the CRM in the background via Kotlin background workers.
- **Milestone Celebrations**: In-app recognition and achievement alerts when team members reach calling volume and performance milestones.

### Inventory & Projects

- **Property Hierarchy**: Organize real estate inventory across Developers, Projects, Towers, Floors, and Units for residential, commercial, and mixed-use developments.
- **Unit Availability & History**: Monitor unit statuses in real time (Available, Blocked, Reserved, and Sold). Booking a unit locks it to prevent duplicate sales and links it directly to the customer's record.
- **Pricing & Payment Milestones**: Manage versioned price sheets, construction-linked payment plans, and promotional offers.
- **AI Structure Setup**: Quickly set up towers, floors, unit layouts, base prices, and commission rates using natural language prompts.

### GPS-Verified Site Visits

- **Authentic Visit Verification**: Sales executives verify on-site customer visits by capturing live GPS coordinates and a photo at the project location, ensuring visits are genuine.
- **Scheduling & Map View**: Coordinate prospect site visits directly from the lead profile, assign executives, and track visit locations on an interactive map.

### Bookings & Post-Sales

- **Structured Sales Pipeline**: Track converted sales smoothly through document collection, home loan processing, agreement registration, and final possession handover.
- **Payment Schedules & Collections**: Generate milestone-based payment schedules linked to construction progress, record customer transactions, and track outstanding collections with automated reminders.
- **Inbound Developer Commissions**: Track builder-side commissions owed to the brokerage firm for completed property sales.

### Channel Partner (CP) Operations

- **Dedicated Partner Network**: Completely separate external broker operations from direct brokerage sales with strict project and lead scoping.
- **Sourcing Management**: Onboard real estate brokers, verify KYC and RERA registrations, log GPS-verified field meetings with selfie check-ins, and manage broker performance pipelines.
- **Closing Management**: Stationed at project sites to welcome broker-referred prospects, manage on-site negotiations, and coordinate bookings through to possession.
- **Commission Locking & Settlements**: Set flat or percentage-based commission rates per project, with structured verification and approval workflows for payouts and receipt records.
- **AI Broker Copilot**: Analyzes recent interactions with external brokers, suggests relationship milestones, and generates professional meeting notes.

### Approvals & Financial Workflows

- **Ticket-Based Approvals**: Request manager and finance approvals for price discounts, payment timeline adjustments, and refunds.
- **In-Ticket Chat Threads**: Discuss and resolve approval requests directly inside each ticket with managers and finance teams.
- **Financial Controls**: Multi-level review workflows for major financial decisions, commission payouts, and expense tracking.

### Team Communication & Security

- **Role-Based Internal Chat**: Real-time team messaging allowing sales executives and managers to coordinate quickly within role boundaries.
- **Live Notifications**: Instant updates in the web dashboard paired with mobile push notifications for urgent tasks, lead handoffs, and approval updates.
- **Document Management**: Secure cloud storage for property brochures, RERA certificates, customer KYC files, and payment receipts.

<br />

## <img src=".github/assets/icons/building.svg" width="19" height="19" align="absmiddle" alt="" /> Contact us

Contact us if you are interested in **Managed Team Deployment** on your brokerage's own server or a **White-Label Commercial License** (AGPL-exempt) with custom workflows for your real estate organization.

<a href="https://cal.com/sumama-khan/brokeros"><img alt="Book us with Cal.com" src="https://cal.com/book-with-cal-dark.svg" /></a>

<br />

---

## <img src=".github/assets/icons/users.svg" width="19" height="19" align="absmiddle" alt="" /> Role-Based Workspaces & Dashboards

Each role has a dedicated dashboard with KPIs, operational tools, and permissions matching their responsibilities:

| Role | Business Line | Focus Area |
| --- | --- | --- |
| Admin | Both | User administration, permissions, MFA settings, and system configuration |
| Director | Brokerage | Company-wide strategic oversight, revenue, and supervisory approvals |
| Business Manager | Both | Cross-business operations, team performance, and resource allocation |
| Marketing Manager | Both | Ad platform connections, multi-channel outreach, and lead attribution |
| Pre-Sales Manager | Brokerage | Daily call targets, backlog tracking, lead assignment, and team stats |
| Pre-Sales Executive | Brokerage | Daily lead queues, auto-dialer calling, follow-ups, and activity logs |
| Sales Manager | Brokerage | Sales pipeline velocity, site visit completions, and discount approvals |
| Sales Executive | Brokerage | Prospect follow-ups, GPS site visits, negotiations, and bookings |
| Post-Sales Manager | Brokerage | Collection tracking, loan cases, registration status, and handovers |
| Post-Sales Executive | Brokerage | Payment milestones, bank disbursement tracking, and customer handovers |
| Channel Partner | CP | CP project portfolios, broker sales, and payout summaries |
| Sourcing Manager | CP | Broker onboarding, field visits, RERA/KYC verification, and commissions |
| Closing Manager | CP | On-site walk-ins, broker-referred bookings, and payment schedules |
| Finance | Both | Commission verification, expense approvals, invoices, and payouts |

---

## <img src=".github/assets/icons/layers.svg" width="19" height="19" align="absmiddle" alt="" /> Tech Stack

| Layer | Technology |
| --- | --- |
| **Backend API** | NestJS 11 · TypeScript · Prisma 7 · PostgreSQL 16 · Socket.IO 4 |
| **Frontend Web** | Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Recharts · Framer Motion |
| **Mobile App** | Expo 54 · Expo Router 6 · React Native · NativeWind · Kotlin Auto-Dialer |
| **Auth & Security** | Better Auth (Web, Mobile, API) · RFC 6238 TOTP 2FA · Helmet · NestJS Throttler |
| **Queue & Cache** | Redis 7 · BullMQ (`@brokeros/messaging` atomic cross-channel dispatch) |
| **Storage & Push** | Vercel Blob (`@brokeros/storage`) · Expo Push SDK · Google Maps |
| **AI & Omnichannel** | Groq LLMs · AI Voice & PSTN Bridge · Meta WhatsApp · Email/SMS Gateways · Meta/Google Ads |
| **Monorepo & Infra** | Turborepo · pnpm workspaces · Docker & Docker Compose |

---

## <img src=".github/assets/icons/zap.svg" width="19" height="19" align="absmiddle" alt="" /> Getting Started

### Prerequisites

Before cloning and running BrokerOS, ensure your system meets the minimum requirements:

- **Node.js** ≥ 22.0.0
- **pnpm** ≥ 10.0.0 (`npm install -g pnpm`)
- **Docker & Docker Compose** (Recommended - spins up PostgreSQL, Redis, API, Workers & Web in one command)
  - _OR_ **PostgreSQL 16+** and **Redis 7+** running locally if choosing manual setup.
- **Android Studio & SDK** (Optional - only required for running the native mobile auto-dialer).

---

### AI Agent Setup (Zero Manual Effort)

If you are using an **AI IDE (like Antigravity / Cursor)** or CLI, you don't need to manually configure the environment or run commands. Simply use the built-in AI skills:

1. Type **`/setup-codebase`** in the agent chat. The AI will automatically create your `.env` files, generate secrets, discover your local IP for mobile, install all dependencies, start database services, and launch the applications.
2. Type **`/codebase-tour`** after setup to have the AI generate an exhaustive, customized markdown map of the codebase and its business logic.

---

### Step 1: Clone & Environment Setup

```bash
# 1. Clone the repository
git clone https://github.com/trybrokeros/BrokerOS.git
cd BrokerOS

# 2. Install dependencies across all monorepo packages
pnpm install

# 3. Copy the environment templates for all workspaces
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
cp apps/workers/.env.example apps/workers/.env
cp apps/mobile/.env.example apps/mobile/.env
```

> **Split Environment Architecture:**
> - **Root `/.env`**: Infrastructure secrets shared across services (Database URL, Redis URL, Better Auth secret, Groq AI key, Vercel Blob storage, Voice & Ad integrations).
> - **App-level `.env`s** (`apps/api`, `apps/web`, `apps/workers`, `apps/mobile`): Local service ports, URLs, and client keys (such as Google Maps API).

---

### Option A: Docker Setup (Recommended)

The fastest and most reliable way to run the complete BrokerOS platform. This builds and orchestrates 5 containers: **PostgreSQL 16**, **Redis 7**, **NestJS API**, **Async BullMQ Campaign Workers**, and the **Next.js Web App**.

```bash
# 1. Build and start all 5 services
docker compose up --build

# Service Endpoints:
# Web Dashboard:      http://localhost:3000
# NestJS API:          http://localhost:3333
# Background Workers:  http://localhost:3334/health
# PostgreSQL:          localhost:5432 (user: crm, db: crm)
# Redis:               localhost:6379
```

> **Mobile App:** Docker does not run the mobile app. To run the mobile app alongside Docker, follow the manual Mobile steps in Option B below.

---

### Option B: Manual Setup

#### 1. Backend (API) & Database Setup

> Ensure **PostgreSQL 16+** and **Redis 7+** are running locally and `DATABASE_URL` / `REDIS_URL` are set in your root `.env` before running migrations.

```bash
# Generate, migrate, and seed the database
pnpm db:generate             # Generate Prisma client
pnpm db:migrate              # Run pending migrations
pnpm db:seed                 # Populate database with sample data (🔑 View credentials: docs/role-password.md)

# Start the API server (from root)
pnpm dev:api                 # Start dev server → http://localhost:3333
```

#### 2. Frontend (Web)

```bash
# Start the Next.js web dashboard (from root)
pnpm dev:web                 # Start dev server → http://localhost:3000
```

#### 3. Background Workers (BullMQ)

```bash
# Start the BullMQ background campaign processors
pnpm dev:workers             # Dev server → http://localhost:3334
```

#### 4. Mobile (Android Only)

```bash
# Set EXPO_PUBLIC_API_URL in apps/mobile/.env to your machine's LAN IP before starting!
pnpm dev:mobile              # Start Metro bundler (press 'a' to run on Android)
# OR compile and run natively on an Android emulator/device:
cd apps/mobile
npx expo run:android
```

---

## <img src=".github/assets/icons/flask-conical.svg" width="19" height="19" align="absmiddle" alt="" /> Testing Suites

| Target | Command | Technology | Scope |
| --- | --- | --- | --- |
| **API E2E** | `pnpm test:api:e2e` | Vitest | REST controllers, RBAC partitioning, 2FA, soft delete |
| **Workers E2E** | `pnpm test:workers:e2e` | Vitest | BullMQ queue processors, message scheduling |
| **Packages** | `pnpm test:packages` | Vitest | Constants, normalizers, validators, integrations |
| **All Headless** | `pnpm test:all:e2e` | Vitest | Runs API, Workers, and Package suites in one pass |
| **Web E2E** | `pnpm test:web:e2e` | Playwright | Browser specs for Next.js web dashboard |
| **Mobile E2E** | `pnpm test:mobile:e2e` | Maestro | Native Android user flows & auto-dialer tests |

---

## <img src=".github/assets/icons/book-open.svg" width="19" height="19" align="absmiddle" alt="" /> Documentation

- 🟢 **[Backend API Guide](apps/api/README.md)**: Modules, Prisma models, Better Auth, RBAC guards, and API controllers
- 🔵 **[Frontend Web Guide](apps/web/README.md)**: Role dashboards, Next.js proxy pattern, unified inbox, and UI components
- ⚡ **[Background Workers Guide](apps/workers/README.md)**: BullMQ job queues, processors, and scheduled message scanner
- 📱 **[Mobile App Guide](apps/mobile/README.md)**: Native auto-dialer, flattened role screens, and Android permissions
- 🔗 **[Integrations Guide](integrations/README.md)**: Voice agents, PSTN carrier bridge, Meta/Google ads, WhatsApp, and SMS/Email adapters
- 📦 **[Messaging Package](packages/messaging/README.md)**: Cross-channel message dispatcher with atomic locks

---

## <img src=".github/assets/icons/git-pull-request.svg" width="19" height="19" align="absmiddle" alt="" /> Contributing

We welcome contributions! Please read our [Contributing Guide](CONTRIBUTING.md) before submitting a pull request.

---

## <img src=".github/assets/icons/lock.svg" width="19" height="19" align="absmiddle" alt="" /> Security

If you discover a security vulnerability, please follow our [Security Policy](SECURITY.md) for responsible disclosure. **Do not open a public issue for security vulnerabilities.**

---

## <img src=".github/assets/icons/scale.svg" width="19" height="19" align="absmiddle" alt="" /> License

This project is licensed under the **AGPL-3.0** - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ for the real estate industry**

[⬆ Back to top](#-brokeros)

</div>

<a href="https://www.opensourcealternatives.to"><img src="https://www.opensourcealternatives.to/badge-osa.svg" alt="As seen on Open Source Alternatives"></a>
