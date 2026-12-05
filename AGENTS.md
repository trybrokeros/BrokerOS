# AGENTS.md

Telegraph style. Root rules only. Read scoped `AGENTS.md` inside `apps/api/`, `apps/web/`, or `apps/mobile/` before touching that subtree. Skills own step-by-step workflows; root owns hard policy and business invariants.

---

## Project

BrokerOS is an Enterprise Real Estate CRM for a brokerage business. Two completely separate business lines run under one roof:

- **Brokerage**: Internal sales team sells properties to clients. Projects flagged `isCpProject = false`.
- **Channel Partner (CP)**: External broker network. Projects flagged `isCpProject = true`.

Same database. Same inventory. Separated by exactly one flag: `Project.isCpProject`. Never mix data across this boundary.

Stack: NestJS 11 backend · PostgreSQL + Prisma 7 · Next.js 16 frontend (App Router) · Expo 54 mobile (Expo Router 6) · BullMQ async workers. All TypeScript. Auth: Better Auth everywhere.

---

## Start

- Repo root: `BrokerOS/` - **pnpm monorepo** with Turborepo.
- Structure: `apps/` (deployable), `packages/` (shared), `integrations/` (external adapters).
- Apps: `apps/api/` (NestJS API), `apps/web/` (Next.js), `apps/mobile/` (Expo RN), `apps/workers/` (BullMQ async).
- Packages: `packages/types/` (@brokeros/types), `packages/validators/` (@brokeros/validators), `packages/prisma/` (@brokeros/prisma), `packages/storage/` (@brokeros/storage), `packages/constants/` (@brokeros/constants), `packages/messaging/` (@brokeros/messaging).
- Integrations: `integrations/voice/` (@brokeros/int-voice), `integrations/mail/`, `integrations/sms/`, `integrations/whatsapp/` (@brokeros/int-whatsapp), `integrations/ads/` - external provider adapters.

- **CRITICAL**: Before you write any code or start any task, you **MUST** read the scoped `AGENTS.md` in the corresponding subtree:
  - For ANY request related to the API, use `view_file` to read `apps/api/AGENTS.md`
  - For ANY request related to the frontend, use `view_file` to read `apps/web/AGENTS.md`
  - For ANY request related to the mobile app, use `view_file` to read `apps/mobile/AGENTS.md`
  - For ANY request related to background workers, use `view_file` to read `apps/workers/AGENTS.md`
  - For ANY request related to 3rd-party integrations, use `view_file` to read `integrations/AGENTS.md`
- Before proposing any custom system, check if an existing service/module/hook already handles it.

- **Environment Law:** Never hardcode secrets. We use a split architecture:
  - **Root `/.env`** is for heavy infrastructure: Database URLs, Better Auth secrets, Groq AI keys, Vercel Blob tokens and telephony, AI voice API keys when using marketing department.
  - **App-level `.env`s** (`apps/web`, `apps/mobile`, `apps/api`) are ONLY for local routing URLs and specific client keys (like Google Maps).
- Use repo-root-relative paths in all references: `apps/api/src/leads/leads.service.ts`, not absolute paths.

---

## Packages & Shared Logic

We are migrating shared business logic out of the apps and into the `packages/` directory using Turborepo workspaces.

- **`@brokeros/constants`**: Pure TS constants, enums, UI colors, and pure utility functions. Includes domain modules: `crm/` (`lead.ts`, `inventory.ts`, `booking.ts`, `broker.ts`, `approvals.ts`), `roles.ts` (14 system roles + supervisory bypass), `utils/phone.ts` (E.164 normalization, Meta sanitization), `export.ts` (CSV formatters, HTML reports), `campaign.ts`, `email.ts`, `sms.ts`, `voice/` (telephony, agents, voices, scripts, pricing, normalizer). Decomposed into sub-modules - never add a monolithic flat file.
- **`@brokeros/types`**: Shared TypeScript interfaces and DTO definitions. Includes domain modules: `crm/` (`lead.ts`, `booking.ts`, `inventory.ts`, `broker.ts`, `approvals.ts`, `dashboard.ts`, `roles.ts`), `common.ts`, `export.ts`, `email.ts`, `sms.ts`, `voice/` (telephony, agent, options, webhook, analytics, streaming).
- **`@brokeros/validators`**: Shared Zod schemas for form validation and API payloads (`PhoneSchema`, `CreateLeadSchema`, `CreateCampaignSchema`, `SiteVisitVerificationSchema`).
- **`@brokeros/prisma`**: The central Prisma ORM client, schema, and migrations.
- **`@brokeros/storage`**: Centralized Vercel Blob storage wrappers (`uploadFileToBlob`, `fetchBlobBuffer`).
- **`@brokeros/messaging`**: Centralized, deep cross-channel message dispatch engine (SMS, Email, WhatsApp) providing atomic reservation, credential resolution, and provider dispatch across API and workers.

