# BuildIQ BuildIQ — Master AI Project Context Document

> **Purpose:** Provide complete, end-to-end architectural, functional, design, and domain context for the **BuildIQ BuildIQ** (and companion **BuildIQ SiteIQ**) real estate customer intelligence platform. Uploading or pasting this document into ChatGPT or any LLM gives it full context of the entire project.

---

## 1. Executive Summary & Product Vision

### 1.1 Product Overview
- **Product Name:** BuildIQ BuildIQ (Customer Portal) & BuildIQ SiteIQ (Builder Operations App)
- **Tagline:** *"Your Property. Your Progress. Your Everything."*
- **Domain:** Real Estate Customer Experience (CX) & Construction Operations Platform
- **Target Buyer Demo:** Divyraj Vala (Unit 1204, Tower B, BuildIQ Heights, Vesu, Surat, Gujarat)
- **Primary Goal:** Eliminate homebuyer anxiety and bridge the communication gap between real estate builders and property buyers by providing real-time construction progress, milestone tracking, verified legal document access, financial ledgers, and AI-powered customer support.

### 1.2 The Two Companion Applications
1. **BuildIQ SiteIQ (Field Ops & Management App):** Used on-site by Site Civil Engineers, Finance Officers, Sales/CRMs, and Legal Counsel to update milestone percentages, upload site photos, record RTGS/NEFT receipts, and verify legal PDFs.
2. **BuildIQ BuildIQ (Customer Web Portal):** The customer-facing web platform where homebuyers log in to inspect their property, track 4/8-stage construction milestones, review payment schedules, download verified receipts/NOCs, and query their dedicated Relationship Manager or BuildIQ AI.

---

## 2. Technical Stack & Architecture

- **Framework:** TanStack Start (Full-stack SSR / SSG framework with Nitro engine)
- **Routing:** TanStack React Router (`@tanstack/react-router`) with file-based routing and type-safe params
- **Frontend Core:** React 19 (`react`, `react-dom`)
- **Styling & Design System:** Tailwind CSS v4 (`@tailwindcss/vite`, `tailwindcss`), Radix UI Primitives (`@radix-ui/react-*`), `clsx`, `tailwind-merge`, `class-variance-authority`
- **Charts & Visuals:** Recharts (`recharts`), Lucide React icons (`lucide-react`), Embla Carousel (`embla-carousel-react`)
- **Forms & Validation:** React Hook Form (`react-hook-form`), Zod (`zod`), `@hookform/resolvers`
- **State & Data Fetching:** TanStack React Query (`@tanstack/react-query`)
- **Backend Architecture (Target):** Supabase (PostgreSQL with Row Level Security, S3-compatible Storage Buckets, and Webhooks)
- **Build & Dev Tools:** Vite 8, TypeScript 5.8, ESLint 9, Prettier, Nitro (Cloudflare module SSR target)

---

## 3. Design System & Visual Guidelines

### 3.1 Color Palette & Theme
- **App Background / Canvas:** Soft Ambient Light Grey / Off-White (`#F4F4F6` / `#F6F7F9`)
- **Primary Brand / Action:** Solid Matte Black / Deep Charcoal (`#18181B` / `#111111`) with Crisp White text (`#FFFFFF`)
- **Surface / Card Backgrounds:** Pure White (`#FFFFFF`) with smooth `rounded-3xl` (24px–28px) border radius and subtle borders (`#E4E4E7` / `#E2EAF2`)
- **Inactive Pills & Secondary Badges:** Soft Neutral Grey (`#ECECEE` / `#EFEFF2`) with dark grey text (`#18181B`)
- **Accent Details:**
  - **Gold / Amber (`#F59E0B`):** Milestone highlights, warning badges, star ratings
  - **Emerald Green (`#10B981` / `#22C55E`):** "Verified" document badges, "Paid" payment statuses, active indicators
  - **Royal / Brand Blue (`#0088F8` / `#044FAC`):** Brand highlights, progress bars, interactive links

### 3.2 Typography & Spacing
- **Font Family:** Modern Sans-serif (Inter / System UI)
- **Hierarchy:** Bold, crisp numerical metrics (e.g. `₹1.42 Cr`, `51% Paid`, `72% Complete`) with subtle, muted metadata labels (`text-muted-foreground`, `text-xs`/`text-sm`).
- **Layout:** Generous whitespace, card-driven dashboards, zero clutter.

