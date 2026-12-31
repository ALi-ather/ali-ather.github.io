import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Some browser tools ask for a script with "&amp;" in its address instead of "&".
// The dev server then fails on it and covers every open page with an error.
const plainAddresses = {
  name: "plain-addresses",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use((request, _response, next) => {
      request.url = request.url.replaceAll("&amp;", "&");
      next();
    });
  },
};

export default defineConfig({
  site: "https://ali-ather.github.io",
  integrations: [sitemap()],
  vite: {
    plugins: [plainAddresses],
    // Scripts stay in their own files, so the security policy in Layout.astro can refuse inline ones.
    build: { assetsInlineLimit: 0 },
  },
});
