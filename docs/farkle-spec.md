# Farkle — spec

**Status:** Live (`farkle.html`, localStorage `farkle-score-pad.v1`)

## Game rules the pad follows
- **Highest total wins.** Goal: **10,000**.
- **Opening minimum:** a player's first score must be at least **500**. If they enter less, the keypad warns and the button becomes "Add anyway".
- **Scratch:** a player not yet on the board who rolls but stops short of 500. Scores 0, shown as **S**, and does **not** count as a Farkle (it breaks a Farkle streak).
- **Farkle:** no scoring dice; the turn scores 0, shown as **F**.
- **Three Farkles in a row = −1,000.** Applied automatically on the third; the button reads "Farkle (−1,000)".
- **Final round:** when someone reaches 10,000, everyone else gets exactly one last turn, then the highest total wins. Ties share the win.
- **Continue through 27 rounds:** after a 10,000 win (if before round 27), the banner asks "Continue through 27 rounds?". If yes, play resumes with the next player, the label shows "Round N of 27", there's no second final round, and the game ends when round 27 is complete. The banner then also names who reached 10,000 first.

## Flow
- **Turn-based in seat order.** The rolling player's tile is highlighted ("Rolling"), and a pinned **Enter [name]'s score** button opens the keypad. After each entry, play passes to the next player automatically. A round is one pass around the table.
- Tapping another player's tile explains whose turn it is. Past scores are fixed in the scores table.
- Tiles stay in seat order.

## Setup
- Players in turn order. Reorder by **⠿ drag** (grip plus seat number), **↑/↓ arrows**, or **Shuffle order** (toast says who goes first).

## Keypad
- Quick add: **+50, +100, +500, +1000** (each tap adds).
- Digits 0–9 (up to 5 digits), Clear, ⌫.
- **Farkle** button; **Scratch** button (for players not on the board yet, and whenever a past score is being fixed); **Add** (or **Save** when fixing a past score; **Add anyway** under the opening minimum).
- **Fart sound** on the Farkle button: synthesized with Web Audio, slightly different every time, longer for the −1,000 penalty.

## Tiles
- Total, badge and gap, progress bar toward 10,000.
- Right side: "N Farkles in a row" in red, "Needs 500 to start", or "N to go" / "10,000+".
- This turn: "+N", "Farkle", "Scratch", "−1,000", "Rolling", or "Done" (during the final round).

## Page extras
- **How to score** chart (collapsible): 1 = 100; 5 = 50; three 1s = 1,000; three 2s–6s = face × 100; four / five / six of a kind = 1,000 / 2,000 / 3,000; straight 1–6 = 1,500; three pairs = 1,500; four of a kind + a pair = 1,500; two triplets = 2,500. Notes on Farkle and hot dice.
