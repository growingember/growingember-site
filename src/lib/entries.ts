import { getCollection } from 'astro:content';

// Newest first. Drafts appear while previewing on your computer, never on the live site.
export async function getEntries() {
  const entries = await getCollection('journal', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
