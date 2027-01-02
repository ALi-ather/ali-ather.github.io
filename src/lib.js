const load = (files) =>
  Object.entries(files)
    .map(([path, file]) => ({
      slug: path.split("/").pop().replace(/\.md$/, ""),
      ...file.frontmatter,
      Content: file.Content,
      minutes: Math.max(1, Math.round(file.rawContent().split(/\s+/).length / 200)),
    }))
    .filter((entry) => !entry.draft);

const loadJson = (files) =>
  Object.entries(files)
    .map(([path, data]) => ({ slug: path.split("/").pop().replace(/\.json$/, ""), ...data }))
    .filter((entry) => !entry.draft);

const day = (value) => new Date(value).toISOString().slice(0, 10);

export const projects = load(import.meta.glob("./content/projects/*.md", { eager: true })).sort(
  (a, b) => a.order - b.order,
);

/** The Arabic text of a project page, in a file with the same name as the English one. */
const arabicPages = Object.fromEntries(load(import.meta.glob("./content/projects-ar/*.md", { eager: true })).map((p) => [p.slug, p]));

/** Takes the Arabic value of a field when there is one. */
export const pick = (item, key, lang) => (lang === "ar" && item[`${key}_ar`]) || item[key];

/** The address of a page in the visitor's language. Articles have one address, in the language they were written in. */
export const to = (lang, href) => (lang === "ar" && /^\/(?!ar\/|img\/|media\/|cv\/.|writing\/.)/.test(href) ? `/ar${href}` : href);

/** The CV as a file. Built by scripts/cv.mjs. */
export const cvFile = (lang) => `/cv/ali-atheer-cv-${lang === "ar" ? "ar" : "en"}.pdf`;

/** A project as the visitor reads it. A project with no Arabic page yet keeps its English text. */
export function projectIn(project, lang) {
  const page = lang === "ar" ? arabicPages[project.slug] : undefined;
  return {
    ...project,
    title: pick(project, "title", lang),
    summary: page?.summary ?? project.summary,
    status: page?.status ?? project.status,
    Content: page?.Content ?? project.Content,
    textLang: lang === "ar" && !page ? "en" : lang,
  };
}

export const articles = load(import.meta.glob("./content/writing/*.md", { eager: true }))
  .map((article) => ({ ...article, date: day(article.date) }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99);

export const certificates = loadJson(import.meta.glob("./content/certificates/*.json", { eager: true, import: "default" })).sort(
  (a, b) => b.date.localeCompare(a.date),
);
export const experience = loadJson(import.meta.glob("./content/experience/*.json", { eager: true, import: "default" })).sort(byOrder);
export const competitions = loadJson(import.meta.glob("./content/competitions/*.json", { eager: true, import: "default" })).sort(byOrder);

/** A project shows its own cover, or the still of its film. */
export const cover = (project) => project.cover ?? (project.scene ? `/media/${project.scene}.webp` : "/media/og.jpg");

/** Accepts 2025, 2025-08 or 2025-08-14 and shows as much as is known. */
export function monthYear(date, lang) {
  const [year, month] = String(date).split("-");
  if (!month) return year;
  const name = new Date(Date.UTC(+year, +month - 1)).toLocaleDateString(lang === "ar" ? "ar-IQ" : "en-GB", { month: lang === "ar" ? "long" : "short", timeZone: "UTC" });
  return `${name} ${year}`;
}

export function formatDate(date, lang) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(lang === "ar" ? "ar-IQ" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function readingTime(minutes, lang) {
  if (lang !== "ar") return `${minutes} min read`;
  if (minutes === 1) return "قراءة دقيقة";
  if (minutes === 2) return "قراءة دقيقتين";
  return `قراءة ${minutes} دقائق`;
}
