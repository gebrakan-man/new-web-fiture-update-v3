# CLAUDE.md — Fiture Health Website Revamp 2027 (v3)

This file holds the standing rules for any agent working in this folder: Claude Code, Antigravity (Gemini), Codex or Cursor. `AGENTS.md`, `GEMINI.md` and `.agent/rules/fiture-revamp.md` all point here. If two documents disagree, this file wins, then `docs/revamp-2027/00-MASTER-PROMPT.md`.

---

## 1. What this project is

- **Client:** Fiture Health (FITURE HEALTH PTE. LTD.), a healthcare-only marketing agency in Singapore.
- **Task:** a revision pass on an existing, finished Next.js site. This is **not** a redesign.
- **Baseline:** the v2 build at `/Users/callmeeyoungg/claude-code/Fiture-Healh-Project/new-web-fiture-update-v2`. It is live at https://new-web-fiture-update-v2.vercel.app/ and its last commit is `6d957da`.
- **Working folder:** `/Users/callmeeyoungg/claude-code/Fiture-Healh-Project/new-web-fiture-update-v3` (this folder). Phase 0 of the master prompt copies the v2 baseline in here. **Never edit the v2 folder.**

## 2. The five revisions (the whole scope)

| # | Revision | Short rule |
|---|----------|-----------|
| R1 | **Copy 1:1 from the master doc** | Every word on every route comes from `docs/revamp-2027/copy/*.md`, verbatim. Copy only. **Layout stays.** |
| R2 | **Remove the scroll easing only** | Remove only the Lenis smooth-scroll easing, so scrolling feels like a normal native browser scroll. **Every other effect stays exactly as in v2**: hero sticky curtain, per-card switches, scroll-triggered GSAP (scrubs and pins included), entrances, counters and hovers. See `04-DESIGN-SYSTEM.md` §5. |
| R3 | **Brand colours from reference images 1–3** | Deep teal / mint / sky / ice-white. **No black or near-black surfaces.** See `04-DESIGN-SYSTEM.md` §2. |
| R4 | **Glassmorphism on cards** | Use `.glass-*` utilities, only over tinted, gradient or photo surfaces. See `04-DESIGN-SYSTEM.md` §3. |
| R5 | **Real content so the site looks finished** | Add the client's video files, case studies (16) and master-doc pages. See `07-ASSETS-MANIFEST.md` and `copy/40-case-studies.md`. |

Anything outside R1–R5 is out of scope. If you are tempted to "improve" something else, log it in `08-OPEN-QUESTIONS.md` and move on.

## 3. Source-of-truth hierarchy (highest first)

1. The user's revision list (R1–R5 above).
2. `copy/90-comments-on-demo-3-12-26.md` (binding client feedback).
3. `copy/00-taxonomy-and-urls.md` (sitemap) and `06-ROUTE-MAP.md` (how it maps onto existing routes).
4. The page copy tabs `copy/10-*.md` … `copy/29-*.md` and `copy/40-case-studies.md`.
5. `copy/02-copy-template-GUARDRAILS-ONLY.md`. It supplies **guardrails only** and is **not** homepage copy.
6. The existing v2 code and its current copy. This applies only where the brief is silent, and only after the purge list.
7. Skills' defaults. These are always last.

**Layout recommendations inside the master doc are ignored.** This covers "Recommended design structure", "Website Structure for Designer", "Desktop: 3 × 2 grid", "Autoplay video montage" and anything similar. The v2 layout is locked. When the brief has new material, place it in an existing component pattern from v2. A new section may reuse a v2 pattern, such as the card grid, the tab group, the sticky reel or the accordion. Do not invent a new visual language.

## 4. Non-negotiables (fail the task if broken)

