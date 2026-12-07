# 00 — MASTER PROMPT (copy everything between the two lines into Antigravity)

> Model: Gemini (Antigravity), "Medium-High" reasoning. Workspace: `/Users/callmeeyoungg/claude-code/Fiture-Healh-Project/new-web-fiture-update-v3`.
> Paste the whole block below as the first message. You can re-paste it unchanged after a context reset; it tells the agent to resume from `PROGRESS.md`.

---

```text
ROLE
You are the senior front-end engineer finishing the Fiture Health website (Singapore healthcare-only marketing agency). This is a REVISION PASS on a finished, approved Next.js site — not a redesign. The layout, components and motion language of v2 are approved and LOCKED. Your job is five revisions (R1–R5) executed with mechanical precision, then proven with real command output.

WORKSPACE
- Work ONLY in: /Users/callmeeyoungg/claude-code/Fiture-Healh-Project/new-web-fiture-update-v3   (call it v3)
- Baseline (READ-ONLY, never edit): /Users/callmeeyoungg/claude-code/Fiture-Healh-Project/new-web-fiture-update-v2   (call it v2; live at https://new-web-fiture-update-v2.vercel.app/)
- v3 already contains the brief: CLAUDE.md, SKILLS.md, AGENTS.md, GEMINI.md, .agent/rules/fiture-revamp.md, docs/revamp-2027/** (copy exports, references, manifest) and scripts/fetch-drive-assets.sh. Do not overwrite these.

READ FIRST (in this order, fully, before any code)
1. CLAUDE.md                                  – standing rules + non-negotiables (wins any conflict)
2. SKILLS.md                                  – which skills to load and their limits
3. docs/revamp-2027/00-MASTER-PROMPT.md       – this plan (phases + acceptance checks, detailed)
4. docs/revamp-2027/01-PRD.md                 – scope, non-goals, definition of done
5. docs/revamp-2027/06-ROUTE-MAP.md           – taxonomy → copy tab → route → component; nav; redirects; CTA targets
6. docs/revamp-2027/03-COPYWRITING-DIRECTION.md – how to read copy files; homepage section→component map; service field map; case studies
7. docs/revamp-2027/04-DESIGN-SYSTEM.md       – palette + hex map (R3), glass utilities (R4), motion REMOVE/KEEP (R2), video spec
8. docs/revamp-2027/05-TECH-STACK.md          – stack, folders, data shapes, ffmpeg, redirects, git
9. docs/revamp-2027/07-ASSETS-MANIFEST.md     – Drive assets, processing, placement, anonymity rules
10. docs/revamp-2027/02-USER-WORKFLOW.md      – visitor journeys + phase loop + PROGRESS.md template
11. docs/revamp-2027/09-QA-CHECKLIST.md       – the exact commands that prove each phase
12. docs/revamp-2027/08-OPEN-QUESTIONS.md     – defaults already decided; append new ones, never block on them
Then open the copy file for whatever route you are touching: docs/revamp-2027/copy/*.md

SKILLS (already installed — load by name, do not install; Antigravity names live in ~/.agents/skills/ and the workspace .agent/skills/ — see the table at the top of SKILLS.md)
- caveman: chat replies only (terse). NEVER in site copy, docs, comments or commits.
- superpowers: using-superpowers (start), writing-plans (create docs/revamp-2027/PROGRESS.md from the phases below), executing-plans (phase by phase), systematic-debugging (any error), verification-before-completion (before marking any phase DONE), requesting-code-review (after Phase 7). Skip brainstorming — direction is decided.
- ui-ux-pro-max: accessibility/contrast/focus/responsive INSIDE the existing layout. Its palette/style suggestions are OFF (palette is fixed in 04).
- design-taste-frontend (taste skill): Phase 7 reviewer for AI-slop details only. It may not change copy, section order, layout, font, or add shaders/3D.
- impeccable: hooks already in the repo; allowed. Inter font is intentional (rule suppressed). Brief beats detector.

THE FIVE REVISIONS (the entire scope)
R1 Copy 1:1 — every visible word comes verbatim from docs/revamp-2027/copy/*.md (British English, punctuation, ↗). Copy only: layout stays. New material goes into existing v2 component patterns. Ignore every layout recommendation inside the copy docs.
R2 Remove ONLY the scroll easing — delete the Lenis smooth-scroll so wheel/trackpad scrolling feels like a normal native page. EVERY other effect stays exactly as in v2: hero sticky curtain, per-card switching (reel cards, horizontal stage cards, tab blur, progress spine), all ScrollTrigger scrubs/pins, GSAP entrances, counters, hovers, navbar theme switch.
R3 Brand colours from the client's reference images 1–3 — deep teal / mint / sky / ice. NO black or near-black anywhere (darkest allowed #053A42; body text ink #1D323A).
R4 Glassmorphism on cards (refs 3–4) via shared .glass-* utilities, only over tinted/gradient/photo/video surfaces.
R5 Make the site look finished with REAL content — client videos (Drive), 16 case studies, portfolio pages, real client logos, discovery map.

NON-NEGOTIABLES (failing any = task failed)
1. Never invent: numbers, names, logos, testimonials, partners, years, prices, guarantees, captions. If the copy files don't have it, it doesn't ship.
2. Guardrails (HCSA): no "#1"/"leading"/"best"/"top"/"guaranteed" in text YOU write (alt, meta, labels, captions) — verbatim client copy that uses these words in negations/questions stays as is; no outcome promises; no patient testimonials; no before/after imagery; no "PHMC" anywhere.
3. Testimonials: only Dr Jowell Cheng (J Medical), Dr Michelle Chia (EZRA Clinic), Dr Lynette Lee (The Skincare Clinic) — verbatim from copy/02 lines 264–270.
4. Case-study disclaimers: where the source has one, it sits italic directly under its numbers. Never write a disclaimer yourself. Cases 5 and 10 have numbers but no disclaimer → render those numbers as plain sourced text, no stat tiles (03 §6.2).
5. Anonymised case studies (1–11) get NO brand name/logo/video/alt text. Only KJ Therapy, Ikare, Crystal Tomato®, Linerase, VisioPro® get their own media.
6. Never render [[…]] tags, [TO CONFIRM …], "ASSET SLOT", "Original Client Reel N", section labels like "SECTION 03 —". Fill slots with real assets or hide them.
7. Exactly one <h1> per page.
8. No black: the greps in 09 §2 must print nothing.
9. npm run build passes; no console errors; all internal links resolve; old /case-studies/<brand> URLs 308-redirect.
10. prefers-reduced-motion respected for every kept animation.
11. Do not push, do not deploy, do not touch v2. Do not delete v2 components — edit them in place.

WORKING STYLE
- Do NOT stop to ask for confirmation between phases. Run all phases to completion.
- Ambiguity → choose the most literal reading of the brief, implement, log it in 08-OPEN-QUESTIONS.md ("Decisions added by the agent"), continue.
- After each phase: run that phase's checks, paste REAL output into PROGRESS.md, commit (conventional message, e.g. "feat(copy): homepage 1:1 from master doc"), mark DONE, continue.
- Never claim a check passed without running it. If a check fails, fix the root cause (systematic-debugging), re-run, paste again.
- Move hard-coded strings you touch into src/data/* so copy is greppable.
- If context resets: read CLAUDE.md, then docs/revamp-2027/PROGRESS.md, and resume at the first phase not DONE.

══════════════════════════════════════════════════════════════════
PHASE 0 — BASELINE
══════════════════════════════════════════════════════════════════
Goal: v3 = exact copy of v2 + the brief docs, building green.
0.1 From the v3 root run (copies v2 in, never overwriting the brief files already in v3):
    rsync -a --ignore-existing --exclude node_modules --exclude .next --exclude .vercel --exclude tsconfig.tsbuildinfo ../new-web-fiture-update-v2/ ./
0.2 git: the copy brought v2's .git. Run:
    git checkout -b revamp-2027
    git remote rename origin v2-origin      # never push
    echo "_incoming/" >> .gitignore  (only if not present)
    git add -A && git commit -m "chore: add 2027 revamp brief docs to v3 baseline"
    (CLAUDE.md, AGENTS.md, GEMINI.md, SKILLS.md, docs/, scripts/ get committed; .agent/ stays git-ignored by v2's .gitignore — that's fine.)
0.3 Delete the empty "untitled folder" in v3 root if it is still empty.
0.4 node -v (must be ≥ 22). Add "engines": {"node": ">=22"} to package.json. npm install. npm run build.
0.5 Start dev (npm run dev → :3055). Take "before" screenshots of /, /services/meta-ads-for-clinics, /case-studies at 1440 and 390 → docs/revamp-2027/screens/before-*.png.
0.6 Create docs/revamp-2027/PROGRESS.md from the template in 02 §3 (superpowers:writing-plans), with this phase list.
Accept: build passes; PROGRESS.md exists; screenshots saved; commit done.

══════════════════════════════════════════════════════════════════
PHASE 1 — R2 REMOVE SCROLL EASING (LENIS ONLY)
══════════════════════════════════════════════════════════════════
Read 04 §5.
1.1 src/components/providers/SmoothScrollProvider.tsx: remove Lenis (import, instance, RAF loop, ScrollTrigger proxy/update wiring). KEEP the component and its behaviours using native APIs: scroll to top on route change; smooth hash-link scrolling via element.scrollIntoView({behavior:'smooth', block:'start'}) respecting reduced motion.
1.2 globals.css: delete the Lenis block (html.lenis, .lenis-smooth, etc.). Add:
    [id]{ scroll-margin-top: calc(var(--header-height) + 16px) }
    Do NOT add any replacement smoothing (no global scroll-behavior:smooth, no other smooth-scroll lib, no scroll-snap).
1.3 npm uninstall lenis. Confirm with npm ls lenis.
1.4 Do NOT touch any other motion: the XweatherHero sticky curtain, every ScrollTrigger scrub/pin, reel, stage track, tabs, spine, entrances, counters stay exactly as in v2. If a pinned/scrubbed section measures wrong without Lenis, call ScrollTrigger.refresh() after load; if one feels jumpy, add scrub smoothing on that tween only and log it.
1.5 Side-by-side check against the v2 live site (https://new-web-fiture-update-v2.vercel.app/): scroll feels native (no glide after the wheel stops); hero curtain, reel per-card switch, stage track, tabs, spine, counters, entrances all look and time the same as v2; anchors land below the navbar; reduced-motion = static.
Accept: 09 §1 grep shows no lenis; 09 §5 boxes ticked; build passes. Commit "refactor(motion): remove Lenis scroll easing, keep all effects".

══════════════════════════════════════════════════════════════════
PHASE 2 — R3 BRAND COLOUR, NO BLACK
══════════════════════════════════════════════════════════════════
Read 04 §2. Look at docs/revamp-2027/assets/ref-colour-01-bloomcare.webp, ref-colour-02-mint-room.png, ref-colour-03-vivere-glass.png.
2.1 globals.css @theme inline: add the palette tokens in 04 §2.1 (teal-950 #053A42, teal-900 #074852, teal-800 #08506D, teal-700 #0A7B88, primary #07A3B1, teal-400 #53B1CB, teal-300 #65BCBC, glass-teal #7ECCCB, mint-wall #81B6B0, mint #8FD6C6, mint-cta #9BDFDF, sky #BCE0EE, ice #E5FFFF, ice-50 #F5FFFF, background #F3F8F7, foreground #1D323A, ink-secondary #36545A, muted-foreground #5C7278). Replace obsidian tokens with teal-9xx (keep temporary aliases until the sweep is done, then delete them).
2.2 Sweep hard-coded colours with the mapping table 04 §2.2 (e.g. #062830→teal-900, #07191F/#0B222A→teal-950, #064E59→teal-800, #3F3F3F→#36545A, black/rgba(0,0,0,…) → teal-based rgba(7,72,82,α) for shadows/overlays, text-black → text-foreground). Prefer Tailwind token classes over arbitrary hex.
2.3 Canvas/JS colours: StarfieldAtmosphereCanvas (footer, currently on #07191F) and LiveGradientCanvas — change their colour constants to teal-950→teal-900 base with #9BDFDF/#E5FFFF particles.
2.4 Add the gradients in 04 §2.3 as CSS vars/utilities (--grad-hero, --grad-ice, --grad-mint-sky). No other gradients.
2.5 Fix the button contrast issue (04 §2.4): white text on #07A3B1 fails AA for small text — choose one solution and apply consistently.
Accept: both 09 §2 commands print nothing / "OK no near-black colours"; footer is teal; visual check of 4 pages at 1440/390. Commit "feat(theme): FH brand teal palette, remove all black".

══════════════════════════════════════════════════════════════════
PHASE 3 — R4 GLASSMORPHISM CARDS
══════════════════════════════════════════════════════════════════
Read 04 §3. Look at ref-colour-03-vivere-glass.png and ref-glass-04-moodboard.webp.
3.1 Paste the .glass-card / .glass-card--teal / .glass-chip / .glass-card--interactive utilities + @supports fallback + prefers-reduced-transparency block from 04 §3.1 into globals.css @layer components.
3.2 Apply to the card families in the table 04 §3.4. Where a section's background is plain white, first give it --grad-ice / --grad-mint-sky or 1–2 soft blobs (04 §2.3) — otherwise use the solid card.
3.3 Rules: never glass on flat white; never glass inside glass; ≤ ~12 blurred elements per viewport; mobile blur may drop to 12px; equal-height cards in a row; radii 24 (card) / 16 (inner) / full (chips).
3.4 Portfolio hover cards: overlay #53B1CB @20% on image + text plate #08506D @90–95% (assets/ref-brandguide-casestudy-hover-devnote.png).
Accept: screenshots of /, a service page, /portfolio (after Phase 6) show glass over tint only; text on glass passes AA (Lighthouse/axe); no FPS jank when scrolling the homepage (Performance panel, no long frames > 50ms caused by backdrop-filter). Commit "feat(ui): glassmorphism card system".

══════════════════════════════════════════════════════════════════
PHASE 4 — R1 COPY 1:1
══════════════════════════════════════════════════════════════════
Read 03 fully and 06 §2 + §5. Rules recap: paste verbatim; drop tags/prefixes; never render notes/labels/slots; one H1; testimonials = 3 verified only; contact facts from 03 §7; British spelling.
4.1 HOMEPAGE (/) — the FINAL render order of src/app/page.tsx is fixed in 03 §3 (v2 component order kept + 2 new blocks inserted; do not re-sequence). Follow its table row by row, using copy/10-homepage.md (ignore everything above "01 / HERO BANNER" except for metadata):
     1 XweatherHero ← [01] (H1 "Medical Marketing for Doctors, Clinics & Healthcare Brands." + 3 CTAs).
     2 NEW ImpactNumbersSection ← [02] (10 Years / 100+ / 50,000+ / 90% + paragraph + tagline), reusing the InsightsSection stat pattern + AnimatedCounter.
     3 CustomersMarqueeSection ← [03] heading/body (logos come in Phase 5).
     4 ClinicalImpactSection ← copy/20 §06 heading/paragraph + content-type chips; inline video in the right pane (no popup); popup only for "Read brief"; delete 64% / +38% / Avg. Watch; cards show brand name + one chip only, never a metric.
     5 WorkspaceSection ← [02.01] Launch/Grow/Scale in the existing tab group (delete the invented "Clinic Growth Blueprint" and all its numbers) + [05] 6 service cards + wide PatientDiscoveryMap under the cards.
     6 SolutionsPipelineSection ← [06] heading + 5 slides (eyebrow, headline, every paragraph, supporting stats/steps as tiles/chips; extend the track height for 5 cards) + [07] Who We Work With (3 cards) in its existing "Who we work with" part.
     7 InsightsSection ← 3 verified testimonials + [09] portfolio heading/body/7 category chips + CTA.
     8 HowItWorksSection ← [08] heading, intro, 5 questions, 4 steps on the spine, closing line; DELETE the invented "Human in the loop / Three core pillars" block (and any storyboard/approval simulation).
     9 AboutSection ← [04] (purge PHMC, 65+, Est. 2018, Novo Nordisk, Neauvia, Cheryl Tay, Audy).
    10 NEW InsightsTeaser ← [10] (3 article cards linking to /resources/[slug]), reusing the ResourcesHub card pattern.
    11 FaqSection ← [11] 8 Q&As verbatim (fix v2's last answer) + FAQPage JSON-LD.
    12 GetStartedSection ← [12] (keep the form).
     — GridoraFooter ← [13] (3 columns exactly as listed, socials, Privacy link only — no Terms, address/phone/email from 03 §7, logo as wordmark).
    - metadata: title "Healthcare & Medical Clinic Marketing Agency Singapore | Fiture Health", description per 03 §3.
4.2 SERVICES: /services ← copy/22 (hero + 2 audience tabs via LiquidTabGroup) + the 6 homepage service cards as directory with anchor id="clinic-patient-acquisition". Then for each of the 9 service pages, rewrite its record in src/data/services-detail-data.ts from its tab (copy/20, 21, 23–29) using the role map in 03 §4. Add the new key "instagram-facebook-marketing-for-clinics" (copy/21). If a tab has more content than the template fields, add the optional extraSections field (03 §4) and render it with existing card/step components — never drop copy. Remove all invented showcase captions/metrics; remove "450+"/"50+" in services/page.tsx.
4.3 INDUSTRY (/clinics + 8 slugs), ABOUT, PRIVACY, CONTACT: no copy tabs → keep v2 copy after the purge list (09 §1), prefer verbatim homepage lines where they cover the same idea (03 §5). Doctors & Specialists / Medical Groups / New Clinics heroes use the [07] card copy. Remove "Bahasa Indonesia" and any language list.
4.4 RESOURCES: /resources hero = [10] heading + paragraph; 3 articles: titles + deks verbatim from [10], bodies = v2 bodies purged, draft:true in data (08 Q8).
4.5 NAV labels & groups per 06 §1 + §3 (no "Home" item; CTA "Let's Strategise Your Growth ↗"; WhatsApp icon). Mega-menu descriptions = each target page's hero line, verbatim.
Accept: 09 §1 banned-strings and marker greps print nothing; claims grep reviewed by hand (every hit verbatim in copy files); 09 §3 copy-audit run with every MISSING line either fixed or justified in PROGRESS.md; one H1 per page. Commit per area (homepage / services / rest).

══════════════════════════════════════════════════════════════════
PHASE 5 — R5 ASSETS, VIDEOS, CASE STUDIES
══════════════════════════════════════════════════════════════════
Read 07 fully and 03 §6.
5.1 bash scripts/fetch-drive-assets.sh   → _incoming/ (git-ignored). Verify files are real media: file _incoming/**/*.mp4 | grep -v "ISO Media" should print nothing; re-run for failures (_incoming/_failed.txt).
5.2 Transcode videos with the ffmpeg recipe in 05 §5 → public/videos/work/<brand-slug>/NN.mp4 + NN.jpg poster (≤ ~4 MB each, max 3 per brand, total ≤ ~150 MB). Process images → WebP. Generate src/data/media-manifest.ts from what actually exists on disk.
5.3 Logos: process the 30 Drive client logos → public/images/logos/; replace VERIFIED_CLIENTS; remove parkway/clarion/stemcell/jmedical from the marquee (08 Q6). Brand logo/mark from Drive Logo/ (07 §3).
5.4 Discovery map: keep PatientDiscoveryMap, recolour, ensure all 14 platforms; client PNGs (wide/square) as reduced-motion/no-JS fallback (07 §5). Wide on /, square on /services/medical-seo-geo-aeo.
5.5 Video player per 04 §6 (muted, playsInline, loop, preload="none", poster, IntersectionObserver autoplay only in view, keyboard play/pause/mute, reduced-motion = no autoplay). ClinicalImpactSection plays inline on the right; VideoModalProvider used for "Read brief" and the "Watch Our Showreel" sequence of 4–6 real clips (08 Q12). Replace YouTube embeds where a local file exists; keep a YouTube item only if it is a real client video already in v2 and no local equivalent exists.
5.6 Case studies: create src/data/case-studies-data.ts (shape in 05 §4) with all 16 cases sliced from copy/40-case-studies.md per 03 §6.1 (verify boundaries); render with the existing case-studies/[slug] layout per 03 §6.2; source disclaimers directly under their numbers (cases 1,2,3,4,6,7,9,11,13); cases 5 and 10 numbers as plain text, no tiles, no invented disclaimer; cases 8,12,14,15,16 no results block; named cases 12–16 get their own brand media; anonymous 1–11 get neutral imagery only (03 §6.4). /case-studies listing uses CaseStudiesExplorer with industry filters.
5.7 Brand hover cards: the 9 Drive case-study hover images + hover text verbatim from "00_Case study - Hover Text Info.pdf" (pdftotext) → PORTFOLIO_CASES.
Accept: 09 §7 all ticked; sizes pasted; no 404 media in the network panel; anonymity check (grep each anonymous case slug's page for any of the 21 brand names → none). Commit "feat(content): client videos, logos, 16 case studies".

══════════════════════════════════════════════════════════════════
PHASE 6 — IA, ROUTES, NAV, REDIRECTS, SEO
══════════════════════════════════════════════════════════════════
Read 06 fully and 05 §3, §6.
6.1 New routes: /portfolio (homepage [09] copy + 7 category filters, reuse CaseStudiesExplorer grid), /portfolio/web-design-development (Website tab §06 copy + website screenshots), /portfolio/social-media-marketing (copy/20 §06 copy + content-type/specialty filters + 9 hover cards whose ids are the old v2 slugs + all brand clips grouped with id="work-<brand-slug>" — see 07 §6). /services/instagram-facebook-marketing-for-clinics via the service template.
6.2 Wire every CTA target per 06 §5 and the in-text internal links from each tab's SEO notes (2–3 per page).
6.3 Redirects in next.config.ts (05 §6) for the 9 old /case-studies/<brand> slugs → /portfolio/social-media-marketing#<slug>. Ensure no new case slug collides. Verify with curl -sI that Location keeps the #hash; if not, use ?brand=<slug> + scroll-on-load (06 §4).
6.4 Metadata per page from each tab's SEO notes (title, description, canonical, OG). JSON-LD: Organization/MedicalBusiness (legalName FITURE HEALTH PTE. LTD., address 62 Ubi Rd 1, #02-01 Oxley Bizhub 2, Singapore 408734, phone, email) in layout; FAQPage where FAQs; BreadcrumbList on detail pages; Article on resources; CreativeWork on case studies. app/sitemap.ts + app/robots.ts listing all routes.
6.5 Nav + mega-menu + footer final check against 06 §1, §3 and 03 §3 footer row.
Accept: 09 §4 — build tail, all routes 200, redirects 308 with correct Location, crawl "OK no broken internal links", h1=1 everywhere, no markers in .next. Commit "feat(ia): portfolio, IG/FB page, nav, redirects, SEO".

══════════════════════════════════════════════════════════════════
PHASE 7 — QA & POLISH
══════════════════════════════════════════════════════════════════
7.1 Run ALL of 09 §1–§7 again from scratch; paste outputs.
7.2 Visual pass at 375 / 768 / 1280 / 1536: no horizontal overflow, no overlapping glass, equal card heights, no orphan words in headings (text-balance), consistent radii, image crops sensible. Save "after" screenshots (same pages as Phase 0) to docs/revamp-2027/screens/after-*.png.
7.3 design-taste-frontend review + /impeccable audit and /impeccable polish on changed pages — details only (copy/layout locked). Log each fix.
7.4 Lighthouse desktop on / : Accessibility ≥ 95, Performance ≥ 80 (paste scores). Reduced-motion pass. Console clean on every route.
7.5 superpowers:requesting-code-review on the full diff v2→v3; fix real findings.
7.6 Final report in PROGRESS.md AND as your last chat message (09 §9): phase table with ✔/✘, pasted check outputs (summarised totals), new 08 entries, anything not done + why. Do not push or deploy.

DEFINITION OF DONE = 01-PRD §6 checklist fully ticked with evidence in PROGRESS.md.
Begin now with Phase 0. Do not ask me anything before Phase 7 is complete; log questions in 08 instead.
```

---

## Notes for the human (not part of the prompt)

- **If Antigravity stalls mid-run:** paste `Continue from docs/revamp-2027/PROGRESS.md. Resume at the first phase not marked DONE. Same rules.`
- **If it starts rewriting copy:** paste `Copy is mechanical. Revert any sentence not present verbatim in docs/revamp-2027/copy/*.md. Re-run 09 §3 and paste the output.`
- **If it "redesigns" a section:** paste `Layout is locked to v2. Restore the v2 structure of <component> and only change copy, colour tokens and the .glass-* classes.`
- **Review after the run:** read `08-OPEN-QUESTIONS.md` (Q2, Q4–Q6, Q8–Q12, Q14 and Q18 need client input; Q15 and Q17 are defaults worth a glance) and `PROGRESS.md`. Then compare the before and after screenshots in `docs/revamp-2027/screens/`.
