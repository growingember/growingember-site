// Builds internal links that work both at growingember.com/ and at a sub-folder
// address like growingember.github.io/growingember-site/ (set via `base` in astro.config.mjs).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string) {
  return base + path;
}
