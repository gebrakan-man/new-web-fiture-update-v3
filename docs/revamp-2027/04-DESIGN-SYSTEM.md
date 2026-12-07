# 04 — Design system (R2, R3, R4)

The v2 design system stays: Inter, spacing, radii, grid, components and motion language. This doc changes only **colour (R3)**, **card surface (R4)** and **scroll behaviour (R2)**.

Reference images are in `docs/revamp-2027/assets/`:

| File | Use |
|---|---|
| `ref-colour-01-bloomcare.webp` | Image 1, the main palette: deep teal, mint, ice |
| `ref-colour-02-mint-room.png` | Image 2: mint wall and soft daylight |
| `ref-colour-03-vivere-glass.png` | Image 3: neutral background with teal-grey glass panels (colour **and** glass) |
| `ref-glass-04-moodboard.webp` | Image 4: glass card treatment |
| `ref-platform-hub-wide.png` | The client's own discovery-map art in brand colours (a cross-check for hue) |

## 1. Principles

1. **Same site, new skin.** Someone who knows v2 should recognise every section.
2. **Teal is the dark.** Where v2 used near-black, use deep teal. Nothing on the site is darker than `#053A42`.
3. **Light, airy, clinical-calm.** Ice and mint backgrounds, deep-teal anchors, mint and sky accents. Image 1 is the mood.
4. **Glass only where it can be seen.** Glass needs something behind it, such as a tint, a gradient, a photo or video.

## 2. Colour (R3)

### 2.1 Palette (sampled from refs 1–3 plus brand guide)

| Token | Hex | Source | Role |
|---|---|---|---|
| `--color-teal-950` | `#053A42` | darkened from ref 1 | Deepest surface (footer base, video letterbox). **Darkest colour allowed.** |
| `--color-teal-900` | `#074852` | ref 1, deep teal | Dark sections, hero overlay, dark cards |
| `--color-teal-800` | `#08506D` | brand guide, hover text background | Alternate dark surface, hover overlays at 90–95% |
| `--color-teal-700` | `#0A7B88` | v2 | Strong interactive (hover, pressed) |
| `--color-primary` | `#07A3B1` | v2 primary, kept | Buttons, links, focus ring |
| `--color-teal-400` | `#53B1CB` | brand guide hover overlay | Image overlay at 20% |
| `--color-teal-300` | `#65BCBC` | ref 1, mid teal | Accent fills, icons on dark |
| `--color-glass-teal` | `#7ECCCB` | ref 1, glass teal | Glass tint, dividers on dark |
| `--color-mint-wall` | `#81B6B0` | ref 2 | Muted section background (sparingly) |
| `--color-mint` | `#8FD6C6` | brief, kept | Accent highlights, chips |
| `--color-mint-cta` | `#9BDFDF` | ref 1, CTA mint | Secondary button fill on dark |
| `--color-sky` | `#BCE0EE` | brief, kept | Accent, gradients |
| `--color-ice` | `#E5FFFF` | ref 1 | Light tint sections |
| `--color-ice-50` | `#F5FFFF` | ref 1 | Lightest tint |
| `--color-background` | `#F3F8F7` | between ref 3 `#F2F2F2` and ice | Page background |
| `--color-foreground` | `#1D323A` | v2, kept | **Body text ink**: slate-teal, not black |
| `--color-ink-secondary` | `#36545A` | replaces `#3F3F3F` | Secondary text |
| `--color-muted-foreground` | `#5C7278` | v2, kept | Muted text (AA on white and ice) |

**Accent red `#DA053E`** (from the Copy Template) is **not used**. It appears in none of the references (`08` Q7).

### 2.2 Old → new mapping (do this as a token sweep, not by eye)

