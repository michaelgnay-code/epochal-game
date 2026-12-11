# Epochal

A daily sports-history timeline game. Each puzzle is anchored on a major US/world history event (the anchor's date is hidden until the end). Seven sports moments from within 10 years either side arrive one at a time, and the player places each one on a timeline around the anchor.

Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies, no framework, no backend.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## How the game plays

1. A home screen explains the rules.
2. For each of the 7 events the player picks **Before** or **After** the anchor (nothing is preselected), then taps (or drags the card to) the **exact spot** among the cards already placed on that side, and may type a **year** guess.
3. After locking in, only the before/after result is shown (1 point). The card then slides to its true place.
4. **Spot** and **year** bonuses (1 point each, per event) stay sealed and are all scored and awarded on the final screen. A spot bonus requires the correct side. Max score is 21 (the game never displays "out of 21" on the results screen).
5. The final screen shows the score, the anchor date, the true timeline and one rank band only (the band the player landed in).

Ranks (by total points): 0-3 Time-Zone Tourist, 4-7 Trivia Night Regular, 8-11 Sports Bar Historian, 12-15 Hall of Fame Voter, 16-20 Chief Archivist, 21 Living Almanac. They live in the `RANKS` array in `js/game.js`.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Page shell. Loads the font, the CSS and the three scripts (in this order). |
| `css/epochal.css` | All styles, plus the animated anchor-scene CSS at the bottom. |
| `js/data.js` | **Content.** `E` = every sports event; `PUZZLES` = the 10 puzzles (anchor + 7 event keys). |
| `js/scenes.js` | The animated SVG scene for each anchor (`SCENES`). |
| `js/game.js` | Game state, scoring, rendering, drag handling, local storage. |
| `scripts/validate-data.js` | Checks `data.js` against the puzzle rules. Run `node scripts/validate-data.js`. |

Scripts are classic (non-module) scripts sharing globals, so the game also works from `file://`.

## Adding or changing puzzles

Edit `js/data.js`, then run `node scripts/validate-data.js`. Rules the validator enforces:

- exactly 7 events per puzzle;
- at least 2 events on each side of the anchor (4/3, 3/4, 5/2 and 2/5 splits all work);
- every event within 10 years of the anchor, and no event on the anchor's exact date;
- no two events in one puzzle sharing a date (order would be ambiguous);
- dates are ISO `YYYY-MM-DD`.

An event looks like `key:{t:"Title",tag:"MLB",d:"1961-10-01",s:"One-sentence context with full team names."}`. `tag` picks the emoji icon (see `ICONS` in `js/game.js`). A puzzle looks like `{scene:"moon", anchor:{short, name, date, blurb}, events:[keys...]}`; `scene` must be a key of `SCENES`. A new anchor needs a new scene function in `js/scenes.js` (and any new `@keyframes` in the CSS must have names unique across the file, since the scene animations and UI share one namespace).

## Integrating into the Gameday Games site

Things to decide or change when embedding:

- **Daily puzzle selection.** `todayIndex()` in `js/game.js` picks the puzzle from the date: days since 2026-01-01, modulo the number of puzzles (so 10 puzzles repeat every 10 days). To drive it from your CMS or backend, replace that function or call `newGame(i); render();` yourself.
- **Persistence.** Progress and results are saved in `localStorage` under keys starting `epochal.rounds.v3.<puzzleIndex>`, wrapped in try/catch so the game still plays if storage is blocked. If puzzles get reordered, results are keyed by index, so bump the `KEY` version or move to ids. For accounts/leaderboards, hook `save()` and the final-screen code (`renderFinal`).
- **Puzzle picker.** The header has a `<select id="pick">` that lets players replay any puzzle. Remove it (and `refreshPicker`) if the site should only serve the day's puzzle.
- **Global styles.** The CSS styles `body`, `h1`, `select`, `button`, `input` and uses very generic class names (`.btn`, `.card`, `.node`, `.rail`, `.hero`...). The quickest safe embed is an `<iframe src="/games/epochal/">`. Embedding inline would need the CSS scoped under a wrapper class and the body background moved.
- **Fonts.** Barlow Condensed, Barlow and IBM Plex Mono load from Google Fonts in `index.html`. Self-host them if the site has a CSP or privacy policy against third-party requests.
- **Motion.** `prefers-reduced-motion` is respected (animations are disabled and the reveal timings shorten).
- **Mobile.** Built mobile-first (narrow phones down to ~290px wide). Drag-and-drop uses pointer events with the card's grip as the touch handle; every action also has a tap alternative. Touch dragging was only tested with a mouse, so please try it on a real phone.

## Content caveat

The event descriptions and dates in `js/data.js` were written for a prototype. Please have someone fact-check them (teams, venues, scores and exact dates) before launch.
