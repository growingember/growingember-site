import rss from '@astrojs/rss';
import { getEntries } from '../lib/entries';

export async function GET(context) {
  const entries = (await getEntries()).filter((e) => !e.data.draft);
  return rss({
    title: 'Growing Ember',
    description:
      'A regular person with a 9-to-5 and no coding background, building an AI business on the side, in public.',
    site: context.site,
    items: entries.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.date,
      description: entry.data.summary,
      categories: entry.data.tags,
      link: `/journal/${entry.id}/`,
    })),
  });
}
