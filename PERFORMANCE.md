# SLink (`slink.in`) — Frontend Performance & Optimization Specification

## 1. Bundle Splitting & Route Lazy-Loading
- **Route-Level Code Splitting:** Every route page (`HomePage`, `WorkspacePage`, `B2BPage`, `PassportPage`, `SecurityPage`, `PricingPage`) is loaded via `React.lazy()` wrapped in a `<Suspense>` boundary with a height-matched alabaster/obsidian skeleton loader to prevent layout jumps.
- **3D WebGL Isolation:** `three` (~150 kB gzipped) is strictly isolated inside `src/three/TrustSphereCanvas.tsx` and loaded via `React.lazy()` so non-Hero routes (`/workspace`, `/b2b`, `/passport`, `/security`, `/pricing`) never download or parse Three.js chunks unless `/` is visited.
- **Vendor Chunking (`vite.config.ts`):** Manual Rollup chunk splitting separates `react-vendor` (`react`, `react-dom`, `react-router-dom`), `motion-vendor` (`framer-motion`), and `three-vendor` (`three`) for optimal HTTP/2 caching.

---

## 2. Three.js WebGL Runtime Optimization
`TrustSphereCanvas.tsx` implements strict hardware and power budgets to sustain 60fps across mobile and desktop GPUs:
1. **Device Pixel Ratio Clamping:** `renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))` prevents 3x/4x retina oversampling bottlenecks.
2. **IntersectionObserver Viewport Pause:** The `requestAnimationFrame` loop automatically suspends whenever the Hero canvas scrolls out of the viewport (`isIntersecting === false`) or when `document.hidden` is `true`, eliminating background GPU/CPU drain.
3. **Responsive Geometry Level of Detail (LOD):**
   - Desktop (`>= 768px`): Geodesic icosahedron detail level `2` with full orbital trust node rings and dynamic connection filaments.
   - Mobile (`< 768px`): Reduced detail level `1` with fewer point sprites and simplified filament buffers.
4. **Reduced Motion & WebGL Fallback:** Honors `prefers-reduced-motion: reduce` (renders a static architectural frame or gentle CSS SVG orbital fallback) and catches WebGL context creation errors cleanly with an inline SVG cryptographic lattice fallback—never throwing uncaught runtime errors on low-power devices.
5. **Deterministic Disposal:** On unmount, all `BufferGeometry`, `Material`, `Renderer` contexts, resize listeners, and pointer listeners are explicitly disposed (`geometry.dispose()`, `material.dispose()`, `renderer.dispose()`).

---

## 3. Typography & Zero Layout Shift (CLS = 0)
- **Font Preconnect & Swap:** Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`) use `<link rel="preconnect">` to `fonts.googleapis.com` and `fonts.gstatic.com` with `&display=swap` and matched metric fallbacks (`system-ui`, `monospace`).
- **Fixed Reserve Dimensions:**
  - Sticky Navbar (`h-16`) + Permanent Status Notice (`min-h-[36px]`) occupy deterministic vertical space on initial paint.
  - Hero 3D canvas container reserves explicit aspect/min-height (`h-[340px] sm:h-[400px] lg:h-[480px]`) prior to lazy WebGL mount.
  - `TrustScoreRing` and `SLinkLogo` use explicit `width`, `height`, and `viewBox` attributes.

---

## 4. Animation & Media Efficiency
- **GPU-Composited Properties Only:** All Framer Motion transitions animate strictly `transform` (`x`, `y`, `scale`, `rotate`) and `opacity`, avoiding layout-thrashing properties (`width`, `height`, `top`, `left`).
- **Webcam Lifecycle Hygiene:** `IdentityWizardModule` acquires `navigator.mediaDevices.getUserMedia` only on explicit user click in Step 3 and immediately invokes `track.stop()` across all tracks upon step change, tab switch, or component unmount.
- **Zero Raster Bloat:** All brand logos, platform glyphs (25 platforms), biometric contours, QR verification seals, and trust stamps are crisp inline SVGs—eliminating external image network waterfalls.
