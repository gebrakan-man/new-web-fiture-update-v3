# 09 — QA checklist (run, paste output into `PROGRESS.md`)

Run every command from the v3 root. A phase is not done until its checks are pasted with real output.

## 1. Banned strings (source): expect **no output**

```bash
grep -rnE "PHMC|65\+|Est\. ?2018|64%|\+38%|Avg\. Watch|Novo Nordisk|Neauvia|Cheryl Tay|\bAudy\b|Tan Rui Qi|Bahasa|450\+|50\+ |8[–-]12 (films|videos)|Clinic Growth Blueprint|Three core pillars|Human in the loop|lenis|Lenis" src/ \
  | grep -v "^src/.*\.test\." 
```

Next, claims. This is a **manual review list, not a zero-hit gate.** Verbatim client copy contains these words in negations and questions (`03` §2 item 1). For each hit, confirm it is verbatim in `copy/*.md`. If it isn't (for example it is in alt text, an aria-label, a caption or meta you wrote), remove it.

```bash
grep -rnE "#1\b|\b[Gg]uarantee|\b[Bb]est\b|\btop\b|(^|[^-])\b[Ll]eading\b([^-]|$)|number one|No\. ?1" src/ --include=*.ts --include=*.tsx \
  | grep -v "className" | grep -v "top-\|top:\|\.top\|scrollTop\|offsetTop"
```

Then confirm that no asset-slot or confirm markers leaked into the source:

```bash
grep -rnE "\[\[(CTA|SEO|DESIGNER|ASSET)|TO CONFIRM|ASSET SLOT|DESIGNER NOTE|SEO/INTERNAL|Original Client Reel" src/
```

## 2. No black: expect **no output**

```bash
grep -rniE "#000\b|#000000|#0B252E|#07191F|#062830|#0B222A|#0F2F39|#064E59|#3F3F3F|\bblack\b|rgba?\(\s*0\s*,\s*0\s*,\s*0" src/ \
  | grep -vi "blackhead"
```

Then a luminance sweep. It flags any hex darker than `#053A42`, except the text ink `#1D323A`:

```bash
node -e '
const fs=require("fs"),p=require("path");
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(p.join(d,e.name)):[p.join(d,e.name)]);
const lin=c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4};
const L=h=>{if(h.length===3)h=[...h].map(x=>x+x).join("");const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));return .2126*lin(r)+.7152*lin(g)+.0722*lin(b)};
const allow=new Set(["1d323a"]);let bad=0;
for(const f of walk("src").filter(f=>/\.(tsx?|css)$/.test(f))){
  fs.readFileSync(f,"utf8").split("\n").forEach((line,i)=>{for(const m of line.matchAll(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)){const h=m[1].toLowerCase();if(!allow.has(h)&&L(h)<0.034){bad++;console.log(`${f}:${i+1}  #${h}  L=${L(h).toFixed(4)}`)}}})}