---

## 4. Complete Application Sitemap & Route Structure

```
src/routes/
├── __root.tsx                  # Global HTML head, SEO metadata, Toaster, TanStack Query provider
├── login.tsx                   # Customer Authentication (Customer ID / Mobile OTP flow)
└── _portal.tsx                 # Authenticated Layout Shell (Sticky header, nav pills, BuildIQ AI trigger)
    ├── _portal.index.tsx       # 🏠 [Route: /] Home Dashboard (Hero card, 4 KPI stats, milestone alert)
    ├── _portal.property.tsx    # 🏢 [Route: /property] My Property (Floor plans, 3 BHK specs, RERA data)
    ├── _portal.booking.tsx     # 📋 [Route: /booking] Booking Summary (6-stage buyer lifecycle timeline)
    ├── _portal.payments.tsx    # 💳 [Route: /payments] Payment Dashboard (Ledger, dues, demand letters, receipts)
    ├── _portal.banking.tsx     # 🏦 [Route: /banking] Banking & Escrow (RERA Escrow account, RTGS instructions)
    ├── _portal.documents.tsx   # 📁 [Route: /documents] Document Vault (Allotment, Agreement, NOCs, Tax PDFs)
    ├── _portal.progress.tsx    # 🔨 [Route: /progress] Construction Tracker (Tower-wise %, 8-stage physical progress)
    ├── _portal.updates.tsx     # 📸 [Route: /updates] Live Site Feed (Timestamped engineer photo logs)
    ├── _portal.queries.tsx     # 💬 [Route: /queries] Support & Query Desk (Tickets, resolution tracker)
    ├── _portal.support.tsx     # 📞 [Route: /support] Direct RM Contact & Dedicated Helpdesk
    ├── _portal.profile.tsx     # 👤 [Route: /profile] Homebuyer Profile, KYC details, Preferences
    └── _portal.notifications.tsx # 🔔 [Route: /notifications] Alerts, payment reminders, milestone notices
```

---

## 5. Core Data Schemas & Default Mock Dataset (`src/data/portal.ts`)

### 5.1 Customer Persona
- **Name:** Divyraj Vala
- **Customer ID:** `FP-CUST-100482`
- **Contact:** `+91 98250 41202` | `divyraj.vala@example.com`
- **Address:** 402, Silver Arch, Ghod Dod Road, Surat, Gujarat 395007
- **Relationship Manager:** Rohan Mehta (`+91 90999 21188`)

### 5.2 Property Details
- **Project Name:** BuildIQ Heights
- **Developer:** BuildIQ Properties Pvt. Ltd.
- **Location:** Vesu, Surat, Gujarat
- **Unit ID:** Unit 1204 (12th Floor, Tower B)
- **Type / Configuration:** 3 BHK Luxury Apartment
- **Areas:** Carpet Area: `1,485 sq.ft.` | Built-up Area: `1,860 sq.ft.`
- **Facing:** North-East
- **Parking:** 2 Covered Car Parks (Level B1)
- **RERA Reg Number:** `PR/GJ/SURAT/SURAT CITY/SUDA/RAA10248/EX1/2024`
- **Booking Date:** November 18, 2024
- **Possession Date:** December 31, 2027

### 5.3 Financial Ledger
- **Total Agreement Value:** `₹1,42,00,000` (₹1.42 Cr)
- **Total Paid to Date:** `₹72,40,000` (₹72.4 L — **51%**)
- **Total Outstanding Balance:** `₹69,60,000` (₹69.6 L — **49%**)
- **Next Installment Due:** `₹8,50,000` (Due: October 15, 2026 for *12th Slab Casting Milestone*)

### 5.4 6-Stage Booking Lifecycle (`booking.stages`)
1. `Enquiry` — Complete (Sep 2, 2024)
2. `Booking` — Complete (Nov 18, 2024)
3. `Agreement for Sale` — Complete (Jan 24, 2025)
4. `Registration & Index II` — Complete (Feb 11, 2025)
5. `Construction` — **In Progress (Current Stage)**
6. `Possession & Handover` — Upcoming (Dec 2027)

