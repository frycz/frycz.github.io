import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";
import site from "./src/lib/site.mjs";

export default defineConfig({
  site: site.siteUrl,
  // GitHub Pages serves a page from its directory, so it answers /blog/a-post with a 301 to
  // /blog/a-post/. Generating the slash everywhere — links, canonical URLs, the sitemap —
  // keeps every address the site publishes the one that actually answers.
  trailingSlash: "always",
  build: { format: "directory" },
  // md-reader highlights code and draws mermaid diagrams in the browser, and it expects the
  // plain <pre><code class="language-…"> the markdown renderer produces without a highlighter.
  markdown: {
    syntaxHighlight: false,
    // Quotes and apostrophes stay the straight ones the posts are written with, as they were on
    // the Gatsby site. Astro turns them into curly ones by default.
    processor: satteri({ features: { smartPunctuation: false } }),
  },
  // Every link is a full page load, so the next page is fetched when a link is hovered.
  prefetch: true,
  integrations: [
    sitemap({
      // The 404 page is not a page anyone should land on from a search.
      filter: (page) => !page.includes("/404"),
    }),
  ],
  // The same port the Gatsby site used, which README.md, CLAUDE.md and the Playwright config
  // all refer to.
  server: { port: 9000 },
});
