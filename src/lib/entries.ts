import { getCollection } from 'astro:content';

// Newest first. Drafts appear while previewing on your computer, never on the live site.
export async function getEntries() {
  const entries = await getCollection('journal', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// "Entry #3: I wrote one page of rules." becomes its number and its headline.
export function splitTitle(title: string) {
  const m = title.match(/^(Entry #\d+): (.*)$/);
  return m ? { number: m[1], headline: m[2] } : { number: undefined, headline: title };
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
