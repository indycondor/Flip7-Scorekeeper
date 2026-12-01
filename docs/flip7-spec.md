# Flip 7 — spec

**Status:** Live (`flip7.html`, localStorage `flip7-score-pad.v1`)

## Game rules the pad follows
- **Highest total wins.** First to **200** triggers the end: when a completed round leaves anyone at 200+, the game ends and the highest total wins.
- **Tied at the top** after that round: no winner yet, play another round (toast: "Tied at N. Play another round.").
- A **Bust** scores 0 for the round.

## Flow
- **Round-based.** Players score in any order; there is no turn tracking. Player order is the order entered on setup (no reordering tools).
- Tap a player's tile to open the keypad and enter their round score.
- **Players still waiting stay at the top;** players with a score this round drop below (seat order within each group). Order resets each round. On the final screen, tiles sort by score.
- When everyone has a score, a **Complete round N** button appears at the top. Scores can still be fixed until it's tapped. Undo reopens a completed round.
- **Finished round:** once everyone has a score, a reminder appears above the tiles ("Round N is complete. Tap Complete round N before entering round N+1 scores.") and the tiles dim with "✓ Done +N" labels until Complete round is tapped.
- **Replacing a score:** opening a player who already has a score shows "Round N · already has X", a red "⚠ Replacing NAME's round N score of X" banner, and a red **Replace X** button instead of Save.

## Keypad
- Digits 0–9 (up to 3 digits), Clear, ⌫.
- **Bust (0)** button (any 0 counts as a bust), and **Add** (or a red **Replace X** when the player already has a score).
- Editing the current round shows **Remove this round's entry**.
- Keyboard: digits, Backspace, Enter, Escape.

## Tiles
- Total, placement badge and gap, progress bar toward 200, "N left" (or "200+").
- This round's entry: "+N", "Bust", or "Waiting".

## Not included
- Player reordering (order doesn't matter in Flip 7).
- Card-by-card adding (enter the round total).