**CRITICAL RULES FOR AGENTS:**

1. **Gradual Migration:** This is an ongoing, chunk-by-chunk migration. Many legacy types/constants still live locally in `apps/web/` and `apps/mobile/`. **Do NOT** perform massive sweeping refactors to move hundreds of files at once.
2. **New Code:** When creating _new_ shared constants, types, or Zod validators that are used across the API and frontend/mobile, put them in the respective `packages/` folder.
3. **Importing:** Import them into apps using the package name (e.g., `import { LEAD_STATUS } from '@brokeros/constants'`).
4. **No Side Effects:** Packages must be pure TypeScript. Do not include React, Next.js, or NestJS specific dependencies in `packages/`.

---

## Integrations

External service adapters live in `integrations/` - one directory per channel. Each integration is a self-contained TypeScript package.

- **`integrations/voice/`** (`@brokeros/int-voice`): AI voice agent adapters (`vapi`, `retell`, `sarvam`, `bolna`, `elevenlabs`, `livekit`, `openai-realtime`, `pipecat`) and PSTN carrier adapters (`vobiz`, `exotel`, `twilio`, `telnyx`) via `bridge/carrier-bridge-dispatcher.ts`.
- **`integrations/mail/`**: Email provider adapters (`sendgrid`, `brevo`, `mailchimp`, `aws-ses`, `mailgun`, `gmail`, `outlook`, `constant-contact`).
- **`integrations/sms/`**: SMS gateway adapters (`twilio`, `gupshup`, `sinch`, `aws-sns`, `bird`, `infobip`, `plivo`, `telnyx`, `vonage`).
- **`integrations/whatsapp/`** (`@brokeros/int-whatsapp`): Meta WhatsApp Cloud API adapter for templates, interactive messages, and webhook handling.
- **`integrations/ads/`**: Ad platform lead webhook ingest adapters (`@brokeros/int-ads-google`, `@brokeros/int-ads-meta`).

**CRITICAL RULES FOR AGENTS:**

- Never call external APIs directly from `apps/api/`. Route all external calls through the corresponding `integrations/` adapter.
- Never inline provider credentials or API keys inside integration code. Use the root `.env` exclusively.
- When adding a new provider, create a new sub-directory inside the appropriate `integrations/` channel folder.

---

## Auth & Security Law

- **Better Auth is the only auth system.** Do not implement custom JWT minting, custom session management, or custom password hashing.
- Backend: `@thallesp/nestjs-better-auth`. Sessions validated via the `better-auth` server instance in `apps/api/src/auth/`.
- Frontend: `better-auth` client in `apps/web/lib/auth-client.ts`. Route protection via `apps/web/proxy.ts` (Next.js 16 convention).
- Mobile: `@better-auth/expo` with `expo-secure-store` for token persistence.
- Role is read from `session.user.role`. Never accept role from request body or query string.
- Do not add any new passport strategy. Existing `passport-jwt` is legacy-only.
- **Global AuthGuard**: Registered as an `APP_GUARD` in `apps/api/src/app.module.ts`. All endpoints require authentication unless explicitly marked `@Public()`.
- **Global RolesGuard & Least Privilege RBAC**: Registered in `apps/api/src/app.module.ts`. Endpoints declare authorized roles via `@Roles(...)`.
- **Supervisory Bypass Policy**: Users with role `ADMIN` or `DIRECTOR` hold universal supervisory oversight across both business lines and automatically pass all role checks across every module.
- **Multi-Factor Authentication (MFA / 2FA)**: RFC 6238 TOTP two-factor authentication via Better Auth `twoFactor` plugin in backend and `twoFactorClient` on web. Recovery codes hashed in `TwoFactor` table.
- **Rate Limiting**: Enforced via `ThrottlerModule` (60 req/min global, 5 req/min on login endpoints).
- **Transport Security & Headers**: Helmet middleware in API `main.ts` + strict CSP/HSTS headers in `apps/web/next.config.ts`.
- **Webhook Integrity**: Mandatory HMAC-SHA256 signature verification for Meta/WhatsApp, verification keys for Google Ads, and tokens for AI voice webhooks.
- **IDOR & Boundary Protection**: Soft-delete pattern (`deletedAt: null`) required on all listings. Subordinate lead views restricted to managers or assigned representatives.

