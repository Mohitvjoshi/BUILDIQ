# Product Requirement Document (PRD)

## BuildIQ SiteIQ — Builder & Construction Management Application

**Product Version:** 1.0.0  
**Target Platform:** Mobile (iOS / Android via Capacitor), Tablet (iPad), and Web Desktop  
**Primary Users:** Real Estate Builders, Site Civil Engineers, Sales & CRM Teams, Accounts & Finance Staff, Legal Documentation Officers  
**Backend & Database:** Supabase (PostgreSQL, Row Level Security, S3 Storage)  
**Companion Product:** BuildIQ BuildIQ Homebuyer Customer Portal

---

## 1. Executive Summary & Vision

### 1.1 Problem Statement

Real estate developers and construction firms currently manage project data across fragmented silos: WhatsApp groups for site photos, Excel spreadsheets for customer payment ledgers, paper files for legal agreements, and disconnected ERPs. This results in:

- Delayed construction progress reporting to homebuyers.
- Manual and error-prone reconciliation between actual site milestones and customer demand letters.
- Lack of real-time verified document access for buyers.
- High CRM overhead answering repetitive customer status queries.

### 1.2 Product Vision

**BuildIQ SiteIQ** is a mobile-first internal operations application designed specifically for construction teams to capture, upload, and manage all site activities, unit inventory, customer payments, and verified documents in real time. Every data point entered in BuildIQ SiteIQ instantly feeds the **BuildIQ BuildIQ Customer Website**, creating a transparent, real-time bridge between developer operations and homebuyers.

### 1.3 Key Success Metrics (KPIs)

- **Progress Update Latency:** Site updates and stage percentage adjustments reflected on the customer portal in `< 5 seconds`.
- **Payment Reconciliation Speed:** 100% of incoming milestone installments recorded with bank transaction IDs within `24 hours` of receipt.
- **Document Turnaround Time:** Legal documents (Allotment letters, Agreement for Sale, NOCs) verified and published to buyer portals within `48 hours`.
- **Customer Support Ticket Resolution:** Average response time reduced by `60%`.

---

## 2. User Personas & Role-Based Access Control (RBAC)

| Role                               | Key Persona                            | Primary Responsibilities                                                                       | Core App Permissions                                                                                    |
| :--------------------------------- | :------------------------------------- | :--------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------ |
| **Site Civil Engineer**            | _Rajesh Sharma (Senior Site Engineer)_ | Tracks physical construction, supervises slab casting, takes on-site photos with phone camera. | Update 8 stage progress % sliders, upload live site photos/videos, post tower updates.                  |
| **Sales & CRM Manager**            | _Rohan Mehta (Relationship Manager)_   | Manages customer unit bookings, records KYC, handles buyer communications.                     | Create unit allotments, edit customer profiles, assign relationship managers, manage support tickets.   |
| **Finance & Accounts**             | _Pooja Shah (Accounts Officer)_        | Tracks milestone collections, verifies RTGS/NEFT receipts, balances escrow accounts.           | Record installment payments, upload bank receipts, recalculate dues, generate milestone demand letters. |
| **Legal & Documentation**          | _Anil Verma (Legal Counsel)_           | Drafts and verifies Allotment Letters, Agreements for Sale, Index II, and Bank NOCs.           | Upload PDFs, toggle verification status (`Verified`, `Pending`, `Action Required`).                     |
| **Project Director (Super Admin)** | _Executive Management_                 | Monitors multi-tower progress, cash flow, receivables, and overall delivery timeline.          | Full read/write access, system configurations, broadcast announcements, audit logs.                     |

---

## 3. System Architecture & Data Sync

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                 📱 BUILDIQ SITEIQ — BUILDER APPLICATION                      │
│                (Native Mobile / Tablet / Desktop Workspace)                 │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Site Camera & Stage Sliders   • Payment & Escrow Ledger Entry            │
│  • Visual Tower Unit Inventory   • Document Verification Desk               │
│  • Customer Allotment Engine     • Realtime Support Chat Inbox              │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                       ▼ (Authenticated HTTPS & Supabase SDK)
┌─────────────────────────────────────────────────────────────────────────────┐
│                 ⚡ CENTRAL BACKEND & STORAGE (SUPABASE)                      │
├─────────────────────────────────────────────────────────────────────────────┤
│  • PostgreSQL Relational Tables (Projects, Towers, Units, Bookings, Payments)│
│  • S3 Storage Buckets: `site-media` (Public HD Photos) & `legal-documents`   │
│  • Row-Level Security (RLS) & Webhooks                                       │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                       ▼ (Real-time Queries & TanStack Query)
┌─────────────────────────────────────────────────────────────────────────────┐
│                 🌐 BUILDIQ BUILDIQ — CUSTOMER WEB PLATFORM                   │
│                     (Homebuyer Portal — Divyraj Vala)                      │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Live Unit 1204 Status         • Tri-Segment Paid vs Outstanding Bar      │
│  • 4-Stage Construction Tracker  • Download Verified Legal PDFs & NOCs      │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3.1 Mobile UI Reference & Screen Architecture (Design Reference Specification)

