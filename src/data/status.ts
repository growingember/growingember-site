// What the home page shows about your progress. Edit these whenever things change.
// The level counts by itself: you start at level 1, plus one per published journal entry.
// Keep this privacy-safe: percentages and milestones only, never money amounts.

export const status = {
  name: 'Ember',

  // The dark "Current quest" panel at the top of the home page
  currentQuest: {
    title: 'Plan Ember OS',
    progress: 0, // percent, 0 to 100
    next: 'Map how every piece of Ember OS fits together',
  },

  // The "Active quests" cards
  quests: [
    {
      kind: 'Main quest',
      title: 'Build my first AI tool: a household finance dashboard',
      description:
        'A dashboard for our household money, built with AI from scratch. Progress shown as percentages and milestones, never real numbers.',
      stage: 'Stage: phase 1 cleared',
    },
    {
      kind: 'Brand quest',
      title: 'Publish one entry every Monday',
      description:
        'One honest entry a week: what I worked on, what I figured out, what broke, and what is next.',
      stage: 'entries', // special: shows the number of published entries
    },
  ],
};