1. **Copy is mechanical, not creative.** Copy-paste from `docs/revamp-2027/copy/`. Do not paraphrase, shorten, merge or "polish". Keep British English: optimise, specialise, organisation, paediatric.
2. **Never invent** numbers, metrics, client names, logos, testimonials, awards, partner names, founding years, team counts, prices or guarantees. Use only figures that appear verbatim in the copy files.
3. **Healthcare-advertising guardrails** apply to all text, including alt text and meta:
   - no "#1", "leading", "best", "top" or "guaranteed" claims in text you write (verbatim client copy that uses these words in a negation or question stays as it is);
   - no promises of patient outcomes;
   - no patient testimonials;
   - no before/after patient images;
   - **no "PHMC"**, because PHMC was replaced by the HCSA.
4. **Testimonials:** use only the three in the Copy Template, verbatim: Dr Jowell Cheng, Dr Michelle Chia and Dr Lynette Lee. Nothing else.
5. **Case-study disclaimers are mandatory wherever the source has one.** The italic disclaimer sits directly under its numbers. Never write a disclaimer yourself. Cases whose source has numbers but no disclaimer render those numbers as plain text, with no stat tiles (`03-COPYWRITING-DIRECTION.md` §6.2).
6. **Anonymised case studies stay anonymised.** Never attach a client name, logo or video to a case study unless the case-study doc itself names that client (KJ Therapy, Ikare, Crystal Tomato®, Linerase, VisioPro®). See `03-COPYWRITING-DIRECTION.md` §6.
7. **`[[ASSET SLOT]]` and `[TO CONFIRM]` are never rendered.** Fill an asset slot with a real asset, or hide it.
8. **Exactly one `<h1>` per page.** Section titles are `<h2>`, in order.
9. **No black.** `#000`, `#000000`, `black`, `#0B252E`, `#07191F`, `#062830`, `#0B222A` and every other near-black surface must be gone from `src/`. Text ink stays slate-teal `#1D323A`.
10. **Nothing breaks.** `npm run build` passes, there are no console errors, every internal link resolves, and old URLs redirect (see `06-ROUTE-MAP.md` §4).
11. **Respect `prefers-reduced-motion`.** Every kept animation has a reduced-motion branch.

## 5. Read order (do this before touching code)

1. `CLAUDE.md` (this file)
2. `SKILLS.md`
3. `docs/revamp-2027/00-MASTER-PROMPT.md`: the phases and acceptance checks
4. `docs/revamp-2027/01-PRD.md`
5. `docs/revamp-2027/06-ROUTE-MAP.md`
6. `docs/revamp-2027/03-COPYWRITING-DIRECTION.md`, then each `copy/*.md` when you work on that route
7. `docs/revamp-2027/04-DESIGN-SYSTEM.md`
8. `docs/revamp-2027/05-TECH-STACK.md`
9. `docs/revamp-2027/07-ASSETS-MANIFEST.md`
10. `docs/revamp-2027/02-USER-WORKFLOW.md`
11. `docs/revamp-2027/09-QA-CHECKLIST.md`
12. `docs/revamp-2027/08-OPEN-QUESTIONS.md`: append to it and never block on it

## 6. Commands

```bash
npm install
npm run dev        # http://localhost:3055
npm run build      # must pass before every commit
bash scripts/fetch-drive-assets.sh   # raw client media -> _incoming/ (git-ignored)
```

## 7. Working style

- **Chat voice:** caveman mode (terse) applies to chat only. **Never** write caveman into site copy, docs, commit messages or code comments.
- Work phase by phase. Commit at the end of each phase with a conventional message, for example `feat(copy): homepage 1:1 from master doc`.
- After each phase, run the phase's acceptance checks from the master prompt and paste the real output. Do not claim a check passed without running it.
- Unsure? Pick the most literal reading of the brief, do it, and log the decision in `08-OPEN-QUESTIONS.md`. Do not stop and wait.
- Do not delete v2 components. Edit them in place. Rename internal component names (such as `XweatherHero` or `GridoraFooter`) only if it is free, and never mid-phase.
