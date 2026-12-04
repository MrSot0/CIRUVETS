// @ts-check
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const site = process.env.PUBLIC_SITE_URL || "https://ciruvets.com";

export default defineConfig({
  site,
  output: "server",
  adapter: vercel(),
  integrations: [
    sitemap({
      // Solo páginas públicas en el sitemap
      filter: (page) => !/\/(panel|login|registro|api)\b/.test(page),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  security: { checkOrigin: true },
});
