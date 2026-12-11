import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import checkTrailingSlash from "./integrations/check-trailing-slash.mjs";

// Pages that shouldn't appear in search results
const notInSitemap = ["/download/thank-you/", "/newsletter/thank-you/", "/auth/", "/forum-closed/"];

// https://astro.build/config
export default defineConfig({
  site: "https://mobiflight.com",
  // Pages are served as /page/ (Azure redirects /page to /page/), so link to them that way
  trailingSlash: "always",

  vite: {
      plugins: [tailwindcss()],
  server: {
    watch: {
      usePolling: true,
    },

    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
	},

  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !notInSitemap.some((path) => new URL(page).pathname.startsWith(path)),
    }),
    checkTrailingSlash({
      site: "https://mobiflight.com",
      // the login provider only accepts the exact registered callback URLs
      ignore: ["/auth/callback/login", "/auth/callback/logout"],
    }),
  ],
});