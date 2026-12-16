# RecycleKit — Sort It Right, In Three Seconds

A single-file web app that answers the daily Indian household question:
which bin does this go in? Wet, Dry, Hazardous, E-waste or Reject —
explained in plain language, with a game that trains the whole house.

**Live:** https://abhiramunni.github.io/recyclekit/

## What it does

- **The Sort Line** — 12 everyday items arrive on an animated conveyor
  belt; tap the right bin. Streak bonuses, explanations after every
  answer, saved best score. No timer, so kids and parents can play.
- **Item Lookup** — search 36 household items (banana peel to laptop
  battery) with the correct bin and the one prep step that matters:
  rinse, wrap, or hand over separately. Filter by bin.
- **Home Audit** — a 10-point checklist (labelled bins, hazardous box,
  e-waste corner, rinsing habit...) with a live score, a plain-words
  verdict and your next easiest win. Copyable summary.
- **Compost Planner** — household size, cooking level and space in;
  daily wet-waste estimate, suggested bin size, browns per week and
  time to first compost out.
- **7-Day Challenge** — one small sorting habit a day, ticked off and
  saved on-device.
- **Guides** — 8 plain-language notes: greasy pizza boxes, batteries
  and bulbs, sanitary waste done respectfully, broken glass, plastic
  codes, e-waste drop-offs, smelly compost, and why bin colours vary
  by city.

## Design

Warm editorial palette (ivory paper, espresso ink, bronze/gold/
terracotta/sage), Fraunces + Inter, cinematic tap-to-skip intro (quick
on return visits), 3-step onboarding coach, AI-generated kitchen
photography with slow Ken Burns drift, conveyor-belt sorting-floor
layout.

## Tech

One self-contained `index.html` (plus two photos). No backend, no
signup. All data lives in `localStorage` on your device.

## QA

`qa-test.js` — 101 headless jsdom assertions covering a perfect
12-round game (score 210), wrong-answer and double-answer handling,
lookup search and all five bin filters, audit scoring, challenge
persistence, compost maths, copy fallback and two-tap erase. All
passing; `node --check` clean; zero uncaught JS errors.

## Licence

MIT — see `LICENSE`.
