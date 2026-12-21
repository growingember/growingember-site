// The "Active quests" cards on the home page. Edit these whenever things change.
// Keep this privacy-safe: milestones only, never money amounts or real names.

export const status = {
  quests: [
    {
      kind: 'Main quest',
      title: 'Financial Tracker Finish',
      description:
        'Finish the household money tracker I am building with AI. Progress shown as milestones, never real numbers.',
      stage: 'Stage: in progress',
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
