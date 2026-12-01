# Game specs

One spec per game: how it scores, how the score pad behaves, and any open questions. Update the spec in the same commit as any change to that game.

| Game | Page | Status |
|---|---|---|
| [Flip 7](flip7-spec.md) | `flip7.html` | Live |
| [Skyjo](skyjo-spec.md) | `skyjo.html` | Live |
| [Farkle](farkle-spec.md) | `farkle.html` | Live |
| [BET.](bet-spec.md) | `bet.html` | Live, marked Draft (cards and die values to confirm) |
| [Hues and Cues](hues-and-cues-spec.md) | — | Paused |
| [Quick Score](quick-score-spec.md) | `quickscore.html` | Live |

## Home screen (`index.html`)
- Logo card ("Avilez Game Tracker"), then one tile per game in order: Flip 7, Skyjo, Farkle, BET. (with a **Draft** label), Quick Score. Each tile has the game's icon (`icons.js`), a one-line description, and its status: "Start a new game", "Ready · N players", "Resume · Round N" or "Game over · Start a rematch" (Quick Score prefixes the game name).
- **Manage players:** lists every saved player name with games played and last played date; search when there are 6+; remove with Undo.
- Footer: "Version N · Updated DATE" and a **↻ Refresh** button that re-downloads the site past the phone's cache.
- Saving the site to a phone's home screen uses the logo icon, named "Game Tracker".

## Shared by every game page

These apply to every live game. Specs below only note where a game differs.

- **Setup:** add players (at least 2, no duplicate names). Typing a name suggests past players from the shared roster (`players.js`); tap to fill. Names are remembered when the game starts.
- **Top bar:** home button (app icon, back to the picker), round label and progress line, the **game's icon and name** at the top right (Quick Score shows the chosen game's name), then an action row: **Undo · Leaders · New game**.
- **Tiles:** one per player with total, placement badge (gold Lead, silver 2nd, bronze 3rd, gray outline 4th+) and points from the leader. Progress bar color matches placement (gold, silver, bronze; blue for 4th+). Ties share a place.
- **Leaders sheet:** every player ranked with place, total and gap from the leader, including scores entered this round.
- **Scores by round:** table of every round, tap any cell to fix it; total row.
- **Undo:** every score change, round completion and new game can be undone (last 60 steps; 80 in BET.).
- **New game menu:** Rematch with the same players, **Change players** (Flip 7, Skyjo, Farkle) or **Change players or rules** (BET., Quick Score), or Keep playing. BET. adds "Enter this round by hand…"; Quick Score adds Change dealer and End game now.
- **End of game:** winner banner with Rematch and Change players (or players or rules); tiles sorted by final standing.
- **Saved on this phone:** each game in its own localStorage key; the picker shows Start / Ready / Resume · Round N / Game over.
- **Screen stays awake** during a game where the browser supports it.
- **Light and dark mode,** phone-first at about 390px wide.
- **No double-tap zoom:** `touch-action: manipulation` in `shared.css` stops iPhone zooming when a key is tapped twice quickly; pinch zoom still works. Text inputs stay at 16px or larger so focusing them doesn't zoom either.
- **Tablets (900px wide and up, e.g. landscape iPad):** wider column (980px), roomier tiles, a short banner-style logo on the picker, and BET.'s bail bar matches the column. Phones and portrait tablets are unaffected.

## Ideas on standby
- **Prompt instead of overwriting a finished round (idea 5, Dec 1, 2026):** if everyone has a score and a player's tile is tapped, ask "Round N is complete. Start round N+1 with NAME's score?" with **Complete round N and enter NAME's score** (primary) or **Fix NAME's round N score**. On hold; the finished-round look and replace warning were built first.
