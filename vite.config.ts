import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The address the site will be published at, ending in "/".
// Shared links need it, because LinkedIn only accepts a full address for the preview image.
const siteUrl = 'https://tpotla-hub.github.io/'

export default defineConfig({
  // Relative paths, so the site works at any GitHub Pages address.
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl) },
  ],
})
