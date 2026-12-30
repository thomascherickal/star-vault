# STAR Vault

Keep your interview stories in STAR format and rehearse them against the clock. A free, offline, installable web app, and a companion to Chapter 8 of [RECRUITED](https://thomascherickal.com/recruited).

**Use it:** <https://thomascherickal.github.io/star-vault/>

![STAR Vault on a laptop, showing three sample stories](./docs/screenshots/desktop.webp)

## What it does

- Write stories with a live speaking-time estimate and a check that every result carries a number.
- Pin five proof stories, one per job requirement.
- Find the right story for any of 30 behavioural questions in two taps.
- Practise with a timer that stays correct when the phone locks.
- Print a crib sheet, copy a story, export and import your data.
- Six themes, keyboard friendly, from 360 pixels wide.

## Run it

No build step and no runtime dependency. You need Node 20 or newer for the development tools.

```bash
npm install
npm start
```

Then open the address it prints.

## Test it

```bash
npm test
```

This checks file lengths, runs the unit and integration tests with a 100% coverage gate, then the browser tests (desktop, phone and tablet). The browser tests use your installed Google Chrome. `npm run mutate` plants deliberate faults in the rules and checks that a test catches each one.

After changing any shipped file, run `npm run precache` so the offline copy is refreshed (the tests fail if you forget).

## Privacy promise

No accounts, no analytics, no cookies and no tracking. Your data is stored only in your browser. The AI assistant is optional: it works only with your own OpenRouter key, talks only to openrouter.ai, and only once you open it. Otherwise the app asks the network for nothing but its own files, and a strict Content Security Policy enforces it.

## Licence

MIT. Copyright Thomas Cherickal, The Digital Futurist: [thomascherickal.com](https://thomascherickal.com/), [thedigitalfuturist.com](https://thedigitalfuturist.com/), [thomascherickal.github.io](https://thomascherickal.github.io).

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
