import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  // Shared by canonical links, RSS, the sitemap and robots.txt.
  site: "https://www.rspoon3.com",
  integrations: [
    icon(),
    sitemap({
      filter(page) {
        const path = new URL(page).pathname.replace(/\/$/, "");
        // Skip redirects and standalone builds of the Study Sets page fragments.
        return path !== "/qrcode" && path !== "/shotbot/privacy"
          && !/^\/study-sets\/\w+Section$/.test(path);
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
