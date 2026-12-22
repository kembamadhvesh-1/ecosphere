# EcoSphere

A habit tracker for students. Logging eco-friendly actions grows a tree, earns coins and fills a virtual forest.

## Features

- 15 habits to log (each counts up to 3 times a day, with undo), a 5-stage growing tree, levels, coins and daily streaks
- A 7-day points chart, 18 badges, a personal pledge, and an estimate of the water, CO₂ and plastic your habits saved
- Daily photo challenge, checked on the device by an image model (the photo is never uploaded)
- Eco facts with sources and a daily quiz: 5 of 20 questions, no repeats within 4 days
- 4 mini-games: Recycle rush, Vampire power, Leaky pipes, Solar align. The first 3 rounds of each pay every day.
- Shop with 12 trees and 8 pets, 4 biomes and profile titles
- 6 wild animals that move in as the forest gets bigger and more mixed
- Personal bests in every game, and a sourced fact for each
- A weekly report to print or save as a PDF, and a page for teachers (**About and for teachers** in the footer)
- `?example` at the end of the address opens an example forest after 60 days. It never touches the real save.
- Works offline, can be added to the Home Screen, and progress can be backed up to a file
- Shared student and school-league standings (needs Firebase, see below)

## Run it

There's no build step. Put the folder on any web host, or run `python3 -m http.server` in it and open http://localhost:8000. Opening `index.html` directly also works, but without the image model and offline mode.

Progress is saved in the browser's localStorage, so it stays on one device. To move it, open your profile and use **Download backup** and **Restore backup**. On an iPad, a Home Screen app keeps its own progress, separate from Safari, so restore a backup there after you add it.

## Files

- `index.html`: the whole app. `DAILY_LIMIT` sets how often a habit or game pays each day, and `treePay` how many coins a full tree pays.
- `photo-check/`: the image model, MobileNet v1 0.50 from TensorFlow.js (Apache 2.0), with weights compressed to 16 bits
- `fonts/`: Figtree and Pixelify Sans (SIL Open Font License), kept here so the app needs no other site
- `tests/`: browser tests, see `tests/README.md`
- `sw.js`, `manifest.webmanifest`, `icons/`: offline mode and Home Screen icon

## Shared leaderboard (Firebase)

The standings use a free Firebase project. Until it's set up, the standings show only you.

1. Go to https://console.firebase.google.com and create a project (Google Analytics can be off).
2. **Build > Authentication > Get started > Sign-in method:** turn on **Anonymous**.
3. **Build > Firestore Database > Create database:** pick a location and start in production mode.
4. **Firestore > Rules:** paste in `firestore.rules` from this repo and publish.
5. **Project settings > Your apps:** add a Web app, then copy its `firebaseConfig` object.
6. In `index.html`, replace `const FIREBASE_CONFIG = null;` with that object.

The web config isn't a secret; the rules decide who can write. Each browser signs in anonymously and can only edit its own row. Points are reported by the browser, so a determined player could fake a score.
