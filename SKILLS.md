# SKILLS.md — skills to use on this project

All of these skills are already installed for Claude Code and Antigravity. **Load them by name. Do not reinstall.**

### Where each skill lives (names differ per tool)

| Skill | Antigravity / Gemini name (global `~/.agents/skills/` or workspace `.agent/skills/`) | Claude Code name |
|---|---|---|
| caveman | `caveman` (global and workspace) | `caveman:caveman` |
| using-superpowers | `using-superpowers` | `superpowers:using-superpowers` |
| writing-plans | `writing-plans` | `superpowers:writing-plans` |
| executing-plans | `executing-plans` | `superpowers:executing-plans` |
| systematic-debugging | `systematic-debugging` | `superpowers:systematic-debugging` |
| verification-before-completion | `verification-before-completion` (+ workspace `verify-and-stop`) | `superpowers:verification-before-completion` |
| requesting-code-review | `requesting-code-review` | `superpowers:requesting-code-review` |
| ui-ux-pro-max | `ui-ux-pro-max` | `ui-ux-pro-max:ui-ux-pro-max` |
| taste skill | `design-taste-frontend` | `taste-skill:design-taste-frontend` |
| impeccable | workspace `.agent/skills/impeccable` (arrives with the Phase 0 copy) | `impeccable:impeccable` |

Below, skills are called by their short name. If a name does not resolve, open its `SKILL.md` from the folder above and follow it directly.
The global folder also has `antislop-*` skills. They are **not** part of this job. Do not use them to rewrite copy.

## Precedence (read this first)

```
User revision list (R1–R5)  >  CLAUDE.md  >  docs/revamp-2027/*  >  any skill default
```

Skills are tools for **execution quality**, not for direction. Each skill below can only nudge the work in a narrow way, set out under its "can only" line.

---

## 1. `caveman` (chat voice)

- **Use:** every reply in chat, all session.
- **Scope:** **chat only**. Site copy, docs, code comments and commit messages are written in normal prose. Site copy comes verbatim from `docs/revamp-2027/copy/`.
- Off switch: "stop caveman" / "normal mode".

## 2. `superpowers:*` (process discipline)

| Skill | When |
|-------|------|
| `superpowers:using-superpowers` | Session start. |
| `superpowers:writing-plans` | Once at the start. Turn `00-MASTER-PROMPT.md` phases into a checklist plan in `docs/revamp-2027/PROGRESS.md`. |
| `superpowers:executing-plans` | Work through that plan phase by phase, with a checkpoint per phase. |
| `superpowers:systematic-debugging` | Any build error, hydration error or broken animation. Find the root cause first. No guess-patching. |
| `superpowers:verification-before-completion` | Before saying any phase is done. Run the phase's checks and paste the real output. |
| `superpowers:requesting-code-review` | After Phase 7, before the final report. |

**Skip** `superpowers:brainstorming`. The direction is already decided. Do not re-open it.

## 3. `ui-ux-pro-max` (implementation quality)

- **Use:** when applying the colour tokens, the glass utilities, contrast checks, focus states and responsive checks.
- **Can only:** improve accessibility (WCAG AA contrast, focus-visible, tap targets ≥ 44px), spacing consistency and responsive behaviour **inside the existing layout**.
- **Must not:** suggest a new style, palette, font or section layout. Its style and palette search is off for this project, because the palette is fixed in `04-DESIGN-SYSTEM.md`.

## 4. `design-taste-frontend` (taste skill, anti-slop)

- **Use:** as a final pass on each changed page (Phase 7), as a reviewer and checker.
- **Can only:** catch AI-slop *details*, for example:
  - a generic gradient blob without purpose;
  - glass on a flat white background, where it is invisible;
  - uneven card heights;
  - orphan words in headings;
  - fake-looking stat tiles;
  - placeholder imagery;
  - inconsistent radii.
- **Must not:** rewrite copy (copy is locked), change the section order or layout, or add shader or 3D scenes. This is a healthcare agency site, not a tech or gaming site.

## 5. `impeccable` (already wired into this repo through hooks)

- v2 has an impeccable hook in `.agents/hooks.json` and `.gemini/settings.json`. It is allowed to run.
- `.impeccable/config.json` already ignores the `overused-font: inter` rule. The client kept Inter deliberately. **Do not change the font.**
- If impeccable's detector flags something that conflicts with the locked copy or layout, the brief wins. Note it in `08-OPEN-QUESTIONS.md` and move on.

---

## Skill-to-phase map

| Phase (see master prompt) | Skills |
|---|---|
| 0 Baseline copy v2 to v3 | superpowers:writing-plans |
| 1 Remove scroll easing (Lenis only) | superpowers:executing-plans, superpowers:systematic-debugging |
| 2 Colour tokens and the no-black sweep | ui-ux-pro-max |
| 3 Glass cards | ui-ux-pro-max |
| 4 Copy 1:1 (all routes) | caveman (chat only), superpowers:executing-plans |
| 5 Assets: videos, logos, case studies | superpowers:executing-plans |
| 6 Routes, nav, redirects, SEO meta | superpowers:executing-plans |
| 7 QA and polish | design-taste-frontend, impeccable, superpowers:verification-before-completion, superpowers:requesting-code-review |