---

## Database Law

- **Prisma only.** No raw SQL strings in application code. Use the Prisma query API.
- Prisma client generated to `packages/prisma/generated/client`. Import from there via `@brokeros/prisma`.
- After any `schema.prisma` change: `pnpm --filter @brokeros/prisma db:generate` → `pnpm --filter @brokeros/prisma db:migrate`.
- Schema file: `packages/prisma/schema.prisma` - single source of truth. Seed: `packages/prisma/seed.ts`.
- Multi-model writes must use Prisma transactions (`prisma.$transaction`).
- For syntax and query patterns, read the root skill: `.agents/skills/prisma-client-api/SKILL.md`.
- Never delete or edit applied migration files.
- Soft-delete pattern: `deletedAt DateTime?`. Filter `deletedAt: null` in all list queries.

---

## Domain Glossary

| Term | Definition |
| --- | --- |
| **Brokerage** | Internal sales operation. All projects: `isCpProject = false` |
| **CP / Channel Partner** | External broker network operation. All projects: `isCpProject = true` |
| **Broker** | External real-estate agent. NOT a system user. Managed as `Broker` DB record by a Sourcing Manager |
| **Lead** | A potential buyer. Fields: `status`, `temperature` (HOT/WARM/COLD), `score` (AI int), `brokerId` (CP world), `assignedUserId` |
| **Site Visit** | Physical visit to a project. GPS-verified via `SiteVisitVerification` (selfie + coordinates) |
| **Negotiation** | Discount discussion record. Required before creating a discounted booking |
| **Booking** | Confirmed sale. Linked to a `Unit` (now SOLD), `Customer`, optionally a `Broker` |
| **Customer** | Created from Lead when booking is created. Holds post-sales identity |
| **BrokerageRecord** | Commission record per CP booking. Leads to `BrokerageSettlement` for actual payment |
| **InboundCommission** | Commission FROM the builder TO the brokerage firm for selling their unit. Tracked by Post-Sales |
| **ProjectAssignment** | Scoping table. Links a SM or CM to a specific CP project |
| **ManagerTask** | Daily cold call target set by PRE_SALES_MANAGER or SALES_MANAGER per exec |
| **DailyPerformanceLog** | Daily snapshot per exec: calls done, target, follow-ups done, missed follow-up IDs |
| **isCpProject** | The single boolean that separates the two entire business worlds |
| **MarketingCampaign** | A broadcast campaign - Email, SMS, or AI Voice - targeting a set of leads from a project |
| **VoiceAgentIntegration** | A connected AI voice platform (Vapi, Retell, Sarvam, Bolna, etc.) configured by admin |
| **Departmental Inbox** | Unified multi-channel conversation inbox (`/dashboard/inbox`) for Email, SMS, and WhatsApp scoped by role |
| **CsvLeadRow** | A single row from an uploaded CSV file used as audience for a campaign |
| **CarrierBridge** | The PSTN telephony layer that physically dials numbers (Vobiz, Exotel, Twilio, Telnyx) |

---

## Workers Law

- **BullMQ only.** All async jobs are enqueued via BullMQ and processed by `apps/workers/`.
- Processors: `marketing-email.processor.ts`, `marketing-sms.processor.ts`, `marketing-voice.processor.ts`, `marketing-whatsapp.processor.ts`, `scheduled-messages.processor.ts`.
- Marketing voice processor: integrates `normalizeVoiceLeadVariables` from `@brokeros/constants` and `tryCarrierBridgeDispatch` from `@brokeros/int-voice`.
- Scheduled messages processor: integrates `@brokeros/messaging` to poll, lock, and atomically dispatch scheduled outbound messages.
- Never do heavy I/O (external API calls, file processing, CSV parsing) inside the NestJS request cycle. Enqueue a BullMQ job instead.

---

## Scripts Policy

As BrokerOS grows to include background workers, 3rd-party integrations, and new documentation generators, all general utility, deployment, database migration, and syncing scripts must live at the root.

- **Location:** `scripts/` (Repo root)
- **Execution:** We use `tsx` mapped in the root `package.json`. To run a script, use: `pnpm run script scripts/your-script.ts`
- **Rule:** Never create scripts locked inside `apps/api/scripts/` unless they are strictly bound to API-only internals that will never be used by other parts of the monorepo. When in doubt, put them in root `scripts/`.

---

## Testing Law

- **Vitest for headless suites:**
  - `pnpm test:api:e2e` runs API E2E tests (`apps/api/test/e2e/`).
  - `pnpm test:workers:e2e` runs background worker E2E tests (`apps/workers/test/e2e/`).
  - `pnpm test:packages` runs tests across packages and integrations.
  - `pnpm test:all:e2e` runs all headless test suites in a single pass.
