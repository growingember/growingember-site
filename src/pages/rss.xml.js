import rss from '@astrojs/rss';
import { getEntries } from '../lib/entries';
import { url } from '../lib/url';

export async function GET(context) {
  const entries = (await getEntries()).filter((e) => !e.data.draft);
  return rss({
    title: 'Growing Ember',
    description:
      'A tiny fire with a desk on the moon, building a business to free its Keeper from their day job.',
    site: new URL(url('/'), context.site).href,
    items: entries.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.date,
      description: entry.data.summary,
      categories: entry.data.tags,
      link: url(`/journal/${entry.id}/`),
    })),
  });
}
