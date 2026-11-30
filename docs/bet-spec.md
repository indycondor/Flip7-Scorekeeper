# BET. — spec (draft)

**Status:** Draft, not built. Open questions below.
**Game:** BET. by JCR Games (designers Jason Hiatt, Craig Williamson, Ryan Halverson). A push-your-luck bank heist party game for 3–20 players. Overview: https://www.bet-thegame.com/

## What the publisher's site confirms
- **10 rounds ("vaults").** Highest score after 10 vaults wins.
- Players roll a custom 12-sided die and pass it. **Every roll adds to the loot for the whole table.**
- A player can call **"I'm out!"** and walk away with what they have, or keep rolling and risk it.
- **Boot:** that player takes nothing for the round.
- **Red X:** the round is over for everyone.
- **40 Vault Cards** change the rules each round, in three tiers: **Simple** (orange corner), **Challenging** (gray), **Cutthroat** (dark).
- Comes with a **Loot Ledger** score pad.

## Approach: live heist tracker
The app tracks the shared loot as the die is rolled, instead of only recording end-of-round totals.

### Overall
- New tile on the picker. Highest total after 10 vaults wins.
- **Roll order doesn't matter** to the app: it doesn't track whose turn it is, only who is still **in**.
- Includes everything shared by every game (see `README.md`): Leaders, placement colors, Undo, Rematch, Change players, scores table, player suggestions, home button.

### One vault (round)
1. **Start:** the scorekeeper picks the **Vault Card** in play. Loot = 0; everyone is in.
2. **Each roll:** tap the face that came up. The shared loot updates, shown large at the top. *(Face buttons depend on open question 1.)*
3. **"I'm out!":** tap one or more players' names, then confirm. Each of them **banks the current loot** for this vault. Their tile shows "Out · banked N".
4. **Boot:** the app **pauses** and asks **"Who rolled the boot?"**, listing only players still in. That player scores **0** for the vault and is out.
5. **Red X:** the vault ends; everyone still in scores **0**. *(Unconfirmed: the owner believes there are additional rules.)*
6. **End of vault:** when everyone is out, or on a red X. Then, like Skyjo, a **Complete vault** button appears so scores can be reviewed or fixed first.
7. **Undo** reverses any single action: a roll, an "I'm out", a boot, a Vault Card choice.

### Vault Cards
- At the start of each vault, the scorekeeper **selects the card in play** (filterable by tier).
- The app **applies that card's rules** for the vault. The card's name and rule stay visible during the vault.

### Scores
- Like Skyjo: one row per vault 1–10 in the scores table, with totals. Scores can be fixed by tapping a cell.

## Open questions
1. **Die faces:** what are all 12 sides, and what does each do to the loot (amounts, multipliers, other)?
2. **Red X:** confirm that players still in get 0, and what the additional rules are.
3. **Boot and the loot:** after a boot, does the shared loot stay for the remaining players, or reset?
4. **Vault Cards:** all 40 cards with tier, name and exact rule (photos are easiest).
5. **Last player in:** when one player is left, do they keep rolling alone until they go out, are booted, or hit the red X?
6. **Ties after vault 10:** shared win, or a tiebreaker?
7. **Manual fallback:** a way to just type what each player banked for a vault, if it wasn't tracked live?
