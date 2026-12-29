// @ts-check
import { readFile } from "node:fs/promises";
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://monimata.ng",
  // Invites are only for whoever was sent one, and the page for posts is the
  // homepage in short.
  integrations: [
    sitemap({
      filter: (page) => !/\/(join|where-did-my-money-go)/.test(page),
      // Search engines come back sooner for a page that says it changed. An
      // article's own page has the date, and is built by now.
      async serialize(item) {
        const page = `dist${new URL(item.url).pathname}index.html`;
        const [, lastmod] =
          /"dateModified":"([^"]+)"/.exec(await readFile(page, "utf8")) ?? [];
        return { ...item, lastmod };
      },
    }),
  ],
  fonts: [
    {
      // The app's font, with a naira sign added: Manrope has none, so phones
      // draw it in another font. It's in public/ because our emails load it
      // from /fonts, and an address in an email can't change.
      provider: fontProviders.local(),
      name: "Manrope",
      cssVariable: "--font-manrope",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: ["./public/fonts/Manrope-MoniMata.woff2"],
            weight: "200 800",
            style: "normal",
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
