# Mano a mano

A web trivia game for families, for 2 to 6 teams, with a Canary Islands flavour. The game itself is in Spanish; the code and docs are in English.

**Play:** https://kroalca.github.io/trivial-canario/

## How to play

1. Enter the team names and deal.
2. Each turn deals three cards: easy (10 points), medium (20) and hard (30).
3. If the team misses, the next team can steal for half the points.
4. The last round is worth double. The highest score wins.

The game is saved on the device in case it has to be left halfway.

## Changing or adding questions

They live in `docs/js/questions/`, one file per topic. Each row is:

```js
['¿Pregunta?', ['Correcta', 'Falsa', 'Falsa', 'Falsa'], 'Dato que se enseña al final.'],
```

A fourth item adds a picture, as a path inside `docs/images/`: `'photos/teide.webp'`. Use only freely licensed photos, credit each one in `docs/credits.html`, and check that nothing in the picture gives the answer away. Flags live in `flags.js` and only need the country code.

In `music.js`, `listen('fur-elise', ...)` adds a question to guess by ear, with the clip `docs/audio/fur-elise.mp3`. Clips last 18 seconds at most. Both the work and the recording must be free to publish, so there are no commercial songs: music services do not allow their previews in a public game. Credit each clip in `docs/credits.html`.

Keep at least 10 per topic and level, and add new ones at the end of their list: saved ids depend on the position.

## Development

No dependencies and no build step. The site is the `docs/` folder.

```bash
python3 -m http.server 5188 --directory docs
```

```bash
npm test
```

All code, file names, comments and docs are in English. Only the text players see is in Spanish.

Photos and recordings: Wikimedia Commons, credited in `docs/credits.html`. Flags: flag-icons (MIT).

Fonts: Sansita and Asap, by Omnibus-Type (SIL Open Font License).