| v2 hex / token | v3 |
|---|---|
| `#062830` (96 uses), `--color-obsidian #0B252E` | `#074852` (`teal-900`) |
| `#07191F`, `--color-obsidian-deep`, `#0B222A` | `#053A42` (`teal-950`) |
| `--color-obsidian-card #0F2F39` | `#08506D` (`teal-800`), or `.glass-card--teal` |
| `#064E59` | `#08506D` |
| `#3F3F3F` (`--color-ink-secondary`) | `#36545A` |
| `#F7F8F7`, `#F6FBFA` | `#F3F8F7` (`--color-background`) |
| `#000`, `#000000`, `black`, `rgba(0,0,0,…)` | text → `#1D323A`; shadows → `rgba(7,72,82,α)`; overlays → `rgba(7,72,82,α)` or `rgba(5,58,66,α)` |
| `bg-black/…`, `from-black`, `text-black` (Tailwind) | `bg-teal-950/…`, `from-teal-900`, `text-foreground` |
| `#1D323A`, `#07A3B1`, `#5C7278`, `#8FD6C6`, `#BCE0EE`, `#0A7B88`, `#D9E2E0`, `#E9F2F0` | **keep** |

**Procedure:**
1. Add the new tokens to `@theme inline` in `src/app/globals.css`. Rename the `obsidian*` tokens to `teal-9xx` and keep temporary aliases, so the build never breaks.
2. Replace **hard-coded hexes** in components with token classes (`bg-[#062830]` → `bg-teal-900`). v2 has 104 unique hexes. Only the ones above must change, but prefer tokens for anything you touch.
3. Run the grep in `09` §2 until it returns nothing.
4. Canvas or WebGL colours (`StarfieldAtmosphereCanvas`, `LiveGradientCanvas`) are set in JS. Change their colour constants too. The footer uses `StarfieldAtmosphereCanvas` on `bg-[#07191F]`. Make the base `teal-950 → teal-900` and the particles `#9BDFDF` / `#E5FFFF`.

### 2.3 Gradients (allowed set; don't invent others)

- `--grad-hero`: `linear-gradient(160deg, #074852 0%, #0A7B88 55%, #65BCBC 100%)` for dark-hero variants and closing-CTA panels.
- `--grad-ice`: `linear-gradient(180deg, #F5FFFF 0%, #E5FFFF 100%)` for light tint sections.
- `--grad-mint-sky`: `linear-gradient(135deg, #E5FFFF 0%, #BCE0EE 50%, #8FD6C6 100%)`, the background **behind** glass clusters.
- Soft radial "light blobs" (as in ref 1) are allowed **only** as a background behind a glass group, with at most 2 per viewport. Use `#7ECCCB` and `#BCE0EE` at 35–50% opacity with `blur(60px)`.

### 2.4 Contrast (must pass AA)

| Pair | Ratio target |
|---|---|
| `#1D323A` on `#F3F8F7` / white / `#E5FFFF` | ≥ 7:1 ✔ |
| `#5C7278` on white | ≥ 4.5:1 (check on `#E5FFFF` too) |
| White on `#074852` / `#053A42` / `#08506D` | ≥ 7:1 ✔ |
| White on `#07A3B1` (buttons) | ~3:1. **Fails for small text.** Use `#074852` text on `#07A3B1`, or a darker button `#0A7B88` with white text, or bold 18px+ (large text). Decide once and apply it everywhere. |
| Text on glass | Measure against the *darkest/lightest point* of what's behind it. If it's unsure, raise the glass opacity. |

## 3. Glassmorphism (R4)

### 3.1 Utilities (add once to `globals.css`, `@layer components`)

```css
@layer components {
  .glass-card {
    background: linear-gradient(135deg, rgba(255,255,255,.58) 0%, rgba(255,255,255,.24) 100%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
    backdrop-filter: blur(18px) saturate(140%);
    border: 1px solid rgba(255,255,255,.55);
    box-shadow:
      inset 0 1px 0 rgba(255,255,255,.65),
      0 12px 32px -12px rgba(7,72,82,.28);
    border-radius: 1.5rem; /* 24px; inner elements 16px */
  }
  .glass-card--teal {             /* on dark teal / video / photo */
    background: linear-gradient(135deg, rgba(126,204,203,.22) 0%, rgba(7,72,82,.28) 100%);
    border-color: rgba(229,255,255,.28);
    box-shadow: inset 0 1px 0 rgba(229,255,255,.25), 0 16px 40px -16px rgba(5,58,66,.55);
    color: #F5FFFF;
  }
  .glass-chip {                   /* pills, tabs, stat labels */
    background: rgba(255,255,255,.42);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,.5);
    border-radius: 9999px;
  }
  .glass-card--interactive { transition: transform .35s cubic-bezier(.2,.7,.2,1), box-shadow .35s; }
  .glass-card--interactive:hover { transform: translateY(-4px); box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 20px 44px -14px rgba(7,72,82,.35); }

  @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .glass-card { background: rgba(245,255,255,.92); }
    .glass-card--teal { background: rgba(8,80,109,.92); }
    .glass-chip { background: rgba(245,255,255,.9); }
  }
}
@media (prefers-reduced-transparency: reduce) {
  .glass-card, .glass-chip { background: rgba(245,255,255,.95); backdrop-filter: none; }
  .glass-card--teal { background: rgba(8,80,109,.95); backdrop-filter: none; }
}
```

