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
| Face | Count | Effect |
|---|---|---|
| $100 | 2 | Add $100 to the pot |
| $200 | 2 | Add $200 |
| $300 | 2 | Add $300 |
| $500 | 2 | Add $500 |
| Money Bag | 1 | Double the pot |
| Boot | 2 | The roller is **booted**: $0 this round, out. The pot stays for everyone else. |
| Busted (red X) | 1 | Round over. Everyone still IN scores $0. |

### First roll protection
- The first roll of a round must be a cash face. A **Boot, Busted or Money Bag on roll #1 is void**: nothing happens, no card effect is used up, and the player rolls again.
- **Nobody can cash out before roll #1** lands, even if the pot already has money in it (Head Start).

### Vault Cards
One card per round, face up, applies to everyone. Drawn from the chosen tier; reshuffle if the deck runs out. Optional house rule: **round 1 with no card**.

| Tier | Card | Effect |
|---|---|---|
| Simple | Head Start | Pot starts at $300 |
| Simple | Double Down | Cash rolls are doubled for rolls 1–3 |
| Simple | Safe Passage | The first Boot after roll #1 is ignored (reroll) |
| Simple | Early Bird Bonus | The first player to cash out gets +$200 |
| Challenging | Wire Cutter | Each player has one token this round to cancel a Boot or Busted for themselves (on Busted only the token user survives) |
| Challenging | Locked Doors | No cashing out until roll 3 |
| Challenging | High Stakes | Money Bag triples the pot, but a Boot counts as Busted |
| Challenging | Tax Collector | Cashing out costs a $150 fee (payout can't go below $0) |
| Cutthroat | Pickpocket | When you cash out, steal $200 (or all of it, if less) from one player who already cashed out this round |
| Cutthroat | Sabotage | If you roll a Boot, choose another IN player to be booted with you |
| Cutthroat | Winner Take All | Only the last player to cash out keeps their payout; earlier cash-outs get $0 |
| Cutthroat | Dead Man's Switch | Whoever rolls Busted loses $300 from their banked total (not below $0) |

## App design: live heist tracker

### Setup
- Players, entered in **seating (clockwise) order**, with the ⠿ drag, arrows and Shuffle tools from Farkle, since roll order now matters.
- **Card tier:** Simple, Challenging, Cutthroat, or **Mixed** *(Mixed pending open question 1)*.
- **Round 1 without a card** toggle (default off).

### One vault (round)
1. **Pick the Vault Card** that was flipped at the table, from a list filtered by tier (or "No card" when the toggle is on in round 1). Its name and rule stay visible all round. Start-of-round effects apply right away (Head Start puts $300 in the pot).
2. **Roll buttons:** $100, $200, $300, $500, Money Bag, Boot, Busted. Tap what came up; the pot updates and is shown large at the top, along with the roll count and **whose roll it is** (auto-advancing clockwise among IN players).
3. **Roll #1 protection:** tapping Boot, Busted or Money Bag on roll #1 shows "Vault locked — roll again" and changes nothing.
4. **I'm out!:** tap one or more IN players, then confirm. Each banks the current pot, with the card applied (Tax Collector fee, Early Bird bonus, Pickpocket choice). Disabled before roll #1, and before roll 3 under Locked Doors.
5. **Boot:** the app marks **the current roller** as booted ($0) and moves on. A "wrong player?" option lets the scorer pick someone else, as the owner asked. Card effects apply: Safe Passage (ignore the first one), Wire Cutter (offer the token), Sabotage (pick a second player), High Stakes (treated as Busted).
6. **Busted:** everyone still IN gets $0 and the round ends. Wire Cutter offers the token to the roller; Dead Man's Switch takes $300 from the roller's total.
7. **End of vault:** when everyone is out, or on Busted. Winner Take All is applied, then, as in Skyjo, a **Complete vault** button appears so scores can be reviewed or fixed first.
8. **Undo** reverses any single action.

### Scores
- Like Skyjo: one row per vault 1–10 in the scores table, with totals, and tap a cell to fix it.
- Dead Man's Switch is recorded as a −$300 adjustment in that round (the total can't go below $0).

## Verification notes (Nov 30, 2026)
- Web searches found **no published list of the Vault Cards** and no independent review. Only the publisher's site and the Amazon listing describe the game.
- **None of the 12 card names in the rules file** (Head Start, Double Down, Pickpocket, Wire Cutter, …) appear anywhere online, including the publisher's site.
- **The die may not match the rules file.** The image descriptions on the publisher's site mention a die "showing the **50, 20, and 10** point faces and a red '**+**' symbol" and a "**2x Jackpot**" face. The rules file has $100/$200/$300/$500 faces and a "Money Bag". The photos themselves are on an image host this environment can't reach.
- Treat the die table and the 12 cards above as **unconfirmed** until checked against the physical game.

## Open questions
0. **Die faces (again):** what is printed on each of the 12 faces of the real die? The site suggests 10 / 20 / 50 points, a 2x Jackpot, and a red "+" face.
1. **40 cards vs 12:** the publisher's site says the box has 40 Vault Cards; the rules file defines 12. Are there 28 more (with their rules), or do only these 12 have rules the app needs to apply?
2. **Mixing tiers:** the site says you can mix tiers; the rules file picks one tier per game. Offer **Mixed** as a setup option?
3. **Tracking whose roll it is:** the rules file has the die going clockwise among IN players, so the app can know who rolled the boot. Is that OK, with a "wrong player?" fix, instead of always asking who rolled it?
4. **Early Bird with several players out at once:** if two players cash out together, who gets the +$200?
5. **Ties after vault 10:** shared win, or a tiebreaker? (Not in the rules file.)
6. **Manual fallback:** a way to just type what each player banked for a vault, if it wasn't tracked live? (App design choice, not a rule.)
7. **Is the rules file official?** It reads like a spec for a digital version. Does it match the printed rulebook from the box?
