// Builds both CV files from src/content/cv.json: npm run cv
// It prints with the Chrome or Edge on this computer, or the one named in CHROME. Commit the two PDFs afterwards.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const cv = JSON.parse(readFileSync(join(root, "src/content/cv.json"), "utf8"));
const site = "https://ali-ather.github.io";
const chrome = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((path) => path && existsSync(path));
if (!chrome) throw new Error("Chrome or Edge was not found. Put its path in CHROME.");

const font = (weight, script) => `@font-face { font-family: Plex; font-weight: ${weight}; src: url("${pathToFileURL(join(root, `node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-${script}-${weight}-normal.woff2`))}"); ${script === "arabic" ? "unicode-range: U+0600-06FF, U+0750-077F, U+FB50-FDFF, U+FE70-FEFF;" : ""} }`;
const safe = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;");
// English words inside an Arabic line keep their own direction, so C# and .NET read correctly.
const mixed = (text) => safe(text).replace(/\.?[A-Za-z](?:[\w.+#\/-]*[\w+#])?(?: (?=[A-Za-z0-9])[\w.+#\/-]*[\w+#])*/g, (words) => `<bdi dir="ltr"${words.length < 20 ? ' class="keep"' : ""}>${words}</bdi>`);
const months = (date, lang) => {
  const [year, month] = date.split("-");
  return month ? `${new Date(Date.UTC(year, month - 1)).toLocaleDateString(lang === "ar" ? "ar-IQ" : "en-GB", { month: lang === "ar" ? "long" : "short", timeZone: "UTC" })} ${year}` : year;
};

function page(lang) {
  const ar = lang === "ar";
  const t = (item, key) => (ar && item[`${key}_ar`] ? mixed(item[`${key}_ar`]) : safe(item[key] || ""));
  const dir = ar ? "rtl" : "ltr";
  const list = (item, key) => (ar && item[`${key}_ar`]) || item[key];
  const to = (href) => `${site}${ar ? "/ar" : ""}${href}`;
  const row = (left, right) => `<h3>${left}${right ? `<span> | ${right}</span>` : ""}</h3>`;
  const part = (key, body) => `<section><h2>${t(cv.headings, key)}</h2>${body}</section>`;
  const comma = ar ? "، " : ", ";
  return `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><title>${ar ? cv.name_ar : cv.name}, ${ar ? "السيرة الذاتية" : "CV"}</title><style>
${font(400, "latin")}${font(600, "latin")}${font(400, "arabic")}${font(600, "arabic")}
@page { size: A4; margin: 10mm 15mm; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font: ${ar ? "9pt/1.42" : "9.2pt/1.36"} Plex; color: #16131f; }
a { color: inherit; text-decoration: underline; text-decoration-color: #8a7cc0; text-underline-offset: 2px; }
.keep { white-space: nowrap; }
h1 { font-size: 20pt; line-height: ${ar ? 1.5 : 1.2}; font-weight: 600; ${ar ? "margin-bottom: 4px;" : ""} }
.title { font-size: 11pt; color: #4a2ca3; }
.contact { margin-top: 3px; }
section { margin-top: ${ar ? "4px" : "5.5px"}; }
h2 { margin-bottom: 3px; padding-bottom: 1px; border-bottom: 1px solid #b9b0d6; font-size: 11pt; font-weight: 600; color: #4a2ca3; }
h3 { margin-top: 2.5px; font-size: inherit; font-weight: 600; }
h3 span { font-weight: 400; color: #4b445c; }
ul { padding-inline-start: 18px; }
b { font-weight: 600; }
</style></head><body>
<h1>${t(cv, "name")}</h1>
<p class="title">${t(cv, "title")}</p>
<p class="contact">${t(cv, "city")} | <a href="tel:${cv.phone}"><bdi dir="ltr">${cv.phone}</bdi></a> | <a href="mailto:${cv.email}">${cv.email}</a></p>
<p>${cv.links.map((l) => `<bdi dir="${dir}">${t(l, "label")}: <a href="${l.href}"><bdi dir="ltr">${l.text}</bdi></a></bdi>`).join(" | ")}</p>
${part("summary", `<p>${t(cv, "summary")}</p>`)}
${part("experience", cv.experience.map((e) => `${row(`${t(e, "role")}${comma}${t(e, "place")}`, t(e, "period"))}<ul>${list(e, "points").map((p) => `<li>${ar ? mixed(p) : safe(p)}</li>`).join("")}</ul>`).join(""))}
${part("projects", cv.projects.map((p) => `${row(`<a href="${to(p.href)}">${t(p, "name")}</a>`, t(p, "status"))}<p>${t(p, "text")}</p>`).join(""))}
${part("education", row(`${t(cv.education, "degree")}${comma}${t(cv.education, "place")}`))}
${part("skills", cv.skills.map((s) => `<p><b>${t(s, "name")}:</b> <bdi>${t(s, "text")}</bdi></p>`).join(""))}
${part("certificates", `<ul>${cv.certificates.map((c) => `<li><bdi>${t(c, "text")}</bdi>${comma}${months(c.date, lang)}</li>`).join("")}</ul>`)}
${part("competitions", `<ul>${cv.competitions.map((c) => `<li>${t(c, "text")}</li>`).join("")}</ul>`)}
</body></html>`;
}

mkdirSync(join(root, "public/cv"), { recursive: true });
const work = mkdtempSync(join(tmpdir(), "cv-"));
for (const lang of ["en", "ar"]) {
  const html = join(work, `${lang}.html`);
  const pdf = join(root, `public/cv/ali-atheer-cv-${lang}.pdf`);
  writeFileSync(html, page(lang));
  rmSync(pdf, { force: true });
  execFileSync(chrome, ["--headless", "--disable-gpu", "--allow-file-access-from-files", `--user-data-dir=${join(work, "profile")}`, "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { stdio: "ignore", timeout: 60000 });
  if (!existsSync(pdf)) throw new Error(`${pdf} was not written`);
  const pages = readFileSync(pdf, "latin1").match(/\/Type\s*\/Page\b/g)?.length;
  console.log(`${pdf}: ${pages} page(s)`);
  if (pages !== 1) process.exitCode = 1;
}
try { rmSync(work, { recursive: true, force: true }); } catch { /* Chrome may still hold its folder for a moment. */ }
