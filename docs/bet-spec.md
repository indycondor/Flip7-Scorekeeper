# BET. — spec

**Status:** Live but marked **Draft** in the app (`bet.html`, localStorage `bet-score-pad.v1`). Draft labels appear on the picker tile, the setup screen, the card picker and card panel (only 3 of 40 cards confirmed), and under the roll buttons (die values unconfirmed). Remove them once the cards and die are confirmed. Open questions at the end.
**Game:** BET. by JCR Games (designers Jason Hiatt, Craig Williamson, Ryan Halverson). Push-your-luck bank heist party game for 3–20 players. Overview: https://www.bet-thegame.com/
**Rules source:** the owner's rules file (not kept in the repo) plus the publisher's site and product photos. The app is a score pad used alongside the **physical die**: it records what was rolled rather than rolling.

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

**Roll buttons for the app (owner's decision, Nov 30, 2026):**

| Button | Type | Effect |
|---|---|---|
| $20 | Cash | Add $20 to the pot |
| $50 | Cash | Add $50 |
| $100 | Cash | Add $100 |
| $200 | Cash | Add $200 *(may be $250; the highest cash face isn't shown clearly in the promo material)* |
| Money Bag | Multiplier | Double the pot |
| Boot | Hazard | Only the roller is out, with $0 for the round |
| ✕ (Busted) | Hazard | Round ends; everyone still in scores $0 |

Note: the product photos also show a **10** face on several dice, which isn't in this list, and no 200 face is visible.

### First roll protection (setup option, on by default)
- When on, the first roll of a round must be a cash face. A **Boot, Busted or Money Bag on roll #1 is void**: nothing happens, no card effect is used up, and the player rolls again.
- **Nobody can cash out before roll #1** lands, even if the pot already has money in it (Head Start).

### Vault Cards
One card per round, face up, applies to everyone. Tier is shown by the card's corner: **orange = Simple, gray = Challenging, dark brown = Cutthroat**. Cards call players "thieves", cashing out "bailing", and the pot the "vault pot".

**Real cards confirmed from the publisher's photos (3 of 40):**

| Tier | Card | Exact card text |
|---|---|---|
| Simple (orange) | **False Alarm** | "The first ✕ is deactivated, and the heist continues." |
| Challenging (gray) | **Getaway Car** | "When a thief rolls $100, add it to the vault pot. This thief secures a seat in the getaway car. If the ✕ is rolled later, they keep the vault pot." |
| Cutthroat (dark) | **Hostage** | "On their turn, each thief must roll twice. That thief cannot bail until after their second roll." |

**Cards from the owner's rules file (not found on any real card):** Head Start, Double Down, Safe Passage, Early Bird Bonus, Wire Cutter, Locked Doors, High Stakes, Tax Collector, Pickpocket, Sabotage, Winner Take All, Dead Man's Switch. Treat these as unverified; they may be invented or house rules.

### Loot Ledger (real score pad)
From the publisher's photo: each sheet has **4 player columns**, each with rows **1–10** and a **T** (total) row. The example shows round scores like 0, 40, 250, 650 and a total of 940, consistent with 10/20/50/100 faces.

## App design: live heist tracker

### Setup
- Players entered in **rolling order**, adjustable with the ⠿ drag, arrows and Shuffle tools from Farkle. Roll order is only used to show who is rolling, so it's easy to see who rolled what and who gets booted.
- **Card tier:** choose **one** of Simple, Challenging or Cutthroat for the whole game. No mixing.
- **Protected first roll** option: when on, a Boot, ✕ or 2× on the first roll of a round doesn't count and is rolled again. *(Default: on.)*
- **Round 1 without a card** option (default on). *(House rule from the rules file.)*

### One round (vault)
1. **Pick the Vault Card** flipped at the table, from the known cards in the chosen tier plus **"Another card"**. When "Round 1 without a card" is on, round 1 skips the picker and shows "No card". The card's name and text stay visible all round.
2. **Rolling:** the screen shows the pot (large), the roll count, and **who is on the roll**. Below it, one button per **unique** face: **$20, $50, $100, $200, Money Bag (2×), Boot, ✕**. The die has 12 faces with duplicates, but the app doesn't care how many of each there are. Tap what came up and the app:
   - **Cash:** adds it to the pot.
   - **Money Bag:** doubles the pot.
   - **Boot:** marks the roller out with $0 (with a "wrong player?" fix).
   - **✕:** ends the round.
   - Then **moves the roll to the next player still in**, in rolling order. (Exception: under Hostage the same player rolls twice.)
3. **Protected first roll** *(only if turned on at setup)*: Boot, ✕ or 2× on roll #1 shows "Vault locked. Roll again." and changes nothing.
4. **Bail ("I'm out!"):** tap one or more players still in, then confirm. Each banks the current pot. Not available before roll #1.
5. **Boot:** marks **the current roller** as out with $0 and moves on. A "wrong player?" option lets the scorer pick someone else, as the owner asked.
6. **✕:** everyone still in gets $0 and the round ends.
7. **End of round:** when everyone is out, or on ✕. Then, as in Skyjo, a **Complete round** button appears so scores can be reviewed or fixed first.
8. **Undo** reverses any single action (BET. keeps the last 80 steps).
9. **Enter scores by hand** (manual fallback), for a round that wasn't tracked live. Built so it can't happen by accident:
   - Not on the main screen: it sits in the **New game** menu as "Enter this round by hand…".
   - Opens a confirmation explaining that it **replaces live tracking for round N** and discards any rolls already tapped this round, with a clearly labeled **Enter by hand** button and **Cancel** as the default.
   - Then each player gets a typed amount for the round, and **Save round** completes it. Undo reverses the whole thing.

### Vault Card effects in the app
Each card needs its own handling. For the three confirmed cards:
- **False Alarm:** the first ✕ of the round is ignored (shown as "False alarm!"), and play continues.
- **Getaway Car** (decided Nov 30, 2026):
  - **Getting a seat:** **any** player who rolls $100 gets a seat (the $100 still goes into the pot). Several players can hold seats in the same round. A $100 on the first roll counts. Seats last until the round ends.
  - **Playing on:** a seat holder stays in and plays normally, and can bail ("I'm out!") before any roll to bank the current pot.
  - **Boot:** a seat holder who rolls a Boot is still out with $0, and loses the seat.
  - **✕:** the round ends. Every seat holder still in **banks the full current pot** (not split; the ✕ adds nothing). Everyone else still in scores $0.
  - **In the app:** a 🚗 **Car** badge on the holder's tile from their $100 roll until the round ends (removed if booted). On ✕, holders bank automatically, and the round summary names them, e.g. "Bo escaped in the getaway car with $340."
- **Hostage:** each player rolls twice on their turn, so the roller indicator stays on them for two rolls, and they can't bail between their two rolls.

The other 37 cards will be added as their text is confirmed. Until then the card picker also offers **"Another card"**: the app applies no special rule, so the table handles it and fixes scores if needed.

### Built details (Nov 30, 2026)
- **Who starts each round** rotates: round 1 starts with the first player in rolling order, round 2 with the second, and so on. A **Change roller** link under the pot fixes it any time.
- The Vault Card can be changed until the first roll of the round.
- **Bailing:** tap player tiles to select them (green outline), then the bottom bar's **Bail N with $X** button. Cancel clears the selection.
- **Boot:** a toast offers **Wrong player?**, which lists the players who were in and moves the Boot to the one picked.
- **Change players or rules** (New game menu and end-of-game banner) goes back to setup, where players and the game options (tier, protected first roll, round 1 without a card) can be changed.
- After a round ends, tapping a tile or a table cell fixes that player's amount (up to 6 digits) before **Complete round**. The last round's button reads "Complete round 10 and finish".

### Scores
- Matches the Loot Ledger: rounds 1–10 and a total per player, with tap-to-fix in the scores table like Skyjo.
- **Ties after round 10:** shared win ("Ann and Bo tie").

## Verification notes (Nov 30, 2026)
- No published card list or independent review exists online; only the publisher's site and the Amazon listing (40 Vault Cards, d12, 100-sheet score pad, quick-start rulebook).
- The publisher's product photos (viewed by allowing framerusercontent.com) confirmed the die faces, three real cards and the Loot Ledger layout above.
- The owner's rules file gets the **flow** right (shared pot, bail, boot, red X, 10 rounds, three tiers) but its **die values and all 12 card names do not match** what's visible on the real components.

## Decisions (Nov 30, 2026)
- **Protected first roll:** a setup option, on by default.
- **Round 1 without a card:** a setup option, on by default.
- **Card tier:** one tier per game, chosen at setup. No Mixed.
- **Roll order:** players entered in rolling order and adjustable like Farkle; tracking the roller is just to show who rolled what and who gets booted.
- **Ties after round 10:** shared win.
- **Manual fallback:** yes, but tucked away behind a confirmation so it can't be used by accident.
- **Face counts don't matter:** the roll screen lists each unique face once.
- **Getaway Car:** any player who rolls $100 gets a seat; holders play on normally (can bail, can be booted); on ✕ every holder still in banks the full pot. Details under "Vault Card effects in the app".

## Open questions
0. **Die values:** is there a 10 face (it shows in the photos)? Is the top cash face $200 or $250?
1. **The other 37 cards:** names, tiers and exact text. Photos from the box are the only source found.