The mobile application UI strictly follows the luxury minimalist monochrome aesthetic, typography, and capsule interactions illustrated in the design reference:

### 🎨 Visual Theme & Color System (From Design Reference):

- **Primary / Brand Action:** Solid Matte Black (`#111111` / `#000000`) with Crisp White Text (`#FFFFFF`).
- **Canvas / App Background:** Soft Ambient Warm Off-White / Light Grey (`#F6F7F9` / `#F3F4F6`).
- **Card Backgrounds:** Pure White (`#FFFFFF`) with `rounded-3xl` (24px–28px) smooth radii.
- **Inactive Pills & Spec Tags:** Soft Neutral Light Grey (`#EFEFF2` / `#E8E8EB`) with dark grey text (`#333333` / `#555555`).
- **Text Hierarchy:** Deep Charcoal / Black (`#111111`) for headings; Neutral Grey (`#737373` / `#8E8E93`) for subtitles and meta details.
- **Accent Details:** Warm Amber / Gold (`#F59E0B`) for rating stars; Emerald Dot (`#10B981`) for active status pills.

---

### 📱 6 Core Mobile Screens Breakdown:

1. **Screen 1: Home / Feed & Tower Overview**:
   - **Header Bar**: Left hamburger drawer icon, Center location/tower dropdown (`Vesu, Surat ⌵` / `Tower B ⌵`), Right notification bell with unread badge dot.
   - **Personal Greeting**: Bold black typography: `Hey Engineer 👋` / `Welcome Here`.
   - **Filter Capsule Pills**: Horizontal scrolling pill tabs (`All Units`, `Tower A`, `Tower B`, `Tower C`, `Amenities`) with solid Matte Black active capsule and soft grey inactive capsules.
   - **Unit / Tower Showcase Cards**: `rounded-3xl` pure white cards with HD image preview, floating top-right action buttons (Heart & Expand Arrow on translucent white circles), status pill (`• Under Construction`), rating (`★ 4.8`), title (`Tower B • Unit 1204`), price (`₹1.42 Cr`), and soft grey spec pills (`1,485 sq.ft`, `3 Beds`, `3 Washroom`, `2 Parking`).
   - **Bottom Navigation Dock**: Floating glassmorphic white/translucent capsule dock with dark active icons: `Home`, `Explore`, `Inventory`, `Messages`, `Profile`.

2. **Screen 2: Interactive Site Map & Zone Explorer**:
   - High-contrast clean architectural map with solid dark circular milestone pins (`Tower B`, `Clubhouse 02`, `Tower A`).
   - Floating property preview card pinned to bottom with direct link to unit inspector.

3. **Screen 3: Unit & Construction Detail Inspector**:
   - Full-bleed rounded hero image with floating media badge (`▶ 4 Site Photos`), quick call/chat buttons for buyer's RM.
   - Stage progress summary, detailed carpet/built-up area specs, and description block.
   - Gallery row with thumbnail previews.
   - Dual-Action Bottom Bar: `[📸 Upload Site Photo]` (soft grey pill) and `[💳 Record Payment]` (solid Matte Black capsule).

4. **Screen 4: Inspection & Milestone Date/Time Picker Modal**:
   - Compact unit header summary banner.
   - "Select Date" monthly calendar grid with circular solid black active date pill (`16`).
   - "Select Time" horizontal scrollable time wheel slider (`11:30 AM`).
   - Bottom actions: `[Cancel]` (soft light pill) and `[Continue]` (solid Matte Black capsule).

5. **Screen 5: Payment & Transaction Ledger Sheet**:
   - Bottom modal sheet with drag handle pill.
   - Payment method selector: Clean radio cards for _NEFT / RTGS_, _Home Loan (HDFC)_, _Cheque_, _Escrow Transfer_.
   - Total amount callout card (`₹8,50,000` / `₹14,20,000`) with milestone ledger breakdown (Agreement Base, Service Tax/GST, Net Due).
   - Solid full-width bottom button: `[Pay Now / Record Payment]` (solid Matte Black capsule).