### 3.2 Look targets

- Ref 3: frosted panels with a thin bright edge, soft teal-grey shadow and no hard drop shadow.
- Ref 4: layered cards overlapping a soft gradient or photo, with a highlight line on the top edge.

### 3.3 Where glass may go, and where it must not

- ✅ Over `--grad-mint-sky`, `--grad-hero`, dark teal sections, photos and videos.
- ✅ Over a section with 1–2 soft light blobs behind the card grid.
- ❌ On a plain white or `#F3F8F7` background with nothing behind. There, use the solid card (`bg-white border-border shadow-sm`, as in v2).
- ❌ Glass nested inside glass (one level only; inner items use `bg-white/40` without blur).
- Performance: at most **~12 blurred elements in a viewport**. On mobile (`<768px`) you may reduce `blur(18px)` to `blur(12px)`.

### 3.4 Apply to these card families

| Component | Cards | Variant |
|---|---|---|
| `XweatherHero` | CTA cluster / any floating stat or credential card | `glass-card--teal` over the hero media |
| Impact numbers block [02] | 4 stat tiles | `glass-card` over `--grad-mint-sky` |
| `WorkspaceSection` | Launch/Grow/Scale tab panel, tab bar (`glass-chip`), 6 service cards | `glass-card`, section bg `--grad-ice` plus blobs |
| `ClinicalImpactSection` | Reel info card, content-type chips, "Read brief" panel | `glass-card--teal` over the video, `glass-chip` |
| `SolutionsPipelineSection` | 5 Difference stage cards, 3 Who-We-Work-With cards | `glass-card` (light section) or `--teal` (dark section) |
| `InsightsSection` | Testimonial cards, portfolio cards (caption plate over image) | `glass-card`; caption plate `glass-card--teal` |
| `HowItWorksSection` | 4 step cards, question list panel | `glass-card` |
| `AboutSection` | Text panel overlapping the team photo | `glass-card--teal` |
| `FaqSection` | Accordion items | **solid** (readability), with optional `glass-card` wrapper over tint |
| `GetStartedSection` | Form panel | `glass-card` over `--grad-hero` |
| `PatientDiscoveryMap` | Platform nodes | `glass-chip` |
| `XweatherNavbar` | Scrolled state bar and mega-menu panel | `glass-card` (navbar already switches theme; keep the logic) |
| Service, clinic and case pages | Capability cards, stat tiles, segment cards, related links | `glass-card` over tint |
| Portfolio cards | Hover overlay | Brand-guide spec: image overlay `#53B1CB` at 20%, text plate `#08506D` at 90–95%, white text (see `assets/ref-brandguide-casestudy-hover-devnote.png`) |

## 4. Typography, radii, spacing (unchanged)

- Font: **Inter** (self-hosted, `public/fonts`). Don't change it. The impeccable "overused font" rule is suppressed in `.impeccable/config.json`.
- Keep v2's sizes, weights and tracking. Headings may need `text-balance` to avoid orphans after the copy changes.
- Radii: cards 24px (`rounded-3xl`), inner 16px, chips full. Use these consistently. If v2 mixes 12, 14, 20 and 28, settle on 16 and 24 for the cards you touch.
- Spacing: v2's section paddings and `--container-px` stay.

## 5. Motion (R2)

### 5.1 REMOVE: only the Lenis scroll easing

"Remove the scroll effect" means **only** the eased, floaty feel that Lenis adds to every wheel or trackpad scroll. Scrolling must feel like a normal browser page. **Nothing else changes.**

