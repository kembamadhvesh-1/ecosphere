# EcoSphere

A habit tracker for students. Logging eco-friendly actions grows a tree, earns coins and fills a virtual forest.

## Features

- A 4-step tutorial on the first visit, with a Skip button. **Replay tutorial** on the Progress page opens it again.
- Four pages: Today (your tree and habits), Forest, Games and Progress. Each has its own address, such as `#forest`. Buttons with nothing to act on yet stay hidden until the first habit is logged.
- Pip, a golden seed that grows into the tree and feels something about it: cheers for a habit, worries when a streak is about to end in the evening, is sad after a missed day and dozes off after a long break. The words never blame anyone
- Big celebrations for a full tree, a 7-day streak, a weekly goal, a finished project and a perfect quiz. A tap ends one
- 15 habits to log (each counts up to 3 times a day, with undo), 5 stages from seed to full tree, levels, coins and daily streaks (from 7 days on, one missed day a week is forgiven). A line above the habits says what's next, such as the streak bonus or an eco day tomorrow
- Up to 4 habits of your own (5 points each), favorites that come first (later on, the app offers to pick the ones you log most), and **Log yesterday** for a day you forgot, which also repairs the streak
- A weekly goal: one habit on 2 to 7 days, for 5 coins
- A points chart for the last 7 days or 8 weeks, 26 badges, a personal pledge, and an estimate of the water, CO₂ and plastic your habits saved
- A short summary of what the log shows, such as what went up and which weekday is busiest
- A calendar of the past 400 days with a note for each day, which also goes on the weekly report
- A daily reminder through Google, Apple or Outlook Calendar
- **Save picture** makes an image of the forest to share, without a name on it
- 12 rotating daily photo challenges, checked on the device by an image model (the photo is never uploaded)
- 35 eco facts with sources and a daily quiz: 5 of 45 questions, no repeats within 9 days
- Quiz practice with spaced repetition: missed questions come back sooner, and one counts as learned once it's been right on two different days
- 7 mini-games: Pip's Seed Glide (dodge smog, land on good soil), Pollinator Path (draw a bee's route), Recycle rush (32 items, 4 bins), Vampire power, Leaky pipes, Solar align, Footprint face-off. The first 3 rounds of each pay every day.
- 16 eco days (World Water Day, Earth Day, Arbor Day and more) on the calendar, with 3 extra coins for a matching habit
- 6 home projects, such as a leak hunt and an energy check: 5 steps each, a note on what you found, 30 points and 10 coins
- Habit finder: 7 questions that pick 3 habits with the most room to change
- A picture of any month or a whole year to save or share (notes are left out)
- A shower timer that chimes with a minute left and can log the habit when you beat your goal
- Sounds, off until they're turned on in the profile
- Shop with 12 trees, 8 pets and 8 extras for looks (pond, bench, wind turbine and more), 4 biomes and profile titles
- A food web: 16 animals across the 4 biomes that come for what was planted (oaks for a blue jay, spruces for a crossbill). One visits on each day with a habit, and after 3 to 5 visits it stays. Hunters come last, once their prey lives there
- 6 more wild animals that move in as the forest gets bigger and more mixed
- A field guide to all 42 trees, pets and wild animals: each one found opens a real fact with its source
- Personal bests in every game, and a sourced fact for each
- A weekly report to print or save as a PDF, and a page for teachers (**About and for teachers** in the footer)
- A class code with a week's totals, which a student can send to a teacher, and a class board (under **About and for teachers**) that adds the codes up. No accounts, and the board stays in the teacher's browser. Codes catch typos but not made-up numbers.
- `?example` at the end of the address opens an example forest after 60 days. It never touches the real save.
- Works offline, can be added to the Home Screen, and progress can be backed up to a file
- Shared student and school-league standings (needs Firebase, see below)

## Run it

There's no build step. Put the folder on any web host, or run `python3 -m http.server` in it and open http://localhost:8000. Opening `index.html` directly also works, but without the image model and offline mode.

Works in Chrome 88 (January 2021) and newer. On iPads it should work from iPadOS 15.4, but that hasn't been tried on a real one. Older browsers show a message instead of a broken page. High contrast mode in Windows works too.

Progress is saved in the browser's localStorage, so it stays on one device. To move it, open your profile and use **Download backup** and **Restore backup**. On an iPad, a Home Screen app keeps its own progress, separate from Safari, so restore a backup there after you add it.

