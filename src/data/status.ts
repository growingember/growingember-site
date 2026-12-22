// The "Active quests" cards on the home page. Edit these whenever things change.
// Keep this privacy-safe: milestones only, never money amounts or real names.

export const status = {
  quests: [
    {
      kind: 'Main quest',
      title: 'Financial Tracker Finish',
      description:
        'The household money tracker I built with AI. Finished on the third try. Shown as milestones, never real numbers.',
      stage: 'Stage: finished',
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
