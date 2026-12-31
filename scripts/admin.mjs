// Copies the content manager into public/admin, so the site serves it itself.
import { cpSync } from "node:fs";
const from = new URL("../node_modules/@sveltia/cms/dist/", import.meta.url);
const to = new URL("../public/admin/", import.meta.url);
cpSync(from, to, { recursive: true, filter: (path) => !/\.(map|mjs)$/.test(path) });
