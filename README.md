# STAR Vault

Keep your interview stories in STAR format and rehearse them against the clock. A free, offline, installable web app, and a companion to Chapter 8 of [RECRUITED](https://thomascherickal.com/recruited).

**Use it:** <https://thomascherickal.github.io/star-vault/>

![STAR Vault on a laptop, showing three sample stories](./docs/screenshots/desktop.webp)

## What it does

STAR Vault is for job hunters who know their work but freeze at "Tell me about a time when...". Keep each story as Situation, Task, Action and Result, then rehearse it against the clock. It is the companion to Chapter 8 of [RECRUITED](https://thomascherickal.com/recruited).

- Write stories with autosave, a live speaking-time estimate (Comfortable, Tight or Too long) and a check that every Result carries a number.
- Pin My Five: five proof stories, each mapped to a different job requirement.
- Find the right story for any of 30 behavioural questions in two taps.
- Practise with a countdown timer, marks at 1:45 and 2:00, a rating and your last ten times.
- Print a story or a one-page crib sheet, or copy a story as plain text.

## How to use it

Choose "Try sample data" to look around, or write your first story. Add the requirement it proves and a few tags, pin your best five, then open Questions and rehearse aloud. Sample stories are marked and can be removed in one step.

## Privacy and offline

Your data stays in your browser on your device. There is no sign-in, no analytics and no cookies. Export a JSON backup from "Your data" and import it later, to merge or replace. After one visit the app works offline.

## Themes

Dark, Light, Playful, Professional, Artistic and Techno. Professional is the default.

## Optional AI assistant

It works only with your own OpenRouter API key, never a subscription. Nothing leaves the browser until you use it, and then it talks only to openrouter.ai.

## Install

- Chrome or Edge: choose Install app.
- Android: browser menu, then Install app.
- iPhone and iPad: Share, then Add to Home Screen.

## Tech stack

Plain JavaScript modules with no build step and no runtime dependency. Data is kept in IndexedDB, and a service worker provides offline use.

## Run and test

Needs Node 20 or newer.

```bash
npm install
npm start
npm test
```

`npm test` checks file lengths, runs unit tests with a 100% coverage gate, then browser tests in your installed Google Chrome. `npm run mutate` plants faults in the rules to check the tests catch them. After changing any shipped file, run `npm run precache` to refresh the offline copy.

## Licence

MIT. Copyright Thomas Cherickal, The Digital Futurist: [thomascherickal.com](https://thomascherickal.com/), [thedigitalfuturist.com](https://thedigitalfuturist.com/), [thomascherickal.github.io](https://thomascherickal.github.io).

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
