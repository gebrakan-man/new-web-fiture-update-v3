import fs from "fs";

const csSource = fs.readFileSync("src/data/case-studies-data.ts", "utf8");
const rawCopy = fs.readFileSync("docs/revamp-2027/copy/40-case-studies.md", "utf8");

// Extract JSON array from CASE_STUDIES export
const match = csSource.match(/export const CASE_STUDIES: CaseStudy\[\] = (\[[\s\S]*?\n\]);/);
if (!match) {
  console.error("FAIL: Could not locate CASE_STUDIES JSON array");
  process.exit(1);
}
const cases = JSON.parse(match[1]);

let errors = 0;
if (cases.length !== 16) {
  console.error(`FAIL: Expected 16 case studies, got ${cases.length}`);
  errors++;
}

const FORBIDDEN_BRANDS = [
  "ezra",
  "betterlife",
  "cove ortho",
  "elevate dental",
  "illumia",
  "dermally",
  "papilla",
  "msdermatology",
  "redefine perfection",
  "skincare clinic",
  "stem cell first",
  "astria",
  "sozo",
  "vidaskin",
];

for (const cs of cases) {
  // 1. Stat tiles ONLY when disclaimer exists
  if (cs.results && cs.results.length > 0 && !cs.disclaimer) {
    console.error(`FAIL [${cs.slug}]: has results stat tiles without a disclaimer`);
    errors++;
  }
  // 2. Every disclaimer exists verbatim in copy/40-case-studies.md
  if (cs.disclaimer && !rawCopy.includes(cs.disclaimer)) {
    console.error(`FAIL [${cs.slug}]: disclaimer not found verbatim in copy/40-case-studies.md: ${cs.disclaimer}`);
    errors++;
  }
  // 3. No anonymous case has media, brand, or brand leak
  if (!cs.named) {
    if (cs.media) {
      console.error(`FAIL [${cs.slug}]: anonymous case must not have media`);
      errors++;
    }
    if (cs.brand) {
      console.error(`FAIL [${cs.slug}]: anonymous case must not have brand`);
      errors++;
    }
    const blob = JSON.stringify(cs).toLowerCase();
    for (const b of FORBIDDEN_BRANDS) {
      if (blob.includes(b)) {
        console.error(`FAIL [${cs.slug}]: anonymous case contains forbidden brand token "${b}"`);
        errors++;
      }
    }
  }
}

if (errors > 0) {
  console.error(`check-data FAILED with ${errors} error(s)`);
  process.exit(1);
}
console.log(`OK: check-data passed (${cases.length} cases, all disclaimers verbatim, anonymity intact)`);