- **Playwright for web E2E:** `pnpm test:web:e2e` runs browser specs (`apps/web/e2e/specs/`). Playwright automatically boots the Next.js dev server on port 3000 via `webServer`. Headless browser binaries are installed via `pnpm --filter @brokeros/web exec playwright install chromium`.
- **Maestro for mobile E2E:** `pnpm test:mobile:e2e` executes `scripts/test-mobile-e2e.ts`, which tests Maestro availability and runs native Android flows in `apps/mobile/e2e/`.

---

## Documentation Law

- **Documentation is code.** Whenever adding, refactoring, or modifying APIs, database models, frontend UI forms/modals, mobile features, background workers, or 3rd-party integrations, you **MUST** synchronize the corresponding documentation in `docs/` using the [doc-sync](https://github.com/trybrokeros/BrokerOS/blob/main/.agents/skills/doc-sync/SKILL.md) skill.
- **Documentation Standards:**
  - **ZERO em dashes or en dashes** anywhere in titles, tables, or text.
  - **ZERO graph diagrams** (e.g., `graph TD`, `graph LR`). All architectural diagrams must use clean Mermaid `sequenceDiagram` or `erDiagram` syntax.
  - **ZERO rect rgb(...)** or opaque bounding boxes that obscure text in dark/light mode.
  - **Exact In-App UI Paths**: Always document real UI navigation (e.g., `Dashboard -> Marketing -> [Channel] -> Settings`) and modal form fields, rather than raw `.env` edits.
  - **docs.json Sync**: Any newly created `.mdx` doc must be registered in both `docs/docs.json` and root `docs.json`.
  - **Clickable Links**: Use `file:///` links for all file and code references.

---

## Map & Architecture

```text
BrokerOS/
├── apps/
│   ├── api/          NestJS 11 REST API + Socket.IO server
│   │   └── src/
│   │       ├── auth/           Better Auth session validation, roles guard, 2FA plugin
│   │       ├── leads/          Lead lifecycle (CRUD, scoring, calls, follow-ups, GPS site visits)
│   │       ├── bookings/       Top-level booking lifecycle, loan cases, agreements, handovers
│   │       ├── payments/       Installment payment schedules, transaction receipts, collections
│   │       ├── inventory/      Inventory management (projects, towers with Groq AI config, units, documents)
│   │       ├── brokers/        Channel Partner broker network (onboarding, meetings, referrals, KYC)
│   │       ├── approvals/      Multi-step approval engine (ApprovalRequest + FinancialApproval)
│   │       ├── crm-telephony/  Softphone WebRTC tokens, carrier bridge, outbound lead calling
│   │       ├── chat/           Socket.IO real-time team messaging rooms & direct chats
│   │       ├── notifications/  In-app notifications + Expo Push SDK dispatch
│   │       ├── dashboard/      Role-tailored performance analytics (10+ role services)
│   │       ├── marketing/      Omnichannel outreach modules (whatsapp, voice, email, sms, ads)
│   │       └── lib/            Prisma ORM database module wrapper & Vercel Blob cloud storage
│   ├── web/          Next.js 16 (App Router) web dashboard
│   │   ├── app/                login, dashboard (inbox, role workspaces, marketing), proxy.ts
│   │   ├── features/           Domain UI features (leads, inventory, brokers, approvals, security, marketing)
│   │   ├── components/         Shared UI primitives, charts, chat, notifications
│   │   └── lib/                Auth client, typed ApiClient, inbox scope helpers
│   ├── mobile/       Expo 54 (React Native) Android app
│   │   ├── app/                (auth), (dashboard) across 14 role directories
│   │   ├── modules/auto-dialer/ Custom native Android module (Java/Kotlin telephony call sync)
│   │   ├── hooks/              Auto-dialer sync hooks (useCallStatus)
│   │   └── lib/                Better Auth Expo client, SocketContext, GPS site visit tracking
│   └── workers/      BullMQ async background workers (powered by Redis 7, port 3334)
│       └── src/processors/     marketing-email, marketing-sms, marketing-voice, marketing-whatsapp, scheduled-messages, whatsapp/
├── packages/
│   ├── prisma/       Prisma ORM schema, migrations, seed, and generated client (@brokeros/prisma)
│   ├── storage/      Centralized Vercel Blob cloud storage wrappers (@brokeros/storage)
│   ├── messaging/    Cross-channel message dispatch engine with atomic lock (@brokeros/messaging)
│   ├── types/        Shared TypeScript domain interfaces and DTOs (@brokeros/types)
│   ├── validators/   Shared Zod validation schemas for forms and API payloads (@brokeros/validators)
│   └── constants/    Pure domain constants, enums, UI palettes, and voice normalizers (@brokeros/constants)
├── integrations/
│   ├── voice/        AI voice platform adapters and PSTN carrier bridge (@brokeros/int-voice)
│   ├── mail/         Email provider adapters (SES, SendGrid, Brevo, Mailchimp, Mailgun, Gmail, Outlook, Constant Contact)
│   ├── sms/          SMS gateway adapters (Twilio, Gupshup, Sinch, AWS SNS, Bird, Infobip, Plivo, Telnyx, Vonage)
│   ├── whatsapp/     Meta WhatsApp Cloud API client with interactive builders & HMAC verification (@brokeros/int-whatsapp)
│   └── ads/          Lead ingestion & API sync: Meta (@brokeros/int-ads-meta) & Google (@brokeros/int-ads-google)
├── scripts/          Root deployment, database seeding, and synchronization utility scripts
└── docker-compose.yml PostgreSQL 16 + Redis 7 + API + Workers + Web container orchestration
```

- API modules (`apps/api/src/`): `auth`, `leads`, `bookings`, `payments`, `inventory`, `brokers`, `approvals`, `crm-telephony`, `chat`, `notifications`, `dashboard`, `marketing` (whatsapp, voice, email, sms, ads sub-modules).
- Marketing API sub-modules (`apps/api/src/marketing/`):
  - `whatsapp/` - inbox conversations, messages, contacts, flows, automations, pipelines, templates, AI assistant, broadcasts, webhooks, realtime gateway.
  - `voice/` - campaigns, integrations, prompt editor, audio service, test calling, webhooks, carrier bridge dispatcher, WebSocket media stream gateway.
  - `email/` - campaigns, integrations, audience, analytics, tracking, webhooks, email inbox controller & service, facade.
  - `sms/` - campaigns, integrations, audience, analytics, tracking, webhooks, sms inbox controller & service, facade.
  - `ads/` - Meta, Instagram, Google, and YouTube lead webhook ingestion and campaign sync services.
- Web routes (`apps/web/app/`):
  - `login` (public authentication + TOTP challenge)
  - `dashboard` (role-protected shell via `proxy.ts` + role-specific workspaces)
  - `dashboard/inbox` (unified departmental inbox for email, sms, whatsapp supporting all roles)
  - `dashboard/marketing/` (whatsapp/voice/email/sms/ads)
- Web marketing features (`apps/web/features/marketing/`):
  - `whatsapp/` - team inbox, chatbot flows, automations, broadcasts, contacts, pipelines, templates, settings.
  - `voice/` - campaign creator, agent composer studio, prompt editor, voice picker modal, analytics.
  - `email/` - campaign creator, HTML template editor, audience selector, departmental & team inboxes, analytics.
  - `sms/` - campaign creator, phone mockup preview, short-link generator, departmental & team inboxes, analytics.
  - `ads/` - Meta & Google ad account connector, campaign sync, KPI overview.
- Web security features (`apps/web/features/security/`):
  - `AdminSecuritySettings.tsx` - MFA / 2FA TOTP configuration, secret key generation, recovery backup codes.
- Mobile route groups (`apps/mobile/app/`):
  - `(auth)` (login/signup)
  - `(dashboard)` (flattened screen routes for 14 role workspaces + native auto-dialer module).
- Workers (`apps/workers/src/`): BullMQ processors for async jobs - `marketing-email.processor.ts`, `marketing-sms.processor.ts`, `marketing-voice.processor.ts`, `marketing-whatsapp.processor.ts`, `scheduled-messages.processor.ts`.
- Shared packages: `packages/prisma/` (Schema & DB Client), `packages/storage/` (Blob wrappers), `packages/messaging/` (Dispatch engine), `packages/types/` (TS interfaces with domain sub-modules), `packages/validators/` (Zod schemas), `packages/constants/` (Pure constants with domain sub-modules).
- Integrations: `integrations/voice/` (AI agents + PSTN carriers), `integrations/mail/` (email providers), `integrations/sms/` (SMS gateways), `integrations/whatsapp/` (WhatsApp Cloud API), `integrations/ads/` (Google & Meta Ads lead webhooks).
- Skills: `.agents/skills/` (root), `apps/api/.agents/skills/`, `apps/web/.agents/skills/`, `apps/mobile/.agents/skills/`.

---
