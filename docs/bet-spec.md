# BET. — spec (draft)

**Status:** Draft, not built. Open questions at the end.
**Game:** BET. by JCR Games (designers Jason Hiatt, Craig Williamson, Ryan Halverson). Push-your-luck bank heist party game for 3–20 players. Overview: https://www.bet-thegame.com/
**Rules source:** the owner's rules file, saved verbatim in [`bet-rules.md`](bet-rules.md). That file describes a digital version (random rolls, bots); this spec adapts it to a score pad used alongside the **physical die**, so the app records what was rolled rather than rolling.

## Game rules
- **10 rounds ("vaults").** Highest total banked after round 10 wins.
- **Each round:** the pot starts at $0 (unless a card changes it); every player starts **IN**.
- Players roll the d12 in turn, clockwise among players still IN. Every roll changes the **shared pot**.
- Between rolls, any IN player may call **"I'm out!"** and bank the current pot (adjusted by the card in play).
- The round ends when **everyone is out** (cashed out or booted) or on a **Busted / red X**. A lone player still IN keeps rolling.

### The die (12 faces)
Confirmed from the publisher's product photos (yellow d12): faces **10, 20, 50, 100**, a **Boot**, a **2× money bag** and a **red X**. How many of each face is not visible in the photos.

| Face | Effect | Source |
|---|---|---|
| 10, 20, 50, 100 | Add that amount to the vault pot | Photos; the Getaway Car card mentions rolling "$100" |
| 2× money bag | Double the pot | Photos (2× printed on the bag); effect from rules file |
| Boot | The roller is out with $0 this round; the pot stays for everyone else | Site + rules file |
| Red X | Round over; everyone still in scores $0 | Site + rules file |

Face counts per value: **unconfirmed.** (The rules file's $100/$200/$300/$500 values do not match the real die.)

### First roll protection
- The first roll of a round must be a cash face. A **Boot, Busted or Money Bag on roll #1 is void**: nothing happens, no card effect is used up, and the player rolls again.
- **Nobody can cash out before roll #1** lands, even if the pot already has money in it (Head Start).

### Vault Cards
One card per round, face up, applies to everyone. Tier is shown by the card's corner: **orange = Simple, gray = Challenging, dark brown = Cutthroat**. Cards call players "thieves", cashing out "bailing", and the pot the "vault pot".

**Real cards confirmed from the publisher's photos (3 of 40):**

| Tier | Card | Exact card text |
|---|---|---|
| Simple (orange) | **False Alarm** | "The first ✕ is deactivated, and the heist continues." |
| Challenging (gray) | **Getaway Car** | "When a thief rolls $100, add it to the vault pot. This thief secures a seat in the getaway car. If the ✕ is rolled later, they keep the vault pot." |
| Cutthroat (dark) | **Hostage** | "On their turn, each thief must roll twice. That thief cannot bail until after their second roll." |

**Cards from the owner's rules file (not found on any real card):** Head Start, Double Down, Safe Passage, Early Bird Bonus, Wire Cutter, Locked Doors, High Stakes, Tax Collector, Pickpocket, Sabotage, Winner Take All, Dead Man's Switch. See [`bet-rules.md`](bet-rules.md). Treat these as unverified; they may be invented or house rules.

### Loot Ledger (real score pad)
From the publisher's photo: each sheet has **4 player columns**, each with rows **1–10** and a **T** (total) row. The example shows round scores like 0, 40, 250, 650 and a total of 940, consistent with 10/20/50/100 faces.

## App design: live heist tracker

### Setup
- Players, entered in **seating (clockwise) order**, with the ⠿ drag, arrows and Shuffle tools from Farkle, since roll order matters.
- **Card tier:** Simple, Challenging, Cutthroat, or **Mixed** *(pending open question 4)*.
- **Round 1 without a card** toggle (default off). *(House rule from the rules file.)*

### One round (vault)
1. **Pick the Vault Card** flipped at the table, from a list filtered by tier (or "No card"). Its name and text stay visible all round.
2. **Roll buttons:** 10, 20, 50, 100, 2×, Boot, ✕. Tap what came up. The pot updates and is shown large at the top, with the roll count and **whose roll it is** (auto-advancing clockwise among players still in).
3. **First-roll protection** *(if confirmed, open question 3)*: Boot, ✕ or 2× on roll #1 shows "Vault locked — roll again" and changes nothing.
4. **Bail ("I'm out!"):** tap one or more players still in, then confirm. Each banks the current pot. Not available before roll #1.
5. **Boot:** marks **the current roller** as out with $0 and moves on. A "wrong player?" option lets the scorer pick someone else, as the owner asked.
6. **✕:** everyone still in gets $0 and the round ends.
7. **End of round:** when everyone is out, or on ✕. Then, as in Skyjo, a **Complete round** button appears so scores can be reviewed or fixed first.
8. **Undo** reverses any single action.

### Vault Card effects in the app
Each card needs its own handling. For the three confirmed cards:
- **False Alarm:** the first ✕ of the round is ignored (shown as "False alarm!"), and play continues.
- **Getaway Car:** when someone rolls 100, they get a getaway-car badge. On a later ✕, they bank the pot at that moment instead of $0. *(Open: do they stay in the round and keep rolling until then?)*
- **Hostage:** each player rolls twice on their turn, so the roller indicator stays on them for two rolls, and they can't bail between their two rolls.

The other 37 cards will be added as their text is confirmed.

### Scores
- Matches the Loot Ledger: rounds 1–10 and a total per player, with tap-to-fix in the scores table like Skyjo.

## Verification notes (Nov 30, 2026)
- No published card list or independent review exists online; only the publisher's site and the Amazon listing (40 Vault Cards, d12, 100-sheet score pad, quick-start rulebook).
- The publisher's product photos (viewed by allowing framerusercontent.com) confirmed the die faces, three real cards and the Loot Ledger layout above.
- The owner's rules file gets the **flow** right (shared pot, bail, boot, red X, 10 rounds, three tiers) but its **die values and all 12 card names do not match** what's visible on the real components.

## Open questions
1. **Face counts:** how many of each face are on the die (10, 20, 50, 100, 2×, Boot, red X)? Twelve in total.
2. **The other 37 cards:** names, tiers and exact text. Photos from the box are the only source found.
3. **First-roll protection:** is that a real rule from the rulebook, or only in the rules file?
4. **Mixing tiers:** the site says you can mix tiers. Offer **Mixed** as a setup option?
5. **Tracking whose roll it is:** OK for the app to track the roller clockwise, with a "wrong player?" fix?
6. **Ties after round 10:** shared win, or a tiebreaker?
7. **Manual fallback:** a way to type what each player banked for a round, if it wasn't tracked live?
8. **Getaway Car:** after rolling 100, does that thief keep rolling with everyone else (and can still be booted, or bail), with the car only protecting against the ✕?
