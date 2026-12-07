import fs from "fs";
import path from "path";
import { execFile } from "child_process";

const FFMPEG = "/opt/homebrew/bin/ffmpeg";
const FFPROBE = "/opt/homebrew/bin/ffprobe";
const CWEBP = "/opt/homebrew/bin/cwebp";

async function toWebp(inPath, outWebp, maxWidth = 1600, quality = 82) {
  const { stdout } = await run(FFPROBE, [
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_entries",
    "stream=width",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    inPath,
  ]);
  const w = parseInt(stdout.trim(), 10) || 0;
  const args = ["-q", String(quality)];
  if (w > maxWidth) args.push("-resize", String(maxWidth), "0");
  args.push(inPath, "-o", outWebp);
  await run(CWEBP, args);
}

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { maxBuffer: 10 * 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) return reject(new Error(`${cmd} failed: ${stderr || err.message}`));
      resolve({ stdout, stderr });
    });
  });
}

function slugifyBrand(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function getDuration(file) {
  const { stdout } = await run(FFPROBE, [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    file,
  ]);
  return parseFloat(stdout.trim()) || 0;
}

async function runPool(tasks, concurrency = 5) {
  let idx = 0;
  async function worker() {
    while (idx < tasks.length) {
      const t = tasks[idx++];
      await t();
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
}

async function main() {
  const trimmed = [];
  const manifestVideos = {};
  const manifestImages = {};

  // 1. Process CaseStudies videos (max 3 per brand) & images
  const csRoot = "_incoming/CaseStudies";
  const brandDirs = fs
    .readdirSync(csRoot)
    .filter((d) => fs.statSync(path.join(csRoot, d)).isDirectory())
    .sort((a, b) => a.localeCompare(b));

  const videoTasks = [];
  const imageTasks = [];

  for (const dirName of brandDirs) {
    const brandName = dirName.trim();
    const slug = slugifyBrand(brandName);
    const fullDir = path.join(csRoot, dirName);
    const files = fs.readdirSync(fullDir).sort((a, b) => a.localeCompare(b));

    const mp4s = files.filter((f) => f.toLowerCase().endsWith(".mp4")).slice(0, 3);
    const imgs = files.filter((f) => /\.(png|jpe?g)$/i.test(f));

    if (mp4s.length > 0) {
      fs.mkdirSync(path.join("public/videos/work", slug), { recursive: true });
      manifestVideos[slug] = { brand: brandName, slug, clips: [] };
      mp4s.forEach((f, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const inPath = path.join(fullDir, f);
        const outMp4 = path.join("public/videos/work", slug, `${num}.mp4`);
        const outJpg = path.join("public/videos/work", slug, `${num}.jpg`);
        manifestVideos[slug].clips.push({
          id: `${slug}-${num}`,
          src: `/videos/work/${slug}/${num}.mp4`,
          poster: `/videos/work/${slug}/${num}.jpg`,
        });

        videoTasks.push(async () => {
          const dur = await getDuration(inPath);
          const needsTrim = dur > 45;
          if (needsTrim) trimmed.push(`${slug}/${num}.mp4 (${dur.toFixed(1)}s -> 30s)`);
          const baseArgs = [
            "-y",
            "-i",
            inPath,
            ...(needsTrim ? ["-t", "30"] : []),
            "-vf",
            "scale='min(720,iw)':-2:flags=lanczos,fps=30",
            "-c:v",
            "libx264",
            "-profile:v",
            "high",
            "-preset",
            "medium",
            "-crf",
            "26",
            "-maxrate",
            "1600k",
            "-bufsize",
            "3200k",
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            "-an",
            outMp4,
          ];
          await run(FFMPEG, baseArgs);

          // Ensure <= 4 MB per clip
          const sizeBytes = fs.statSync(outMp4).size;
          if (sizeBytes > 4 * 1024 * 1024) {
            await run(FFMPEG, [
              "-y",
              "-i",
              inPath,
              ...(needsTrim ? ["-t", "30"] : []),
              "-vf",
              "scale='min(640,iw)':-2:flags=lanczos,fps=30",
              "-c:v",
              "libx264",
              "-profile:v",
              "high",
              "-preset",
              "medium",
              "-crf",
              "30",
              "-maxrate",
              "1000k",
              "-bufsize",
              "2000k",
              "-pix_fmt",
              "yuv420p",
              "-movflags",
              "+faststart",
              "-an",
              outMp4,
            ]);
          }

          // Poster at 0.5s (or 0.1s for ultra-short clips)
          const posterTime = dur > 0.8 ? "0.5" : "0.1";
          await run(FFMPEG, [
            "-y",
            "-ss",
            posterTime,
            "-i",
            outMp4,
            "-frames:v",
            "1",
            "-vf",
            "scale=540:-2",
            "-q:v",
            "4",
            outJpg,
          ]);
        });
      });
    }

    if (imgs.length > 0) {
      fs.mkdirSync(path.join("public/images/work", slug), { recursive: true });
      manifestImages[slug] = { brand: brandName, slug, images: [] };
      imgs.forEach((f, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const inPath = path.join(fullDir, f);
        const outWebp = path.join("public/images/work", slug, `${num}.webp`);
        manifestImages[slug].images.push(`/images/work/${slug}/${num}.webp`);
        imageTasks.push(async () => {
          await toWebp(inPath, outWebp, 1600, 80);
        });
      });
    }
  }

  // 2. Process exact 30 client logos listed in 07 §4
  const logoDir =
    "_incoming/BrandGuide/Material (Logo, Hover text, Details lainnya) - To be uploaded tomorrow/Logo";
  fs.mkdirSync("public/images/logos", { recursive: true });
  const THIRTY_LOGOS = [
    ["01_FitureHealth_ChiropracticFirst.png", "chiropractic-first", "Chiropractic First"],
    ["02_FitureHealth_TSC.png", "the-skincare-clinic", "The Skincare Clinic"],
    ["03_FitureHealth_illumiaface.png", "illumia-face", "Illumia Face"],
    ["04_FitureHealth_illumiamedical.png", "illumia-medical", "Illumia Medical"],
    ["05_FitureHealth_PicassoPS.png", "picasso-plastic-surgery", "Picasso Plastic Surgery"],
    ["06_FitureHealth_Betterlife.png", "betterlife", "BetterLife"],
    ["07_FitureHealth_EYStcm.png", "eu-yan-sang-tcm", "Eu Yan Sang TCM"],
    ["08_FitureHealth_MSDermatology.png", "msdermatology", "MSDermatology"],
    ["09_FitureHealth_AsfordDentalCentre.png", "ashford-dental-centre", "Ashford Dental Centre"],
    ["10_FitureHealth_EzraClinic.png", "ezra-clinic", "EZRA Clinic"],
    ["11_FitureHealth_SozoAesthetic.png", "sozo-aesthetic", "Sozo Aesthetic Clinic"],
    ["12_FitureHealth_DrWongBB.png", "dr-wong-bb", "Dr Wong BB"],
    ["13_FitureHealth_AstriaAesthetic.png", "astria-aesthetic", "Astria Aesthetic"],
    ["14_FitureHealth_RedefinePerfection.png", "redefine-perfection", "Redefine Perfection"],
    ["15_FitureHealth_illumiaTherapeutics.png", "illumia-therapeutics", "Illumia Therapeutics"],
    ["16_FitureHealth_Papilla.png", "papilla", "Papilla"],
    ["17_FitureHealth_CommonTCM.png", "common-tcm", "Common TCM"],
    ["18_FitureHealth_OneWellnessMedical.png", "one-wellness-medical", "One Wellness Medical"],
    ["19_FitureHealth_Dermally.png", "dermally", "DermAlly"],
    ["20_FitureHealth_TheGreenOnion.png", "the-green-onion", "The Green Onion"],
    ["21_FitureHealth_EGAClinic.png", "ega-clinic", "EGA Clinic"],
    ["22_FitureHealth_HealingHandsChiro.png", "healing-hands-chiro", "Healing Hands Chiropractic"],
    ["23_FitureHealth_TranscendPhysiotherapy.png", "transcend-physiotherapy", "Transcend Physiotherapy"],
    ["24_FitureHealth_A&G.png", "a-and-g", "A&G"],
    ["25_FitureHealth_AmazingHearing.png", "amazing-hearing", "Amazing Hearing"],
    ["26_FitureHealth_AscendEyeClinic.png", "ascend-eye-clinic", "Ascend Eye Clinic"],
    ["27_FitureHealth_BMJ-Physiotherapy.png", "bmj-physiotherapy", "BMJ Physiotherapy"],
    ["28_FitureHealth_BR-Aesthetic.png", "br-aesthetic", "BR Aesthetic"],
    ["28_FitureHealth_CG210.png", "cg210", "CG210"],
    ["28_FitureHealth_Oligio.png", "oligio", "Oligio"],
  ];

  for (const [file, slug] of THIRTY_LOGOS) {
    const inPath = path.join(logoDir, file);
    const outPng = path.join("public/images/logos", `${slug}.png`);
    imageTasks.push(async () => {
      await run(FFMPEG, [
        "-y",
        "-i",
        inPath,
        "-vf",
        "scale=-2:96:flags=lanczos",
        outPng,
      ]);
    });
  }

  // 3. Process 9 Brand Hover Card Images (01..09 mapped to old slugs per PDF order)
  const casesDir =
    "_incoming/BrandGuide/Material (Logo, Hover text, Details lainnya) - To be uploaded tomorrow/Case Study (Home page bottom, hover text, image used)";
  fs.mkdirSync("public/images/portfolio/cases", { recursive: true });
  const NINE_CARDS = [
    ["01_FitureHealth_CaseStudy.png", "papilla"],
    ["02_FitureHealth_CaseStudy.png", "ezra-clinic"],
    ["03_FitureHealth_CaseStudy.png", "betterlife-clinic"],
    ["04_FitureHealth_CaseStudy.png", "redefine-perfection"],
    ["05_FitureHealth_CaseStudy.png", "the-skincare-clinic"],
    ["06_FitureHealth_CaseStudy.png", "illumia-medical"],
    ["07_FitureHealth_CaseStudy.jpg", "dermally"],
    ["08_FitureHealth_CaseStudy.jpg", "stem-cell-first"],
    ["09_FitureHealth_CaseStudy.jpg", "msdermatology"],
  ];
  for (const [file, slug] of NINE_CARDS) {
    const inPath = path.join(casesDir, file);
    const outWebp = path.join("public/images/portfolio/cases", `${slug}.webp`);
    imageTasks.push(async () => {
      await toWebp(inPath, outWebp, 1200, 82);
    });
  }

  // 4. Brand logos & Platform hub PNGs
  fs.mkdirSync("public/images/brand", { recursive: true });
  fs.copyFileSync(
    "_incoming/Logo/Fiture Health Logo.png",
    "public/images/brand/fiture-health-logo.png"
  );
  fs.copyFileSync(
    "_incoming/Logo/Hook. Logo-13.png",
    "public/images/brand/fiture-health-logo-stacked.png"
  );
  imageTasks.push(async () => {
    await toWebp(
      "_incoming/Logo/Fiture Health Logo.png",
      "public/images/brand/fiture-health-logo.webp",
      1600,
      90
    );
  });
  imageTasks.push(async () => {
    await toWebp(
      "_incoming/Images/Fiture_Platform_Hub_1600x1000.png",
      "public/images/brand/platform-hub-wide.webp",
      1600,
      82
    );
  });
  imageTasks.push(async () => {
    await toWebp(
      "_incoming/Images/Fiture_Platform_Hub_1080x1350_.png",
      "public/images/brand/platform-hub-square.webp",
      1200,
      82
    );
  });

  console.log(`Processing ${imageTasks.length} images and ${videoTasks.length} videos...`);
  await runPool(imageTasks, 8);
  console.log("Images done.");
  await runPool(videoTasks, 4);
  console.log("Videos done.");

  // 5. Generate src/data/media-manifest.ts from disk
  const manifestTs = `// AUTO-GENERATED by scripts/process-assets.mjs from files on disk in public/videos/work & public/images/work

export interface MediaClip {
  id: string;
  src: string;
  poster: string;
}

export interface BrandVideoGroup {
  brand: string;
  slug: string;
  clips: MediaClip[];
}

export interface BrandImageGroup {
  brand: string;
  slug: string;
  images: string[];
}

export const BRAND_VIDEO_GROUPS: Record<string, BrandVideoGroup> = ${JSON.stringify(
    manifestVideos,
    null,
    2
  )};

export const BRAND_IMAGE_GROUPS: Record<string, BrandImageGroup> = ${JSON.stringify(
    manifestImages,
    null,
    2
  )};

export const ALL_BRAND_VIDEO_LIST: BrandVideoGroup[] = Object.values(BRAND_VIDEO_GROUPS);
`;

  fs.writeFileSync("src/data/media-manifest.ts", manifestTs, "utf8");
  console.log("Wrote src/data/media-manifest.ts");
  console.log("Trimmed clips (>45s):", trimmed.length ? trimmed.join(", ") : "none");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
