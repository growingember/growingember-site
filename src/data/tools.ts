// The tools on the Tools page, and at the end of entries that name them (`tools:` at the top of an entry).
// Only tools Ember really uses.
export interface Tool { name: string; url: string; what: string }

export const tools: Record<string, Tool> = {
  'claude-code': {
    name: 'Claude Code',
    url: 'https://claude.com/claude-code',
    what: 'The AI tool that writes the code while I make the decisions.',
  },
  kit: { name: 'Kit', url: 'https://kit.com', what: 'Sends the Monday email and the free rules file.' },
  astro: { name: 'Astro', url: 'https://astro.build', what: 'What this website is built with.' },
  'github-pages': { name: 'GitHub Pages', url: 'https://pages.github.com', what: 'Puts this website online for free.' },
};

export const toolList = (ids: string[] = Object.keys(tools)) => ids.map((id) => tools[id]);
