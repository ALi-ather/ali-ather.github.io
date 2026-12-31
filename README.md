# ali-ather.github.io

My site: projects and articles. Built with Astro. Every push to `main` publishes it.

## Manage the content

Open `/admin/` on the site. It edits certificates, articles, projects, experience, competitions and the home page in both languages.

- **On the live site:** sign in with a GitHub access token. Use a fine-grained token that covers this repository only, with Contents set to read and write. Saving makes a commit, and the site updates after a minute or two.
- **On my computer:** run `npm run dev`, open `http://localhost:4321/admin/index.html` in Chrome, choose "Work with Local Repository" and pick this folder. Then commit and push.

The page has no password of its own. GitHub decides who can save. Everything in this repository is public, hidden drafts included.

The form is described in `public/admin/config.yml`. The content is plain files in `src/content/`.

Every page exists in English and in Arabic under `/ar/`. The Arabic text of a project page is the file with the same name in `src/content/projects-ar/`. Without one, the Arabic page shows the English text. An article has one page, in the language it was written in.

## The CV

Both PDFs and the `/cv/` pages come from `src/content/cv.json`. After changing it, run `npm run cv`, look at the two files in `public/cv/`, and commit them.

## Run it locally

```
npm install
npm run dev
```
