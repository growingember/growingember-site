// @ts-check
import { defineConfig } from 'astro/config';

// The site lives at https://growingember.com.
// SITE_URL / BASE_PATH can override this, e.g. to test on a github.io sub-folder address.
export default defineConfig({
  site: process.env.SITE_URL || 'https://growingember.com',
  base: process.env.BASE_PATH || '/',
});
