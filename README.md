# Growing Ember website

[growingember.com](https://growingember.com): a weekly written journal. A regular person with a 9-to-5 and no coding background, documenting how I build an AI business on the side.

Built with [Astro](https://astro.build), stored on GitHub, published free by GitHub Pages. Every push to `main` rebuilds and republishes the site automatically (about a minute).

## Publishing a new weekly entry

1. **Copy the last entry file.** Entries live in `src/content/journal/`. Make a new file there with a short, lowercase name using dashes, for example `week-2-first-paying-customer.md`. That name becomes the web address: `growingember.com/journal/week-2-first-paying-customer/`.

2. **Fill in the top part** (the "frontmatter", between the `---` lines):

   ```markdown
   ---
   title: "Entry #2: Short title here"
   date: 2026-12-21
   summary: "One line that shows under the title in lists and in the RSS feed."
   tags: [tools, setbacks]
   draft: true
   searchTitle: "Plain title for Google, under 60 characters"
   share: /share/my-picture.jpg
   shareAlt: "What the share picture shows"
   ---
   ```

   - `date` is the Monday it goes out, written year-month-day.
   - `draft: true` keeps it off the live site while you work on it.
   - `share` is the picture people see when the entry is shared: 1200 x 630, saved in `public/share/`. Leave it out to use the general one.
   - Rewriting an entry later? Add `updated:` with that day's date.
   - Pictures inside the entry go in `src/content/journal/images/`: `![What it shows](./images/name.jpg)`, then a blank line and the caption in `*italics*`.

3. **Write the entry.** Use headings that tell that week's story (each starts with `## `), and end with these two:

   ```markdown
   ## The numbers
   ## Next week
   ```

   The numbers: milestones, and counts that aren't about money (hours, sessions, checks). Never real money amounts, percentages of them, balances or account details.

4. **Preview it on your computer.** In this folder, run `npm run dev` and open <http://localhost:4321>. Drafts show here with an orange "Draft" label. The page updates every time you save.

5. **Publish it Monday morning.** Change `draft: true` to `draft: false`, then save and push:

   ```
   git add -A
   git commit -m "Entry #2"
   git push
   ```

   About a minute later it's live on the home page, the journal and the RSS feed.

Or simply tell Claude Code: "publish this week's entry" and paste the text.

## The design (v1, the moon office)

The home page shows the newest entry by itself: Ember says its title in the speech bubble. The "Money tracker" sign opens the newest entry tagged `money-app`. The pictures are in `src/assets/moon/`, one tall for phones and one wide for computers.

## The tools page

`src/data/tools.ts` holds every tool. Add one there and it shows on the Tools page.

- To show tools at the end of an entry, add `tools: [claude-code]` to the top part of that entry, using the names from that file.

## What gets counted

Google Analytics counts visits and three things people do. They are set up in `src/components/Analytics.astro`:

- `gumroad_click`: someone followed a link to Gumroad. Every such link counts by itself, so a new product needs nothing extra.
- `email_click`: someone clicked the email address.
- `newsletter_submit` and `newsletter_confirmed`: someone sent the sign-up form, then followed the link in Kit's email.

If you count something new, say so on the Privacy page.

## Where things are

| What | File |
|---|---|
| Journal entries | `src/content/journal/*.md` |
| Tools | `src/data/tools.ts` |
| Moon office pictures | `src/assets/moon/`, shown by `src/components/Scene.astro` |
| About page | `src/pages/about.astro` |
| Newsletter form (Kit) | `src/components/KitForm.astro` |
| Colors and fonts | `src/styles/global.css` |
| Header, menu, footer | `src/layouts/Base.astro` |
| Automatic publishing | `.github/workflows/deploy.yml` |
