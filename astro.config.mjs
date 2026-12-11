// @ts-check
import { defineConfig } from 'astro/config';

// The site normally lives at https://growingember.com.
// While testing on GitHub's free address, the publish workflow sets SITE_URL and BASE_PATH
// (see .github/workflows/deploy.yml). Remove those two lines there once the domain is connected.
export default defineConfig({
  site: process.env.SITE_URL || 'https://growingember.com',
  base: process.env.BASE_PATH || '/',
});
