---
title: "Entry #1: What I'm building and why"
date: 2026-12-18
summary: "I deleted 58 calendar events that never became a single post. Then I built two things, and still missed my first Monday."
tags: [intro, finance-dashboard, setbacks]
draft: false
---

Earlier this month I deleted 58 events from my calendar.

Coding hours. Video shoots. Gym sessions. A product launch. Months of plans. Not one of them ever turned into a post.

So this is me starting over. Level 1.

## What I worked on this week

Before making a new plan, I asked myself two simple questions.

What do I actually enjoy? Building tools that turn messy data into something clear. It's the one thing I'd do for free.

What do I keep coming back to? A dashboard for my own life, like the status window that floats over the main character in the webtoons I read every night. Level. HP. Current quest.

So I gave myself one rule: one entry every Monday, even if it's rough. And one quest: build the first piece of that status window. Our household money.

I built this website in one afternoon, with no coding background. Then, over a few days, with AI doing most of the typing, I built the money dashboard. Every credit card connected, with two years of history. It updates itself every morning. And it has a boss HP bar: our total card debt, shrinking as we pay it down.

The first time I saw every card in one place, I felt motivated. Now there's a boss to beat.

## What I figured out

For years I thought I kept failing because I picked the wrong idea. But that wasn't it. I never tested any of them. Every time a plan got hard, a new one looked better, and I switched before anyone saw anything.

This time things broke constantly. But I kept going, and I wrote it down.

The second thing I figured out came late. Halfway through the build, I realized the money dashboard is just one window. What I actually want is a whole system to run my life. I'm calling it Ember OS. And I'd started building it without a map, so I kept fixing problems a plan would have prevented. My note to myself after one session: "I could have finished everything in one organized prompt."

## What broke

The best one was the 90-day trap. The service that connects your bank only grabs three months of history unless you ask for more the very first time you connect. You can't change it afterwards. I found out after connecting. Getting two years meant reconnecting every bank, and that burned 3 of my 10 free connections.

Lesson: before any step you can't undo, check the defaults.

Two more:

- **Every date was one day early.** The code ran on New York time, the spreadsheet on California time.
- **My tests lied.** I had 59 automated checks, all green. Then I made the practice spreadsheet as strict as the real one, and 53 of them turned red at once.

And the biggest one: this entry. It was supposed to go up last Monday. It didn't. The rule I gave myself in week one, broken in week one.

So here it is, four days late. Rough and late still beats perfect and never.

## The numbers

- Website: live
- Money dashboard: phase 1 cleared
- Build time: about 17 hours over 7 sessions
- Errors hit: 21. Errors fixed: 21
- Mondays missed: 1
- Level: 2

## Next week

No new features. Before I build the next window, I'm drawing the map: what Ember OS looks like as a whole, and where the money dashboard fits in it.

Next Monday. On time.

*New entry every Monday. The fails count too.*
