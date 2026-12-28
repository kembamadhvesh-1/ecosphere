# Tests

These open the app in Chromium and check habits, undo, your own habits, favorites, logging yesterday, levels, old and damaged saves, midnight, time zones, fast taps, the weekly goal, what the log shows, the calendar and its notes, the reminder, class codes and the class board, the forest picture, the shower timer, the habit finder, home projects, eco days, month and year pictures, extras, sounds, coming back after a break, Pip's moods and the celebrations, the quiz and its practice mode, daily challenges, shop, backups, wildlife, the field guide, all 5 games, offline mode, updates, attack attempts, the tutorial, the leaderboard and its age question (with a stand-in for Firebase), keyboard-only play, the four pages and their links, accessibility and screen widths from 320 to 1440 px.

```
cd tests
npm install
npx playwright install chromium
npm test
```

Run only some of them with their names: `node app.mjs habits,shop`.

The photo check test is skipped unless `PHOTOS` points to a folder with the 1,000 images from https://github.com/EliSchwartz/imagenet-sample-images. They aren't in this repo because of their size.
