// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://monimata.ng",
  // Invites are only for whoever was sent one.
  integrations: [sitemap({ filter: (page) => !page.includes("/join") })],
  vite: {
    plugins: [tailwindcss()],
  },
});
