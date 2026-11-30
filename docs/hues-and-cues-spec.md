# Hues and Cues — spec (paused)

**Status:** Paused at the owner's request. Nothing built.

## Game rules (from memory; confirm against the rulebook)
- 3–10 players. Board of 480 color squares: columns 1–30, rows A–P.
- Each round one player is the **cue giver**: picks one of four colors on a card and gives a **one-word cue**. Every other player places a cone. Then a **second cue** (up to two words) and a second cone each.
- Reveal with a 3×3 scoring frame centered on the target.
- **Guesser points, per cone:** on the target = 3; inside the frame = 2; one square outside the frame = 1; farther = 0. Up to 6 per round.
- **Cue giver:** 1 point per cone inside the frame (cones worth 2 or 3).
- **Game length:** cue giver rotates; with 3–6 players everyone gives cues twice, with 7–10 players once. Highest total wins.

## Proposed design
1. Cue giver rotates automatically in seat order; their tile shows "Giving cues". Label like "Round 4 of 10".
2. Enter each guesser's two cones with taps (0, 1, 2 or 3 each; 3 = "On it", 2 = "In frame").
3. The cue giver's score is calculated automatically (count of cones worth 2 or 3).
4. Complete round like Flip 7 and Skyjo.
5. The game ends automatically after the right number of rotations.
6. Player reordering on setup (⠿ drag, arrows, Shuffle) since the cue giver rotates in seat order.

## Open questions
- Twice each (3–6) / once each (7–10), or a fixed number of rounds?
- Per-cone tapping, or type each guesser's round total?
- Cue giver's points calculated automatically, or entered by hand?