console.log(bad?`FAIL ${bad} too-dark colours`:"OK no near-black colours");'
```

Finally, check the canvas and WebGL colour constants (`StarfieldAtmosphereCanvas.tsx`, `LiveGradientCanvas.tsx`) by eye. They may use number arrays (`[0.02,0.1,0.12]`) that the grep above can't see.

## 3. Copy audit (R1)

Create `scripts/copy-audit.mjs` (below). Then run `npm run build && npm run start` (port 3055) in one terminal, and in another:

```bash
node scripts/copy-audit.mjs
```

```js
// scripts/copy-audit.mjs — reports copy lines missing from each rendered route.
// Usage: node scripts/copy-audit.mjs [baseUrl]   (default http://localhost:3055)
import fs from "node:fs";
const BASE = process.argv[2] || "http://localhost:3055";
const MAP = {
  "/": "10-homepage.md",
  "/services": "22-services-overview-medical-marketing-services.md",
  "/services/clinic-social-media-marketing": "20-service-clinic-social-media-marketing.md",
  "/services/instagram-facebook-marketing-for-clinics": "21-service-instagram-facebook.md",
  "/services/google-ads-for-clinics": "23-service-google-ads-for-clinics.md",
  "/services/meta-ads-for-clinics": "24-service-meta-ads-for-clinics.md",
  "/services/chatgpt-ai-advertising-for-clinics": "25-service-chatgpt-ai-advertising-for-clinics.md",
  "/services/medical-seo-geo-aeo": "26-service-medical-seo-geo-aeo.md",
  "/services/google-business-profile-for-clinics": "27-service-google-business-profile-for-clinics.md",
  "/services/healthcare-pharmaceutical-brand-marketing": "28-service-healthcare-pharmaceutical-brand-marketing.md",
  "/services/medical-clinic-healthcare-website-design": "29-service-medical-clinic-healthcare-website-design.md",
};
const SKIP = /^(\[\[|>|#|<!--|---|_{5,}|\* *$|Section\b|SECTION\b|SLIDER\b|TAB \d|\d\d \/|Brand headline:|Supporting visual|Original Client Reel)/;
// Skip the SEO preamble: start after the first section marker, or after the first divider if the tab has no markers (03 §1).
const body = (txt) => {
  const lines = txt.split("\n");
  let i = lines.findIndex((l) => /^(01 \/|Section 01|SECTION 01)/i.test(l.trim()));
  if (i < 0) i = lines.findIndex((l, k) => k > 15 && /^_{5,}/.test(l.trim()));
  return lines.slice(Math.max(i, 0));
};
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;|&rsquo;|’/g, "'")
  .replace(/&quot;|&ldquo;|&rdquo;|[“”]/g, '"').replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
let totalMissing = 0;
for (const [route, file] of Object.entries(MAP)) {
  const src = body(fs.readFileSync(`docs/revamp-2027/copy/${file}`, "utf8"))
    .map((l) => l.trim()).filter((l) => l && !SKIP.test(l))
    .map((l) => l.replace(/^\* /, ""));
  const html = norm(await (await fetch(BASE + route)).text());
  const missing = src.filter((l) => l.length > 3 && !html.includes(norm(l)));
  totalMissing += missing.length;
  console.log(`\n${route}  (${src.length - missing.length}/${src.length} lines present)`);
  missing.forEach((l) => console.log("  MISSING: " + l.slice(0, 140)));
}
console.log(`\nTotal missing lines: ${totalMissing}`);
```

How to read the output:
- Every `MISSING` line is either (a) a bug, so fix the data, or (b) a legitimately non-rendered line. Category (b) covers the SEO title (in `<title>`, which is fine), a CTA label whose bracket form differs, the old-name designer content, or the line "Fit for the Future of Healthcare Marketing." appearing once only. List each (b) line in `PROGRESS.md` with a reason.
- For case studies, extend `MAP` by slicing `40-case-studies.md` by the line ranges in `03` §6.1. Alternatively, spot-check 10 lines per case by hand.
- Pages without copy tabs (industry, about remainder, privacy): manual spot-check against the purge list.

## 4. Build, routes, redirects, links

```bash
npm run build 2>&1 | tail -40          # must end without errors; paste the route table
```

```bash
# with `npm run start` running:
for r in / /about /services /services/clinic-social-media-marketing /services/instagram-facebook-marketing-for-clinics \
  /services/meta-ads-for-clinics /services/google-ads-for-clinics /services/medical-seo-geo-aeo \
  /services/chatgpt-ai-advertising-for-clinics /services/google-business-profile-for-clinics \
  /services/healthcare-pharmaceutical-brand-marketing /services/medical-clinic-healthcare-website-design \
  /clinics /clinics/aesthetic-clinic /clinics/orthopedic-clinic /clinics/dental-clinic /clinics/eye-clinic \
  /clinics/paediatric-clinic /clinics/doctors-specialists /clinics/medical-groups /clinics/new-clinics \
  /portfolio /portfolio/web-design-development /portfolio/social-media-marketing \
  /resources /case-studies /contact /privacy; do
  printf "%s %s\n" "$(curl -s -o /dev/null -w '%{http_code}' http://localhost:3055$r)" "$r"; done
```

```bash
# redirects → expect 308 + Location
for s in ezra-clinic illumia-medical dermally papilla redefine-perfection the-skincare-clinic betterlife-clinic stem-cell-first msdermatology; do
  curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" http://localhost:3055/case-studies/$s; done
```

```bash
# every internal href on every page resolves (crawl from /)
node -e '
const B="http://localhost:3055",seen=new Set(),q=["/"],bad=[];
(async()=>{while(q.length){const u=q.shift();if(seen.has(u))continue;seen.add(u);
const r=await fetch(B+u,{redirect:"manual"});if(r.status>=400){bad.push(r.status+" "+u);continue}
if(r.status>=300)continue;const h=await r.text();
for(const m of h.matchAll(/href="(\/[^"#?]*)/g)){const p=m[1];if(!p.startsWith("/_next")&&!/\.(png|jpe?g|webp|mp4|svg|ico|pdf|xml|txt)$/.test(p)&&!seen.has(p))q.push(p)}}
console.log("crawled",seen.size,"pages");console.log(bad.length?"BROKEN:\n"+bad.join("\n"):"OK no broken internal links")})()'
```

```bash
# exactly one <h1> per page (reuse the route list above)
for r in / /about /services /portfolio /case-studies /contact; do
  printf "%s h1=%s\n" "$r" "$(curl -s http://localhost:3055$r | grep -o '<h1' | wc -l | tr -d ' ')"; done
```

Also run the h1 check on 3 service pages, 2 clinic pages and 3 case-study slugs.

```bash
# built HTML must not leak markers
grep -rlE --include=*.html "\[\[(CTA|SEO|DESIGNER|ASSET)|TO CONFIRM|ASSET SLOT|Original Client Reel" .next/server/app 2>/dev/null || echo "OK no markers in build"
```

## 5. Motion (R2)

- [ ] `grep -rn "lenis" src package.json` → no output. `npm ls lenis` shows it is not installed.
- [ ] Scrolling feels native. Nothing glides on after the wheel or trackpad stops, and no smooth-scroll script or CSS is present.
- [ ] Side by side with the v2 live site, the hero sticky curtain and every scroll-triggered effect look and time the same.
- [ ] The reel switches card-by-card, and the video plays **inline** on the right. "Read brief" opens the modal.
- [ ] The Difference track shows all **5** cards, and each one settles fully before the section releases.
- [ ] Workspace tabs, the HowItWorks spine, counters and entrances still animate.
- [ ] Anchor links (`/services#clinic-patient-acquisition`, footer anchors) land below the fixed navbar.
- [ ] With DevTools → Rendering → `prefers-reduced-motion: reduce`, nothing moves, every section is fully readable, and videos don't autoplay.
- [ ] No console errors on any route (check DevTools for errors, hydration warnings and 404s).

## 6. Colour and glass (R3, R4)

- [ ] The §2 greps are clean.
- [ ] Screenshots at 1440 and 390 of `/`, `/services/meta-ads-for-clinics`, `/portfolio/social-media-marketing` and `/case-studies/kj-therapy-robotic-rehabilitation`, saved to `docs/revamp-2027/screens/`.
- [ ] Glass appears only over tint, gradient or media, never on plain white. Glass is never nested.
- [ ] Text contrast is AA. Run Lighthouse a11y, or axe DevTools on the same 4 pages, and paste the score.
- [ ] Card rows have equal heights, and radii are consistent (16/24).
- [ ] The footer is teal, not black.

## 7. Content (R5)

- [ ] 16 case-study pages render. In cases 1, 2, 3, 4, 6, 7, 9, 11 and 13 the source disclaimer sits directly under the numbers. Cases 5 and 10 show their numbers as plain text with no tiles and no invented disclaimer. Cases 8, 12, 14, 15 and 16 have no results block.
- [ ] Anonymous cases 1–11 have no brand logo, video or name anywhere (including alt text and meta).
- [ ] Videos have posters and `preload="none"` (except at most one per page), and all are ≤ ~4 MB. Get the sizes with `du -sh public/videos/work/* | sort -h | tail`.
- [ ] The client marquee shows only Drive-supplied logos.
- [ ] The discovery map appears wide on `/` and square on `/services/medical-seo-geo-aeo`, with all 14 platforms.
- [ ] The address `62 Ubi Rd 1, #02-01 Oxley Bizhub 2, Singapore 408734` appears in the footer, on the contact page and in JSON-LD. There is no other address anywhere (`grep -rn "Burn Road\|Trivex" src` → no output).

## 8. Taste pass (Phase 7)

Run `design-taste-frontend` as a reviewer and `impeccable` (`/impeccable audit`, `/impeccable polish`) on the changed pages. **Copy and layout are locked.** Fix only details: spacing, alignment, orphans, radii, glass legibility and image crops. Record each fix in `PROGRESS.md`.

## 9. Final report (end of Phase 7)

Paste into `PROGRESS.md` and the final chat message:
1. The phase checklist with ✔ or ✘.
2. The last output of §1, §2, §3 (totals), §4 (build tail, status table, crawl result) and §7 sizes.
3. New entries added to `08-OPEN-QUESTIONS.md`.
4. Anything not done, and why.
