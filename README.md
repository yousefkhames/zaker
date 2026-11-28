<p align="center"><img src="icon.svg" width="96" alt="Zaker logo"></p>

<h1 align="center">Zaker ذاكر</h1>

<p align="center"><b>Spaced-repetition flashcards that work fully offline. Arabic first, RTL done properly.</b><br>
فلاش كاردز بالتكرار المتباعد، تشتغل بدون إنترنت، وبواجهة عربية من اليمين لليسار.</p>

<p align="center"><a href="https://yousefkhames.github.io/zaker/"><b>Open the live demo</b></a> · MIT licensed · no accounts, no server, no tracking</p>

<p align="center">
<img src="docs/shots/home.png" width="19%" alt="Home">
<img src="docs/shots/study-back.png" width="19%" alt="Study">
<img src="docs/shots/import.png" width="19%" alt="Import from text">
<img src="docs/shots/stats.png" width="19%" alt="Stats">
<img src="docs/shots/home-en-dark.png" width="19%" alt="English, dark theme">
</p>

## Screenshots

Captured from the live site (https://yousefkhames.github.io/zaker/).

<p>
  <img src="docs/screenshots/live-desktop.png" alt="zaker desktop view" width="640">
  <img src="docs/screenshots/live-mobile.png" alt="zaker mobile view" width="200">
</p>

## Why

Most flashcard apps need an account, an internet connection, or both, and treat Arabic as an afterthought. Zaker is one static page. Paste a list, study it daily, and it schedules every card for you. Nothing leaves your device.

## Features

- **Spaced repetition.** Four ratings (again, hard, good, easy), learning steps of 1 and 10 minutes, then growing day intervals with a per-card ease factor (an SM-2 style scheduler). Each button shows the next interval.
- **Import from text.** One card per line. Separators are detected automatically: Tab, `;`, `|`, `::`, ` - `, comma, Arabic comma. CSV quoting works. `#` lines are comments. Live preview, duplicate detection (diacritics ignored), and `.txt`/`.csv` file import.
- **Export** a deck back to the same text format, **back up** everything as JSON and **restore** it.
- **Reverse direction** per deck (see the answer first), handy for vocabulary.
- **Daily new-card limit**, undo for the last 50 answers, keyboard shortcuts (Space, 1 to 4, Z, Esc).
- **Stats.** Streak, retention, 14-day activity, card maturity, 7-day forecast.
- **Arabic and English**, full RTL/LTR switching, Arabic-Indic digits in Arabic mode, light and dark themes, mobile first.
- **Offline.** A service worker caches the app after the first visit. Installable as a PWA.
- Card text is always escaped, so pasted HTML cannot run.

## Tech

Plain HTML, CSS and JavaScript. No framework, no build step, no network calls, no web fonts. Data is in `localStorage`.

- `core.js`: scheduler, import parser, stats (pure functions, unit tested in Node)
- `app.js`: UI and routing
- `sw.js`: offline cache

## Run and test

```bash
python3 -m http.server 8123          # or any static server
npm test                             # 14 unit tests (scheduler, parser, stats)
npm i && npm run e2e                 # real-browser click-through, 36 checks (needs Chrome at /usr/bin/google-chrome)
```

## Honest limits

- GitHub Pages is a demo host. For real use, copy the files to any static host or open `index.html` locally.
- Data lives in one browser on one device. There is no sync. Clearing site data erases it, so use Backup regularly.
- The scheduler is SM-2 style, not Anki's exact algorithm or FSRS. Intervals will differ from Anki's.
- Plain text cards only: no images, audio or rich formatting yet. Cards are two-sided; reverse is a per-deck switch, not separate cards with their own schedule.
- Day boundaries follow the device clock at local midnight.
- The e2e test targets Chrome on Linux and uses `puppeteer-core`.

## License

MIT. See [LICENSE](LICENSE).


## Demo / portfolio project

Static GitHub Pages site. Data stays in your browser. Sample data is fictional and results are not professional, legal, medical or financial advice.

By Yousef Khames · من تطوير يوسف خميس
