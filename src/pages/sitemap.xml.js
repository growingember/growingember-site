// The list of pages search engines read. Drafts and the subscriber thank-you page stay out.
import { getEntries } from '../lib/entries';
import { url } from '../lib/url';
import { freeTools } from '../data/free-tools.js';

export async function GET(context) {
  const entries = (await getEntries()).filter((e) => !e.data.draft);
  const day = (date) => date.toISOString().slice(0, 10);
  const newest = entries.map((e) => day(e.data.updated ?? e.data.date)).sort().at(-1);
  const pages = [
    { path: '/', changed: newest },
    { path: '/journal/', changed: newest },
    { path: '/tools/' },
    { path: '/rules-file-pack/' },
    { path: '/about/' },
    { path: '/subscribe/' },
    { path: '/privacy/' },
    ...freeTools.map(({ path }) => ({ path })),
    ...entries.map((e) => ({ path: `/journal/${e.id}/`, changed: day(e.data.updated ?? e.data.date) })),
  ];
  const rows = pages.map(({ path, changed }) => {
    const lastmod = changed ? `<lastmod>${changed}</lastmod>` : '';
    return `  <url><loc>${new URL(url(path), context.site).href}</loc>${lastmod}</url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
