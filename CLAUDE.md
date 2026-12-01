# Game Night Score Pads

## Git workflow

Commit and push all changes directly to `main`. Don't use feature branches or open pull requests unless asked.

## Project

Plain HTML, CSS and JavaScript with no build step or dependencies, served by GitHub Pages from `main`. Keep every link relative.

- `index.html` is the game picker. Its `GAMES` list holds each game's name, icon, page, description and localStorage key, in display order (Quick Score last). Icons are original inline SVGs in `icons.js` (not publishers' logos), colored by `.gi-*` classes in `shared.css`. Every game page loads `icons.js` and shows its icon and name top right in the header (`<div class="game-mark" data-icon=… data-name=…>`); Quick Score updates the name to the chosen game. New game pages need both.
- Each game has its own page (`flip7.html`, `skyjo.html`, `farkle.html`, `bet.html`, `quickscore.html`) containing its rules and scoring logic. Flip 7 and Skyjo are round-based: everyone scores in any order, then Complete round. Farkle is turn-based: seat order, auto-advance, and a final round once someone reaches 10,000. After that win the banner offers to continue through round 27 (`ROUND_LIMIT`); then `state.extended` is set, there is no final round, and the game ends when round 27 is complete. A Farkle turn is stored as 0, the three-Farkle penalty as -1000, and a Scratch (rolled but under 500 before getting on the board) as "S", which counts as 0 and breaks a Farkle streak. BET. is a live heist tracker: tap each die face, the app keeps the shared pot, players bail by selecting tiles; 10 rounds, Vault Cards in `CARDS` (only 3 real cards known so far, plus "Another card"). See `docs/bet-spec.md`. Quick Score is the generic pad: presets (`PRESETS`) fill `state.settings` (name, style round|turn, wins high|low, goal score|rounds|none with `goalN`, neg, dealer, quick = up to 4 quick-add amounts); the keypad sums entries with "+ Add another"; round style works like Flip 7, turn style like Farkle. See `docs/quick-score-spec.md`.
- `players.js` is the shared player roster (localStorage `game-tracker-players.v1`, `[{name, last, count}]`, seeded from saved games on first run). Game pages call `PlayerBook.attach()` on each setup name input for type-ahead suggestions and `PlayerBook.remember(names)` on Start game; the picker's Manage players sheet lists and removes names. New game pages need `<script src="players.js"></script>` and both calls.
- Every game page has a Leaders button (`openLeaders()`, the `#lb` sheet) in the top bar's action row, ranking all players by total; Skyjo ranks lowest first. New games need it too.
- `shared.css` holds the styles every page uses. Game-only styles go in a `<style>` block on that game's page.
- `images/` holds the logo art for the picker header, the home-screen and browser icons, and `home-button.png` (the icon used as the home link on each game page). `manifest.webmanifest` plus the icon `<link>` tags in each page's `<head>` set the icon and name ("Game Tracker") when someone adds the site to their phone's home screen. New pages need the same head tags.
- `sounds/` holds audio clips (e.g. the Skyjo scream played by the SKYJO! button on `skyjo.html`).
- Each game saves `{state, undoStack, over}` to its own localStorage key (`flip7-score-pad.v1`, `skyjo-score-pad.v1`, `farkle-score-pad.v1`, `bet-score-pad.v1`, `quickscore-score-pad.v1`). The picker reads `state` and `over` to show Resume or Game over, prefixed with `state.settings.name` when a game has one (Quick Score). Never rename an existing key, or saved games are lost.
- Colors are CSS variables on `:root` in `shared.css`. Any new color needs a light value plus dark values in both the `prefers-color-scheme: dark` block and the `[data-theme="dark"]` block.
- It's a phone-first layout, so check changes at about 390px wide in both light and dark mode. A `@media (min-width:900px)` block at the end of `shared.css` widens the layout for landscape tablets; phones and portrait tablets don't use it.

## Specs

`docs/` has one spec per game (`flip7-spec.md`, `skyjo-spec.md`, `farkle-spec.md`, plus drafts and paused ideas), indexed in `docs/README.md`. When you change a game, update its spec in the same commit. New games start as a draft spec there before any code.

## Version line

`index.html` has `VERSION = {n, date}`, shown in the picker footer next to a Refresh button. Bump `n` by one and set `date` to today with every push, so phones can tell whether they have the latest copy. If you add a page or shared file, also add it to `FILES` (the list Refresh re-downloads).

## Adding a game

1. Copy the game page closest in scoring style: `flip7.html` for highest-wins rounds, `skyjo.html` for lowest-wins with negative scores, `farkle.html` for turn-by-turn play.
2. Change its title, rules text, `TARGET`, and give it a new `KEY`.
3. Add an entry to `GAMES` in `index.html`.