6. **Screen 6: Confirmation & Success Screen**:
   - Centered dark/gold checkmark badge in rounded square container.
   - Headline: `Booking Confirmed` / `Payment Recorded`.
   - Subtitle: "Customer Divyraj Vala's portal and ledger have been updated in real-time."

---

## 4. Detailed Feature Specifications

### Module 1: Management KPI Dashboard

- **Purpose:** Executive high-altitude view of project financial health and construction velocity.
- **Features:**
  - **Financial Metrics:** Total Agreement Value, Total Collections Received (₹ Cr), Total Outstanding Receivables (₹ Cr), Collection Efficiency (%).
  - **Site Velocity:** Overall Project Completion Percentage (e.g. `72%`), Tower A (`76%`), Tower B (`82%`), Tower C (`69%`).
  - **Quick-Action Floating Command Bar:**
    - `[📸 Snap Site Photo]` → Direct camera access.
    - `[💳 Record Payment]` → Opens quick receipt entry modal.
    - `[📋 New Allotment]` → Unit booking wizard.
    - `[📁 Upload Document]` → Drag-and-drop PDF ingestion.

---

### Module 2: Construction Progress Hub & Site Camera

- **Purpose:** Allows site supervisors to update construction stages and upload verified photo proof directly from the job site.
- **Features:**
  - **Multi-Tower Selector:** Toggle between _Tower A_, _Tower B_ (Customer Unit 1204), _Tower C_, and _Clubhouse & Amenity Zone_.
  - **8-Stage Percentage Sliders:**
    1. `Foundation` (0–100%)
    2. `Structure` (0–100%)
    3. `Brickwork` (0–100%)
    4. `Electrical` (0–100%)
    5. `Plumbing` (0–100%)
    6. `Plastering` (0–100%)
    7. `Finishing` (0–100%)
    8. `External Development` (0–100%)
  - **Live Photo/Video Ingestion:**
    - Captures images via device camera (`@capacitor/camera`) or photo library.
    - Automatically applies timestamp, GPS geotag, selected tower, and stage tag.
    - Direct multi-image upload to `site-media` Supabase Storage bucket.
  - **Site Feed Editor:** Ability to edit descriptions or delete outdated milestone updates.

---

### Module 3: Inventory & Customer Unit Allotment

- **Purpose:** Visual sales inventory manager and customer allotment engine.
- **Features:**
  - **Interactive Tower Matrix:** Visual grid showing all units per floor with color-coded status badges (`Available`, `Booked`, `Reserved`).
  - **Unit Configuration:** Carpet area (sq.ft.), built-up area, configuration (2/3/4 BHK), parking allotments (e.g. _Level B1 - 2 slots_), facing direction, base price.
  - **Customer Allotment Wizard:**
    - Step 1: Select Tower & Unit (e.g. _Tower B - Unit 1204_).
    - Step 2: Customer KYC entry (Name, Email, Mobile, Address, PAN, Aadhaar, Emergency Contact).
    - Step 3: Set Agreement Value (e.g. `₹1,42,00,000`), Token Booking Amount (e.g. `₹14,20,000`), and assign Relationship Manager (_Rohan Mehta_).
    - Step 4: Auto-generates standard 8-stage milestone installment schedule.
  - **Bulk Import:** One-click CSV/Excel upload to import multiple units or customer records at once.

---

### Module 4: Financial Ledger & Milestone Payment Recording