| What | Where | How |
|---|---|---|
| Lenis smooth scroll (easing/inertia on every scroll) | `src/components/providers/SmoothScrollProvider.tsx`, `src/app/globals.css` (`html.lenis`, `.lenis-smooth`, … around line 87+), `package.json` (`lenis`) | Delete the Lenis instance, its RAF loop and its CSS, then `npm uninstall lenis`. **Keep the provider component** and its two jobs, using native APIs: (a) on route change, `window.scrollTo({ top: 0 })`; (b) on hash links, `el.scrollIntoView({ behavior: 'smooth', block: 'start' })`. This is a one-off anchor jump, not wheel easing. Add `scroll-margin-top: calc(var(--header-height) + 16px)` on `[id]` sections. Remove any `ScrollTrigger.scrollerProxy` / `lenis.on('scroll', ScrollTrigger.update)` wiring, because ScrollTrigger works natively with window scroll. After removal, call `ScrollTrigger.refresh()` once after fonts and images load if any pinned section measures wrong. |

Do **not** add any replacement smoothing (no `scroll-behavior: smooth` on wheel, no other smooth-scroll library, no CSS scroll-snap).

### 5.2 KEEP: every other effect, exactly as in v2

After Lenis is gone, each of these must look and time the same as on the v2 live site. Only the scroll feel underneath changes.

| What | Where |
|---|---|
| **Hero sticky "curtain" backdrop** (`h-[200%]` wrapper + `sticky top-0`) | `XweatherHero.tsx`. Keep it as is, along with its GSAP load entrance. |
| Per-card reel switching, `.reel-scroll-up/down` blur transitions | `ClinicalImpactSection.tsx` plus its CSS. **Change only:** the video plays inline in the right pane (no modal). The "Read brief" button keeps the modal. |
| Horizontal stage-card track (sticky horizontal scroll through cards) | `SolutionsPipelineSection.tsx`. Extend it for 5 slides. Recalculate the section height (`~310svh` now → around `100svh + (cards-1) × 70svh`, tuned so every card fully settles). |
| All ScrollTrigger scrubs, pins and parallax that exist in v2 | Everywhere. Do not remove or retune them. If one feels jumpy without Lenis, fix it by adding `scrub: 0.5`–`1` smoothing on **that tween only** (GSAP-side), and log it. |
| Tab blur transitions | `WorkspaceSection.tsx`, `LiquidTabGroup.tsx` |
| Progress spine | `HowItWorksSection.tsx` |
| GSAP entrances (fade or translate on enter, run once) | Hero, Insights, `ServiceDetailPageTemplate`, `PatientDiscoveryMap` |
| Counters | `AnimatedCounter.tsx` |
| Navbar theme switching on scroll | `XweatherNavbar.tsx` |
| Hover micro-interactions | All cards and buttons (`TactileButton`) |

### 5.3 Reduced motion (mandatory)

Wrap every kept animation:
- GSAP: use `gsap.matchMedia()` with `(prefers-reduced-motion: reduce)` → `gsap.set(final)`.
- CSS: use `@media (prefers-reduced-motion: reduce) { animation: none; transition: none; }`.
- Reel and stage tracks: with reduced motion, render cards as a normal vertical stack with no pinning.
- Counters show their final value.

## 6. Video player spec (R5)

- `<video muted playsInline loop preload="none" poster="…">` with `<source type="video/mp4">`. Autoplay **only** the reel card in view (IntersectionObserver), and pause it when it leaves.
- Controls: a custom play/pause and mute toggle that is keyboard reachable (`aria-label`). Sound is off by default.
- Aspect ratio: client reels are 9:16. Frame them in a 9:16 rounded container (`rounded-3xl overflow-hidden`), never letterboxed on black. The letterbox, if any, is `teal-950`.
- Posters: a JPG/WebP frame at ~0.5s, ≤ 80 KB.
- With reduced motion: no autoplay. Show the poster and a play button.

## 7. Don'ts (taste guardrails)

- No black, pure-grey slabs or neon.
- No purple or blue-violet AI gradients. Teal, mint and sky only.
- No new icon set. Keep lucide-react.
- No emoji in UI.
- No stock "AI dashboard" mockups. Use real work only.
- No glass on white, glass in glass, or blur stacks that tank FPS.
- Cards in one row must have equal heights (`h-full` plus flex column, CTA pinned to the bottom).
