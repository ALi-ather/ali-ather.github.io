import rss from "@astrojs/rss";
import { articles } from "../lib.js";

export const GET = (context) =>
  rss({
    title: "Ali Atheer",
    description: "Security and backend notes",
    site: context.site,
    items: articles.map((a) => ({ title: a.title, description: a.summary, pubDate: new Date(a.date), link: `/writing/${a.slug}/` })),
  });
