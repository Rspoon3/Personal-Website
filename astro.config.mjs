import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  // Used for absolute URLs in the blog's RSS feed and canonical links.
  site: "https://www.rspoon3.com",
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()]
  }
});
