# SLink (`slink.in`) — Frontend Architecture

## 1. Architectural Overview
SLink is a 100% client-side, multi-route React 18 + TypeScript single-page application engineered for digital identity, UAN/EPFO employment verification, and social trust infrastructure. All interactive flows—including social handle formatting, 4-step identity verification with live webcam/liveness mesh preview, UAN credential preview, B2B screening console, matrimonial trust report generation, and public Verified Profile sharing—execute strictly in browser memory with zero external backend dependencies.

---

## 2. Directory & Module Structure

```text
src/
├── main.tsx                        # React 18 root hydration & BrowserRouter mount
├── App.tsx                         # Global MotionConfig, Route tree, Suspense boundaries
├── index.css                       # Tailwind directives, custom tokens, scrollbar & typography rules
├── data/
│   ├── platforms.ts                # 24+ social/developer/creator platforms with SVG glyph keys & URL builders
│   ├── b2bData.ts                  # B2B screening records, credit packs, API payload templates
│   └── profileData.ts              # Public Verified Profile records & FAQ/Architecture datasets
├── hooks/
│   ├── useDocumentTitle.ts         # Route-level HTML <title> synchronization
│   ├── useMediaQuery.ts            # Breakpoint detection for responsive Three.js LOD & drawer behavior
│   └── useClipboard.ts             # Copy-to-clipboard state with timed reset feedback
├── three/
│   └── TrustSphereCanvas.tsx       # Lazy-loaded Three.js WebGL 3D cryptographic verification lattice
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              # Sticky header + mobile drawer + permanent service-closed status bar
│   │   ├── Footer.tsx              # Institutional dark-obsidian footer with compliance & status seal
│   │   └── PageShell.tsx           # Consistent max-width container & vertical spacing wrapper
│   ├── ui/
│   │   ├── SLinkLogo.tsx           # Custom geometric SVG emblem & wordmark
│   │   ├── ServiceClosedButton.tsx # Canonical disabled final-step CTA with Lock icon & crimson-slate styling
│   │   ├── PlatformIcon.tsx        # Crisp custom SVG brand glyphs for 25 social/dev/creator platforms
│   │   ├── StatusBadge.tsx         # Semantic verification badges (Verified, Pending, Risk Flagged, Locked)
│   │   └── TrustScoreRing.tsx      # Animated SVG circular progress indicator for 3-Node Trust Score
│   ├── workspace/
│   │   ├── SocialHubModule.tsx     # Module A: 24+ platforms, search, category filter, Public/Locked toggles
│   │   ├── IdentityWizardModule.tsx# Module B: 4-step consent, Gov ID OTP UI, live webcam/mesh liveness, summary
│   │   └── ProfessionalUanModule.tsx# Module C: LinkedIn/Work Email/GitHub/PDF + UAN/EPFO card preview
│   └── b2b/
│       ├── MarriageBureauPortal.tsx# Matrimonial bureau intake, revenue calculator, Trust Certificate modal
│       └── BusinessScreeningPortal.tsx # Pre-interview screening form, filterable table, drawer, API credit wallet
└── pages/
    ├── HomePage.tsx                # / — Hero + Three.js sphere, fraud context, 3-Node Bento, security, FAQ
    ├── WorkspacePage.tsx           # /workspace — 3-module interactive verification studio
    ├── B2BPage.tsx                 # /b2b — Segmented enterprise portal (Marriage Bureau & Company Screening)
    ├── ProfilePage.tsx             # /profile & /@:handle — Live public Verified Profile & QR modal
    ├── SecurityPage.tsx            # /security — Interactive zero-storage purge & anti-OSINT architecture
    └── PricingPage.tsx             # /pricing — Individual, Startup Wallet, and Marriage Bureau Partner tiers
```

---

## 3. State Management & Data-Flow Boundaries
- **No Global Redux/Context Bloat:** State is colocated at the lowest common ancestor for each workflow so route transitions and tab switches remain isolated and deterministic.
- **Workspace State:** `WorkspacePage` holds only the active module tab (`social` | `identity` | `professional`), while each module (`SocialHubModule`, `IdentityWizardModule`, `ProfessionalUanModule`) encapsulates its own form inputs, validation state, privacy toggles, and webcam stream lifecycle (`MediaStream` cleanup guaranteed on unmount).
- **URL-Driven Routing:**
  - `/` → `HomePage`
  - `/workspace` → `WorkspacePage` (supports `?module=social|identity|professional`)
  - `/b2b` → `B2BPage` (supports `?segment=bureau|business`)
  - `/profile` and `/@name_surname` (plus `/@:handle`) → `ProfilePage` (with `/passport` redirecting to `/profile`)
  - `/security` → `SecurityPage`
  - `/pricing` → `PricingPage`
- **Service-Closed Enforcement Boundary:**
  - The permanent navbar banner (`All services are temporarily closed`) is rendered inside `Navbar.tsx` directly below the `<header>` bar, persisting across every route.
  - Every terminal submission or purchase CTA routes through `ServiceClosedButton.tsx`, which hard-enforces `disabled={true}`, `aria-disabled="true"`, `type="button"`, `cursor-not-allowed`, lock iconography, and exact copy `All services are temporarily closed`.

---

## 4. Responsive Breakpoints & Layout Math
All pages enforce `overflow-x-hidden` at the shell level and adhere to four responsive tiers:
1. **Small Mobile (`320px – 479px`):** Single-column flow, `min-h-[44px]` touch targets, full-height mobile drawer navigation, horizontal pill scrollers with edge fade masks, stacked split panels.
2. **Large Mobile & Tablet (`480px – 1023px`):** 2-column adaptive grids, collapsible sidebar replaced by sticky pill bar, compact Three.js canvas (`h-[320px]`).
3. **Laptop (`1024px – 1439px`):** Multi-column asymmetric bento grids, persistent left workspace sidebar (`260px`) + fluid workbench pane.
4. **Desktop & Ultrawide (`1440px – 2560px+`):** Centered `max-w-7xl` (`1280px`) containers with balanced horizontal padding (`px-4 sm:px-6 lg:px-8`) preventing excessive line lengths.
