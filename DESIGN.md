# Design: Mano a mano

The game is a Spanish deck of cards on a blue table.

- **Table** `#0d4a94`, deep `#093871`, secondary text `#cfe2fb`.
- **Playing card** white, ink `#14213d`, frame `#1d5fb8`. Notches cut into the frame (the "pinta" of a Spanish deck) show the difficulty: one, two or three.
- **Yellow** `#f7be16`: on the table, only points and the main action. Inside the artwork it is just another card colour.
- **Red** `#cf2a2a`: card corner number, wrong answer and leaving. **Green** `#1b7f45`: correct answer. Right and wrong always carry an icon.
- **White** in the scoreboard and pickers: whatever is active.
- **Type:** Sansita 700 for titles, points and questions; Asap for everything else.
- **Artwork:** original SVGs, 3.5 stroke on a 120 grid, flat card colours (`docs/js/artwork.js`).
- **Pictures:** above the question, in a box of fixed height so the answers never move. The alt text never gives the answer away.
- **Sound:** the clip plays when the card opens. One button under the question plays it again or stops it, next to a progress bar. With the timer on, the length of the clip is added to the time.
- **Motion:** cards are revealed and the chosen one grows into the question. Nothing else, and it is off with reduced motion.
- **Favicon:** a white card with the dragon tree on the table blue (`docs/favicon.svg`; the `.ico` and `.png` are rendered from the same drawing).
