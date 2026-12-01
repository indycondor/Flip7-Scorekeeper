# Skyjo — spec

**Status:** Live (`skyjo.html`, localStorage `skyjo-score-pad.v1`)

## Game rules the pad follows
- **Lowest total wins.** When a completed round leaves anyone at **100+**, the game ends and the lowest total wins.
- **Tie for lowest:** shared win ("Ann and Bo tie").
- **Negative scores** are allowed (cards go down to −2).
- **Doubling** (the player who went out first doubles a positive score that isn't strictly the lowest) is applied **by the players**, not the app. The setup screen reminds them.

## Flow
- **Round-based,** same as Flip 7: score in any order, waiting players stay on top, **Complete round N** once everyone has a score.
- **Finished round:** once everyone has a score, a reminder appears above the tiles ("Round N is complete. Tap Complete round N before entering round N+1 scores.") and the tiles dim with "✓ Done +N" labels until Complete round is tapped.
- **Replacing a score:** opening a player who already has a score shows "Round N · already has X", a red "⚠ Replacing NAME's round N score of X" banner, and a red **Replace X** button instead of Save.
- Player order is the order entered on setup. (Drag/arrow reordering was added and then removed at the owner's request.)
- Ranking is **lowest first**: the lowest total is "Lead", and gaps show as "+N" above the leader.

## Keypad
- Digits 0–9 (up to 3 digits), Clear, ⌫.
- **± Negative** toggle for scores below zero (keyboard: "−").
- **Add** (or a red **Replace X** when the player already has a score); **Remove this round's entry** when editing the current round.
- No "No points" button (added and then removed at the owner's request); enter 0 with the keys.
- Typing the total only. (A card-by-card "Add cards" mode was built and then removed at the owner's request.)

## Tiles
- Total (negatives shown with −), badge and gap, progress bar toward 100, "N to 100" (or "100+").
- **Red warning bar** for a non-leader at 80 or more; it overrides the placement color.
- This round's entry: "+N" for positive, green for zero or negative, or "Waiting".

## Extras
- **SKYJO! button:** floating red button (bottom right) on the game screen. Plays `sounds/skyjo-scream.m4a` from the start on every tap, with a wiggle animation.