- **Purpose:** Accounts ledger to record customer collections, manage milestone installments, and track escrow dues.
- **Features:**
  - **Installment Payment Entry:**
    - Customer & Unit lookup.
    - Milestone selector (e.g., _Installment #05 — Structure Stage_).
    - Amount Paid entry (₹).
    - Payment Mode selection (_NEFT_, _RTGS_, _Cheque_, _Home Loan - HDFC_, _Cash_).
    - Bank Transaction / UTR ID entry.
    - Payment Receipt file upload (PDF/JPG).
  - **Automatic Ledger Balancing:**
    - Instantly recalculates `Total Paid`, `Outstanding Balance`, and `Paid %` (`51%`).
    - Updates next upcoming installment date and amount (e.g. _₹8.5L due 15 Oct 2026_).
  - **Demand Letter Generator:**
    - 1-click export of official milestone demand notices with developer letterhead and RERA Escrow Bank Details (_HDFC Bank, Vesu Branch_).

---

### Module 5: Legal Document Vault & Verification Desk

- **Purpose:** Centralized repository for customer legal documents and compliance certificates.
- **Features:**
  - **Document Ingestion Dropzone:** Upload files directly to customer records.
  - **Supported Document Categories:**
    - _Booking Application Form_
    - _Allotment Letter_
    - _Agreement for Sale_
    - _Sale Deed (Draft & Final)_
    - _Registration Receipt_
    - _Payment Receipts (#01 to #08)_
    - _Bank NOC / Loan Release Certificates_
    - _Property Tax & Assessment Papers_
  - **3-State Verification Workflow:**
    - `Verified` (Green Badge — Visible and downloadable on Customer Portal).
    - `Pending Verification` (Orange Badge — Internal review in progress).
    - `Action Required` (Red Badge — Requires re-upload or customer signature).

---

### Module 6: Customer Query & Support Desk

- **Purpose:** In-app CRM ticketing system to manage buyer inquiries.
- **Features:**
  - **Department Filter:** Filter tickets by _Project Team_, _Finance Team_, or _Documentation Team_.
  - **Priority Tags:** `High`, `Medium`, `Low`.
  - **Threaded Chat Interface:** Real-time bi-directional messaging between builder staff and homebuyers.
  - **Resolution Workflow:** Toggle status between `Open`, `In Progress`, `Waiting for Customer`, and `Resolved`.

---

### Module 7: Announcements & Broadcast Feeds

- **Purpose:** Push mass project updates and site walkthrough invitations to all registered buyers.
- **Features:**
  - Title, date, rich-text description, and hero banner image.
  - Preview how the announcement will appear on the customer website.

---

## 5. Database Schema & Data Models

The application communicates with Supabase across **12 primary tables** and **2 storage buckets**:

```
├── public.projects            (Master project metadata, RERA, overall completion %)
├── public.towers              (Tower A, B, C progress %, current floor, next activity)
├── public.units               (Unit 1204 specs, configuration, pricing, status)
├── public.customers           (Divyraj Vala, KYC, contact info, assigned RM)
├── public.bookings            (Booking code, agreement value, paid vs outstanding)
├── public.payments            (Installments #01-#08, UTR IDs, payment mode, receipts)
├── public.construction_stages (8 stage trackers: Foundation, Structure, Brickwork, etc.)
├── public.site_updates        (Site logs, descriptions, timestamps, image URLs)
├── public.documents           (Allotment letters, sale deeds, verification status)
├── public.queries             (Customer support tickets, categories, priority)
├── public.query_messages      (Chat messages thread between staff & buyers)
└── public.announcements       (Broadcast notices, milestone celebrations)
```

**Storage Buckets:**

- `site-media`: Public read access for HD progress photography and videos.
- `legal-documents`: Secure storage for PDF legal files and payment receipts.

---

## 6. Non-Functional Requirements (NFRs)

### 6.1 Performance & Responsiveness

- **Image Compression:** On-site photos automatically compressed to WebP/JPEG (`< 1.5MB`) on upload to optimize bandwidth.
- **Realtime Sync:** Instant UI updates powered by Supabase Realtime WebSocket subscriptions.
- **Optimistic UI:** Instant toast feedback via Sonner on all form submissions and stage slider adjustments.

### 6.2 Security & Compliance

- **Row-Level Security (RLS):** Authenticated staff access with role-based policies.
- **RERA Compliance:** Financial calculations strictly conform to RERA milestone-based escrow billing regulations.
- **Encrypted Storage:** Customer identity documents (PAN, Aadhaar, Sale Deeds) stored with encrypted HTTPS transfer.

### 6.3 Mobile & Offline Readiness

- Touch-optimized gestures for tablet inspection checklists.
- Camera and file access powered by native `@capacitor/camera` and `@capacitor/filesystem`.

---

## 7. Product Release Roadmap

```
Phase 1: Database & Core Foundation (Current)
├── Supabase Schema Migration & Initial Seed Data
├── Project & Tower Master Setup
└── Customer & Unit Allotment Engine

Phase 2: On-Site Engineering & Media Engine
├── 8-Stage Progress Sliders with Instant Sync
├── Mobile Camera Photo Ingestion
└── Site Update Feed & Multi-Tower Switching

Phase 3: Financials & Legal Document Vault
├── Installment Payment Recording & Ledger Auto-Calculation
├── PDF Ingestion with 3-State Verification Workflow
└── Demand Letter Generation

Phase 4: CRM, Queries & Native Mobile Build
├── Customer Support Ticket Chat Desk
├── Mass Announcement Broadcasts
└── Capacitor iOS (.ipa) & Android (.apk) Production Build
```
