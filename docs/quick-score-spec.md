# Quick Score — spec

**Status:** Live.
**Page / storage:** `quickscore.html`, localStorage `quickscore-score-pad.v1`.

A score pad for any game, set up on the start screen. One tile on the picker covers both round-based games (Rummy, Hearts) and turn-based ones (Scrabble), using a **Play style** setting. Presets fill in the settings for common games.

## Start screen

### Players
- Entered in **seating order**, with the ⠿ drag, ↑/↓ arrows and **Shuffle order** tools from Farkle. Past players are suggested as you type (`players.js`).

### Settings
1. **Preset:** Rummy 500, Gin Rummy, Hearts, Golf, Uno, Scrabble, or **Custom**. Picking one fills in every setting below; any of them can still be changed.
2. **Game name** (optional), e.g. "Rummy 500". Shown on the picker tile ("Rummy 500 · Resume · Round 6") and the game screen. Defaults to the preset's name, or "Quick Score" for Custom.
3. **Play style**
   - **By round** (default): scores are entered after each round, in any order.
   - **Turn by turn:** players go in seat order and the app moves to the next player automatically.
4. **Who wins:** **Highest** or **Lowest** total.
5. **Goal** (exactly one):
   - **Score:** the game ends when a completed round leaves anyone at or past the number.
   - **Rounds:** the game ends after that many rounds.
   - **No limit:** play until you end it from the menu.
6. **Negative scores:** allowed or not. When allowed, the keypad has a **± Negative** key.
7. **Dealer marker:** on or off.

### Presets

| Preset | Who wins | Goal | Play style | Negatives | Dealer |
|---|---|---|---|---|---|
| **Rummy 500** | Highest | Score 500 | By round | Allowed | On |
| **Gin Rummy** | Highest | Score 100 | By round | Not allowed | On |
| **Hearts** | Lowest | Score 100 (ends when anyone reaches it) | By round | Not allowed | On |
| **Golf** (card game) | Lowest | 9 rounds | By round | Allowed | On |
| **Uno** | Highest | Score 500 | By round | Not allowed | On |
| **Scrabble** | Highest | No limit | Turn by turn | Allowed | Off |
| **Custom** | Highest | Score 100 | By round | Allowed | Off |

## Playing

### By round (like Flip 7 and Skyjo)
- Tap a player's tile to enter their round score. Players still waiting stay at the top; scored players drop below.
- When everyone has a score, **Complete round N** appears at the top. Scores can be fixed until it's tapped.
- **Finished round:** once everyone has a score, a reminder appears above the tiles ("Round N is complete. Tap Complete round N before entering round N+1 scores.") and the tiles dim with "✓ Done +N" labels until Complete round is tapped.
- **Replacing a score:** opening a player who already has a score shows "Round N · already has X", a red "⚠ Replacing NAME's round N score of X" banner, and a red **Replace X** button instead of Save.
- The replace warning also applies in Turn by turn when fixing a score from the table.

### Turn by turn (like Farkle)
- The player whose turn it is gets a highlighted tile and a pinned **Enter [name]'s score** button. After each entry, play moves to the next player in seat order. A round is one pass around the table.
- With the dealer marker on, each round starts with the player after the dealer; otherwise with the first player in seating order.
- Tapping another player's tile says whose turn it is. Past scores are fixed in the scores table.

### Keypad
- Digits (up to 5), Clear, ⌫, **± Negative** (if allowed), **+ Add another**, **Add** / **Replace**.
- **No points (0)** button: records 0 in one tap (and passes the turn in Turn by turn). Also replaces an existing score with 0.
- **Adding up a score:** type a number, tap **+ Add another** (or press +), type the next; the big number is the running total and the line under it shows the pieces ("15 + 20 + 10 − 3"). **Add 42** commits the total and, in Turn by turn, passes to the next player. Typing one number and tapping Add works as before.
- **Quick-add buttons** (optional start-screen setting): up to 4 amounts, e.g. "5, 10, 25, 50", shown as +5 / +10 … above the digits; each tap adds that amount to the running total. Empty by default for every preset.
- When replacing an existing score, the keypad starts from the old value, so **+ Add another** adds to it.
- In By round, editing the current round shows **Remove this round's entry**.

### Dealer marker
- A round **D** badge next to the dealer's name. Round 1: the first player in seating order. Each new round it moves to the next player.
- **Change dealer** (from the New game menu) picks a different player if the table started elsewhere.

### Ending
- **Score goal:** checked when a round is completed. If anyone is at or past the goal, the game ends and the highest or lowest total wins, per the setting. In Turn by turn, the round in progress is finished first, so everyone has the same number of turns.
- **Rounds goal:** the game ends when the last round is completed. The round label reads "Round N of X".
- **No limit:** the game continues until **End game now** in the New game menu.
- **End game now** is in the New game menu for every goal, behind a confirmation.
- **Ties:** shared win.

### Tiles and standings
- Total, placement badge and gap from the leader (gold, silver, bronze, gray), bar colors by placement. For **Lowest wins**, the lowest total leads and gaps show as "+N".
- Progress bar: toward the score goal if there is one; otherwise relative to the leader.
- Right side of the tile: with a score goal, "N to go" (highest wins) or "N to 100" (lowest wins), and "500+" once the goal is reached; nothing for Rounds or No limit.

### Shared with every game
Leaders sheet, scores-by-round table with tap-to-fix, Undo, Rematch (same players and settings), **Change players or rules** (back to the start screen), the picker tile with Resume / Game over, tablet layout, light and dark mode.

## Decisions (Nov 30, 2026)
- **One Quick Score tile** with a Play style setting, instead of separate round-based and turn-based tiles. Presets set the style.
- **Goal** is one of Score, Rounds, or No limit (No limit added for games like Scrabble).
- **Presets:** Rummy 500, Gin Rummy, Hearts, Golf, Uno, Scrabble, Custom.
- **Dealer marker** included, rotating each round.
- **Ties** share the win.

## Built details (Nov 30, 2026)
- Editing any setting after picking a preset un-highlights the preset (the values stay).
- In Turn by turn, the pinned button reads **Enter [name]'s score**; fixing a past score from the table never moves the turn.
- **End game now** keeps any scores already entered for the unfinished round as a partial round.
- The picker tile and the game screen show the game name (e.g. "Rummy 500 · Resume · Round 3"); the browser tab reads "Rummy 500 · Quick Score".
- The dealer is shown as a round **D** badge next to the player's name. **Change dealer** is in the New game menu when the marker is on.

## Not in this version
- **Saved custom setups** (e.g. remembering your own house rules under a name). Could be added later.
- **Teams** (e.g. Spades, Canasta, partner Rummy).
- **Per-game scoring helpers** (e.g. Uno card values, Hearts "shooting the moon").
