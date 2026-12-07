# 02 — User workflow: visitor journeys and agent workflow

## 1. Visitor journeys (what the site must make easy)

Each journey uses only existing copy and routes. Use them to sanity-check navigation and CTAs after the build.

### J1. Doctor or specialist starting or growing a practice
1. Lands on `/` from search ("doctor marketing singapore") or a referral.
2. Hero → [07] Who We Work With → **Doctors & Specialists** card → `Explore Doctor Marketing ↗` → `/clinics/doctors-specialists`.
3. Looks for proof → `/portfolio/social-media-marketing` (doctor-branding reels) or `/case-studies` filtered by specialty.
4. Converts: `Let's Strategise Your Growth ↗` → `/contact` form, or `Speak to Our Team` → WhatsApp.

**Must work:** the doctor card CTA, the content-type filter "Doctor Branding", the WhatsApp link, and the contact form submit state.

### J2. Clinic owner or healthcare group (patient acquisition)
1. Lands on `/` or straight on a service page (`/services/google-ads-for-clinics`, `/services/meta-ads-for-clinics`).
2. Reads [02] numbers, then [05] Services → `Explore Patient Acquisition ↗` → `/services#clinic-patient-acquisition`, then one of the channel pages.
3. On a service page: Opportunity → Strategy → Services → Performance (verified numbers plus disclaimer) → case-study link → FAQ.
4. Converts: `Request … Strategy Session` → `/contact`.

**Must work:** the anchor offset under the navbar, the case-study links from each service page, and the disclaimers visible next to the numbers.

### J3. Healthcare or pharmaceutical brand team (B2B + B2C)
1. Lands on `/services` → Tab 02 "For Healthcare & Pharmaceutical Brands" → `/services/healthcare-pharmaceutical-brand-marketing`.
2. Proof: Crystal Tomato®, Linerase and VisioPro® case studies, plus brand videos in the portfolio.
3. Converts via `/contact`.

**Must work:** the services-overview tabs (`LiquidTabGroup`) and the brand case studies showing their own media.

### J4. Returning visitor or researcher
- `/resources` shows 3 insights, links to `/case-studies` and the footer. Nothing dead-ends: every page ends with the closing CTA band and the full footer.

## 2. Agent workflow (how Antigravity works through the job)

```
Phase 0  Baseline      copy v2 → v3, branch, install, build green, screenshot "before"
Phase 1  R2 scroll     remove Lenis easing only; every other effect unchanged
Phase 2  R3 colour     tokens + hex sweep + canvas colours; no-black grep clean
Phase 3  R4 glass      utilities + apply to card families
Phase 4  R1 copy       homepage → services → industry/about → resources → contact/footer/nav
Phase 5  R5 assets     fetch → process → wire videos, logos, map, case studies, portfolio
Phase 6  IA & SEO      new routes, nav/mega-menu, redirects, metadata, JSON-LD, sitemap
Phase 7  QA & polish   09 checklist, taste/impeccable pass, final report
```

The full step lists and acceptance checks are in `00-MASTER-PROMPT.md`.

**Loop per phase:**
1. Read the docs listed for the phase.
2. Update `PROGRESS.md`, setting the phase to `IN PROGRESS` with a short plan.
3. Implement in small commits.
4. Run the phase checks from `09`. Paste the **real output** into `PROGRESS.md`.
5. When the checks are green, `git commit` and set the phase to `DONE`.
6. Log any judgement call in `08-OPEN-QUESTIONS.md`.
7. Go straight to the next phase. **Do not pause for confirmation.**

**When blocked:**
- Missing asset, or ambiguous copy placement: apply the most literal default, log it, and continue.
- Build or runtime error: use `superpowers:systematic-debugging`, find the root cause, and fix it. Do not disable features or delete sections to get green.
- A Drive download failed: re-run the script once. If it is still missing, hide that slot and log it.

## 3. `PROGRESS.md` template

Create it at `docs/revamp-2027/PROGRESS.md` in Phase 0:

~~~markdown
# PROGRESS — Fiture Health revamp 2027 (v3)

| Phase | Status | Commit | Notes |
|---|---|---|---|
| 0 Baseline | TODO | | |
| 1 Remove scroll effect (R2) | TODO | | |
| 2 Colour (R3) | TODO | | |
| 3 Glass (R4) | TODO | | |
| 4 Copy 1:1 (R1) | TODO | | |
| 5 Assets & case studies (R5) | TODO | | |
| 6 IA, nav, redirects, SEO | TODO | | |
| 7 QA & polish | TODO | | |

## Phase N — <name>
**Plan**
- [ ] …

**Checks (pasted output)**
```text
<real command output>
```

**Decisions / deviations**
- …
~~~