### 5.5 8-Stage Physical Construction Milestones
1. `Foundation & Piling` (100% Completed)
2. `Basement & Plinth` (100% Completed)
3. `RCC Superstructure` (85% Completed — up to 14th floor)
4. `Brickwork & Masonry` (65% Completed)
5. `Internal & External Plastering` (40% Completed)
6. `MEP (Electrical & Plumbing)` (35% Completed)
7. `Flooring, Tiling & Finishes` (15% In Progress)
8. `Façade, Painting & Handover Snagging` (0% Upcoming)

---

## 6. Functional Module Walkthrough

### Module 1: Home Dashboard (`/`)
- **Personalized Header:** Dynamic greeting (*"Good morning, Divyraj"*), search trigger, and BuildIQ AI prompt.
- **Hero Property Card:** High-resolution image of BuildIQ Heights with unit specs badge and direct link to `/property`.
- **4 Key Metric Cards:** Agreement Value (`₹1.42 Cr`), Total Paid (`₹72.4 L`), Outstanding (`₹69.6 L`), and Overall Progress (`72%`).
- **Paid vs Outstanding Visual Bar:** Clear tri-segment progress indicator showing milestone distributions.
- **Milestone Alert Box:** Highlights next payment demand letter and construction milestone status.

### Module 2: Property & Floor Plan Inspector (`/property`)
- Tabbed interface (`Overview`, `Specifications`, `Floor Plan`, `Tower Map`, `Amenities`).
- Architectural specs (Carpet area, Super built-up, Room dimensions, Balcony dimensions, East-West cross ventilation, RERA disclosures).
- Interactive 2D/3D floor plan viewers and virtual site walkthrough links.

### Module 3: Payments & Escrow Ledger (`/payments` & `/banking`)
- Full milestone schedule tied directly to civil engineering stages.
- Detailed transaction history with verified Bank Reference / UTR Numbers, payment modes (RTGS, NEFT, Home Loan disbursement via HDFC Bank), and instant downloadable PDF receipts.
- RERA Compliant Escrow Bank account details for wire transfers with one-click copyable IFSC/Account numbers.

### Module 4: Verified Document Vault (`/documents`)
- Categorized document list:
  - Allotment Letter
  - Agreement for Sale (Registered)
  - Index II Copy
  - Bank Tripartite Agreement & NOC
  - Demand Letters & Tax Invoices
  - RERA Sanctioned Layout & Commencement Certificate (CC)
- Verification badge indicator (`Verified` / `Pending` / `Action Required`) with secure preview and download actions.

### Module 5: Construction Progress & Live Site Updates (`/progress` & `/updates`)
- Tower A, Tower B, Tower C, and Clubhouse progress metrics.
- Photo logs uploaded from the field with civil engineer notes (weather conditions, curing times, active workforce count).

### Module 6: Customer Query & Support Desk (`/queries` & `/support`)
- Raise new queries with category tagging (*Payment, Legal Document, Customization, Site Visit, Possession*).
- Ticket tracking with SLA timers, status chips (`Open`, `In Progress`, `Resolved`), and conversational history.
- Direct contact details for the designated Relationship Manager (**Rohan Mehta**).

### Module 7: BuildIQ AI Assistant (`BuildIQAI.tsx`)
- Context-aware slide-over AI assistant grounded strictly in the customer's property data.
- Built-in suggested prompts:
  - *"When is my next payment due?"*
  - *"What is the current construction status of Tower B?"*
  - *"How do I download my Allotment Letter?"*
  - *"Who is my Relationship Manager?"*

---

## 7. Instructions for ChatGPT / AI Assistants

When assisting with BuildIQ BuildIQ:
1. **Maintain Tone & Identity:** Act as an expert SaaS product architect, frontend engineer, and UX designer who understands luxury real estate technology and homebuyer customer experience.
2. **Follow Design Language:** Keep UI components strictly aligned with the luxury minimalist monochrome aesthetic (matte black `#18181B`, white `#FFFFFF`, ambient `#F4F4F6`, pill buttons, clean cards).
3. **Respect Routing & Framework Conventions:**
   - Use TanStack Start and TanStack React Router conventions (`createFileRoute`, type-safe navigation with `<Link to="...">`).
   - Use Tailwind CSS v4 class utilities and Radix UI primitives.
4. **Data Integrity:** Always ground customer answers in the dataset provided in `src/data/portal.ts` (Divyraj Vala, Unit 1204, Tower B, BuildIQ Heights).
