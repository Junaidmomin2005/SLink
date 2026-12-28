# SLink (`slink.in`)

**SLink** is a 100% client-side digital identity, UAN/EPFO employment, and social trust infrastructure web application built with React 18, TypeScript, Vite, Tailwind CSS, Three.js, and Framer Motion.

> **Service Status:** `All services are temporarily closed` — displayed permanently beneath the sticky navigation bar and enforced across all terminal submission, onboarding, credit purchase, and publishing actions.

---

## Core Capabilities

- **Landing Experience (`/`)**
  - High-contrast Deep Obsidian Navy hero featuring an interactive Three.js 3D cryptographic trust sphere (`src/three/TrustSphereCanvas.tsx`) with floating verification telemetry cards.
  - Fraud context metrics, 3-Node Verification Architecture bento grid, interactive security pillar inspector, and FAQ accordion.
- **Verification Workspace (`/workspace`)**
  - **Social ID Integration Hub:** 25 platforms across `Social & Messaging`, `Tech & Developer`, and `Creator & Portfolio` with search, category filters, URL handle formatting, per-handle `Public` / `Locked` selective-disclosure toggles, and a live stack preview.
  - **Identity Verification:** 4-step interactive wizard covering DPDP Act & Zero-Storage consent, DigiLocker / Passport / Driving License OTP entry, local webcam or 3D biometric depth mesh liveness preview, and attestation summary.
  - **Professional & UAN Anchor:** LinkedIn/GitHub linking, corporate email domain detection, local Resume PDF inspection, and 12-digit UAN/EPFO tenure credential preview (with explicit salary non-disclosure).
- **B2B Clients Portal (`/b2b`)**
  - **Company / Business Verification:** Pre-interview 3D liveness & UAN screening request form, searchable/filterable Candidate Screening Console with inspection drawer, Prepaid API Credit Wallet estimator, and `cURL` / JSON webhook snippet viewer.
  - **Marriage Bureau Verification:** 3-layer family trust breakdown, bureau candidate intake form, printable Matrimonial Trust Certificate modal with QR seal, and interactive Partner Revenue Calculator.
- **Public Verified Profile (`/profile` & `/@name_surname`)**
  - Shareable profile view with copy-link toast, QR code modal, animated 3-Node Trust Score ring, EPFO-confirmed employment timeline, and `Public` / `Locked` social links.
- **Security (`/security`) & Pricing (`/pricing`)**
  - Interactive Zero-Storage Memory Purge pipeline inspector, Anti-OSINT/DPDP/Active Liveness architecture modules, and Individual, Startup Credit Wallet, and Marriage Bureau Partner tiers.

---

## Tech Stack

- **Framework:** React 18 + TypeScript + React Router v6
- **Build Tool:** Vite 5 with Rollup manual vendor chunking
- **Styling:** Tailwind CSS + `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono`
- **3D & Motion:** Three.js (lazy-loaded WebGL canvas) + Framer Motion + Lucide React

---

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Typecheck and create production build
npm run build

# Preview production build locally
npm run preview
```

---

## Project Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — Component hierarchy, state boundaries, routing, and responsive layout tiers.
- [PERFORMANCE.md](./PERFORMANCE.md) — Route and WebGL code-splitting, Three.js GPU optimizations, font loading, and zero-layout-shift rules.
