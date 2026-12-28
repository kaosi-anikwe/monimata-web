// @ts-check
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
