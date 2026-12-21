# EcoSphere

A habit tracker for students. Logging eco-friendly actions grows a tree, earns coins and fills a virtual forest.

## Features

- 15 habits to log, a 5-stage growing tree, levels, coins and daily streaks
- Daily photo challenge, checked on the device (the photo is never uploaded)
- Eco facts and a 5-question daily quiz
- 4 mini-games: Recycle rush, Vampire power, Leaky pipes, Solar align
- Shop with 12 trees and 8 pets, 4 biomes and profile titles
- Shared student and school-league standings (needs Firebase, see below)

## Run it

Open `index.html` in a browser. There's no build step. Progress is saved in the browser's localStorage, so it stays on one device.


## Shared leaderboard (Firebase)

The standings use a free Firebase project. Until it's set up, the standings show only you.

1. Go to https://console.firebase.google.com and create a project (Google Analytics can be off).
2. **Build > Authentication > Get started > Sign-in method:** turn on **Anonymous**.
3. **Build > Firestore Database > Create database:** pick a location and start in production mode.
4. **Firestore > Rules:** paste in `firestore.rules` from this repo and publish.
5. **Project settings > Your apps:** add a Web app, then copy its `firebaseConfig` object.
6. In `index.html`, replace `const FIREBASE_CONFIG = null;` with that object.

The web config isn't a secret; the rules decide who can write. Each browser signs in anonymously and can only edit its own row. Points are reported by the browser, so a determined player could fake a score.
