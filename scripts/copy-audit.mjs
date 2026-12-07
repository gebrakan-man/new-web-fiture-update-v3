// scripts/copy-audit.mjs — reports copy lines missing from each rendered route.
// Usage: node scripts/copy-audit.mjs [baseUrl]   (default http://localhost:3055)
import fs from "node:fs";
const BASE = process.argv[2] || "http://localhost:3055";
const MAP = {
  "/": "10-homepage.md",
  "/services": "22-services-overview-medical-marketing-services.md",
  "/services/clinic-social-media-marketing":
    "20-service-clinic-social-media-marketing.md",
  "/services/instagram-facebook-marketing-for-clinics":
    "21-service-instagram-facebook.md",
  "/services/google-ads-for-clinics": "23-service-google-ads-for-clinics.md",
  "/services/meta-ads-for-clinics": "24-service-meta-ads-for-clinics.md",
  "/services/chatgpt-ai-advertising-for-clinics":
    "25-service-chatgpt-ai-advertising-for-clinics.md",
  "/services/medical-seo-geo-aeo": "26-service-medical-seo-geo-aeo.md",
  "/services/google-business-profile-for-clinics":
    "27-service-google-business-profile-for-clinics.md",
  "/services/healthcare-pharmaceutical-brand-marketing":
    "28-service-healthcare-pharmaceutical-brand-marketing.md",
  "/services/medical-clinic-healthcare-website-design":
    "29-service-medical-clinic-healthcare-website-design.md",
};
const SKIP =
  /^(\[\[|>|#|<!--|---|_{5,}|\* *$|Section\b|SECTION\b|SLIDER\b|TAB \d|\d\d \/|Brand headline:|Supporting visual|Original Client Reel)/;
const body = (txt) => {
  const lines = txt.split("\n");
  let i = lines.findIndex((l) =>
    /^(01 \/|Section 01|SECTION 01)/i.test(l.trim())
  );
  if (i < 0) i = lines.findIndex((l, k) => k > 15 && /^_{5,}/.test(l.trim()));
  return lines.slice(Math.max(i, 0));
};
const norm = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;|&rsquo;|’/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;|[“”]/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

const onlyRoute = process.argv[3];
let totalMissing = 0;
for (const [route, file] of Object.entries(MAP)) {
  if (onlyRoute && route !== onlyRoute) continue;
  const src = body(fs.readFileSync(`docs/revamp-2027/copy/${file}`, "utf8"))
    .map((l) => l.trim())
    .filter((l) => l && !SKIP.test(l))
    .map((l) => l.replace(/^\* /, ""));
  const res = await fetch(BASE + route);
  const html = norm(await res.text());
  const missing = src.filter((l) => l.length > 3 && !html.includes(norm(l)));
  totalMissing += missing.length;
  console.log(
    `\n${route} [${res.status}] (${src.length - missing.length}/${src.length} lines present)`
  );
  missing.forEach((l) => console.log("  MISSING: " + l.slice(0, 140)));
}
console.log(`\nTotal missing lines: ${totalMissing}`);
