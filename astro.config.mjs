import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/** @param {string | undefined} raw */
function normalizeSiteUrl(raw) {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

const site =
  normalizeSiteUrl(process.env.PUBLIC_SITE_URL) ||
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  normalizeSiteUrl(process.env.VERCEL_URL) ||
  'https://chacu-io.vercel.app';

export default defineConfig({
  site,
  vite: {
    plugins: [tailwindcss()],
  },
});