Safari can delete a site's saved data after 7 days of use without a visit to that site, though not a Home Screen app's. So after 5 active days the app asks once a month for a backup. It also keeps a spare copy from the last time it opened, for when the save is damaged, and restoring a backup can be undone from the profile for 30 days.

## Try it on an iPad

These are the things only a real iPad can show:

1. Open the site in Safari, log a habit, then use **Share > Add to Home Screen**. The Home Screen app starts with its own empty forest, so move progress over with a backup.
2. Open **Add photo proof**. It should offer the camera and the photo library.
3. Turn on Airplane Mode and open the app again. It should still load.
4. Play Pip's Seed Glide, Pollinator Path, Solar align and Vampire power with your fingers, and turn the iPad during a round.
5. Open **Shower timer**, set 3 minutes and let it run out. You should hear both chimes, and the screen should stay on.
6. On the Forest page, **Save picture** should open the share sheet. On Progress, **Daily reminder > Apple or Outlook** should offer to add an event.
7. Try dark mode, and **Print report** on the Progress page.

## Files

- `index.html`: the pages and their styles
- `app.js`: everything the app does. Pip is drawn by `pip()`, `moods` holds the faces, and `pipNow()` picks what Pip feels and says. `DAILY_LIMIT` sets how often a habit or game pays each day, and `treePay` how many coins a full tree pays.
- `photo-check/`: the image model, MobileNet v1 0.50 from TensorFlow.js (Apache 2.0), with weights compressed to 16 bits
- `fonts/`: Figtree and Gabarito (SIL Open Font License), kept here so the app needs no other site
- `tests/`: browser tests, see `tests/README.md`
- `check.js`: shows a message in browsers that are too old
- `render.yaml`: security headers for Render
- `sw.js`, `manifest.webmanifest`, `icons/`: offline mode and Home Screen icon

## Security

- **Only this site's code runs.** The Content-Security-Policy at the top of `index.html` blocks any other script. Keep scripts in files, because `<script>` code and `onclick=""` written in the page won't run. A new outside service has to be added to that list first.
- **No secrets.** There are no passwords, API keys or accounts to steal, and photos stay on the device.
- **Nothing typed is trusted.** `clean()` in `app.js` checks every save and backup, and `esc()` makes text safe before it's put on the page. Use `esc()` for any new text that a person typed.
- **The leaderboard is locked down by `firestore.rules`.** Each browser can only write its own row, with allowed names and values, at most once every 5 seconds.
- **Headers** that stop other sites from framing EcoSphere and force HTTPS are in `render.yaml`. They need a Render Blueprint linked to this repo.
- **Only students 13 or older can join the leaderboard.** Joining asks for a birth month and year first. The answer stays in the browser: it isn't sent to Firebase or put in backups, and someone too young can't answer again. Students under 13 can still look at the standings. Like any age question, it trusts the answer, so also check your school's rules and the US children's privacy law (COPPA) before turning the leaderboard on.

## Shared leaderboard (Firebase)

The standings use a free Firebase project. Until it's set up, the standings show only you.

1. Go to https://console.firebase.google.com and create a project (Google Analytics can be off).
2. **Build > Authentication > Get started > Sign-in method:** turn on **Anonymous**.
3. **Build > Firestore Database > Create database:** pick a location and start in production mode.
4. **Firestore > Rules:** paste in `firestore.rules` from this repo and publish.
5. **Project settings > Your apps:** add a Web app, then copy its `firebaseConfig` object.
6. In `app.js`, replace `null` in `const FIREBASE_CONFIG = null;` with that object, the part from `{` to `}`.

That's all. The rules and the whole flow (sign in, save, live updates, turning sharing off) were tested against Firebase's own emulator.

The web config isn't a secret; the rules decide who can write. Each browser signs in anonymously and can only edit its own row. Nobody is listed until they press **Join the leaderboard** in their profile and pass the age question (13 or older, `AGE` in `app.js`), and unticking the box deletes their entry. Restoring a backup on another device doesn't join again, so untick it on the old device first if you're moving. Others see a made-up nickname such as "Mossy Otter 42", never the display name or pledge, and the rules refuse any other kind of name. A league name is typed by students, so it only shows to others once 3 of its members have joined; you can delete a bad entry under **Firestore > Data > players**. The list shows the top 300, and league totals count those 300. Points are reported by the browser, so a determined player could fake a score.
