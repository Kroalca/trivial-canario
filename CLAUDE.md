# Working on Mano a mano

What to know before changing this project. How to play, the question format and the commands are in `README.md`; the product rules are in `PRODUCT.md`; the visual rules are in `DESIGN.md`.

Talk to the user in Spanish. Code, file names, comments and docs are in English; only the text players see is in Spanish.

## Publishing

- Work goes straight to `main`, and GitHub Pages serves `main` / `docs`. **Every push publishes the site**, so commit and push only when asked.
- The repo and the site are public, even though the game is only for the family. Nothing private goes in, and no file that cannot be redistributed.

## What the questions should be like

- Ask things a Spaniard or Canarian of any age could know. Foreign is fine, obscure is not: the Premier League yes, the Swedish second division no.
- `canaries` is entirely Canarian and `spain` is national. Every other topic covers the whole world.
- `general-culture` and `history` have nothing about Spain or the Canary Islands.
- `cinema` is films and series. No TV programmes (quiz shows, talent shows).
- Sport is mostly football, plus well-known names from other sports.
- Say "papas", not "patatas", and use plain, short sentences.
- The fact shown at the end should add something, not repeat the answer.

## Adding questions

1. List the existing ones first (text and correct answer). There are well over a thousand and repeats are easy to miss.
2. Append to the end of a level. Ids are `topic-level-index`, and the saved game uses them to remember which questions have been seen. Moving or deleting a row shifts the ids after it.
3. Check names, dates and figures against a source before publishing. Wikipedia's API takes up to 50 titles per request.
4. Avoid facts that expire: current teams, records still being chased, "the latest". Write "ended his career as…" or give the year.
5. Avoid disputed claims and superlatives, or word them so they hold ("sobre el nivel del mar", "fuera del mar").
6. Make sure only one option is right, and that neither the question nor another option gives it away. For flags, never offer two that look the same (Chad and Romania, Indonesia and Monaco).
7. Run `npm test`. It checks the number of topics and the minimum per level, and that every photo and clip is both used and credited.

Adding a topic also touches `questions/index.js`, the name and drawing in `artwork.js`, the counts in `tests/game.test.js`, the description in `index.html`, and and the topics in `PRODUCT.md`. The card fan in `cards.css` spreads to fit any number of cards. Check it at 375, 820 and 1280 px once its opening animation has finished.

## Pictures and flags

- Photos come from Wikimedia Commons: WebP, at most 800 × 640, with author and licence in `docs/credits.html`. Look at each one: the file name may not match the picture, and signs or captions can give the answer away.
- Flags come from `flag-icons` (4x3 set). `flags.js` only needs the country code.
- Wikimedia answers 429 when asked too fast. Download one at a time, respect `Retry-After`, and use a generic User-Agent with no personal data.

## Music

- Clips by ear are only works and recordings that are free to publish.
- Famous commercial songs were studied and ruled out as audio. Deezer only allows its excerpts inside its own widget, which shows the title; Apple's previews are for promoting its store; Spotify no longer gives previews to new apps. Putting the songs in the repo would let anyone download them.
- So famous songs are asked about in text: who sings it, who wrote it, which film or album it is from.
- One idea was left open: letting the family load their own MP3s, kept on the device. The user preferred to leave it.

## Testing in the browser

- Browsers cache the ES modules. After a change, hard reload (Ctrl+Shift+R) or the old questions stay.
- Test on `http://127.0.0.1:5188`. The user plays on `http://localhost:5188`, which has separate storage, so their saved game is not touched. Clear only your own.
- The saved game is in `localStorage` under `mano-a-mano-v2`. Writing a `hand` of question ids there opens exactly the cards you want to see.
