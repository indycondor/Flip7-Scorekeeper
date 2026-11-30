# BET. rules reference (provided by the owner)

Saved verbatim from the owner's skill file. It describes a digital version (random rolls, AI bots); `bet-spec.md` adapts it for a score pad used with the physical die. Where this file and the publisher's site disagree, see the notes in `bet-spec.md`.

---

# Game Specification: Push-Your-Luck Vault Heist Dice Game

## 1. Core Game Loop & Win Condition
- **Players:** 3 to 20 players (support local pass-and-play or AI bots).
- **Duration:** 10 Rounds ("Vault Raids").
- **Goal:** Accumulate the highest total banked cash (`total_score`) after 10 rounds.
- **Game Setup Options:**
  - `difficulty_tier`: Select `"Simple"`, `"Challenging"`, or `"Cutthroat"`.
  - `vanilla_first_round` (boolean, default `false`): When `false` (standard rules), a Shared Vault Modifier Card is drawn starting in Round 1. When `true` (teaching/house rule), Round 1 plays with no modifier card, and modifiers begin in Round 2.
- **Round State:**
  - `round_number`: Integer from `1` to `10`.
  - `roll_count`: Integer starting at `0` at the beginning of each round (counts only valid, non-rerolled rolls).
  - `pot`: Starts at `$0` at the beginning of every round (unless modified by a Shared Vault Card).
  - `active_players`: All players start each round inside the vault (`status = "IN"`).
  - `active_modifier`: 1 shared face-up Vault Modifier Card active for the current round (or `null` if `vanilla_first_round == true` and `round_number == 1`).

## 2. Custom 12-Sided Die (d12) Distribution
Each roll randomly selects 1 of 12 faces (1/12 probability each unless modified by the active Vault Card):
- **Cash Faces (8 faces):** Add face value directly to the shared `pot`:
  - `$100` (x2 faces)
  - `$200` (x2 faces)
  - `$300` (x2 faces)
  - `$500` (x2 faces)
- **Multiplier Face (1 face):**
  - **Money Bag (2x):** Doubles the current `pot` (`pot = pot * 2`).
- **Hazard Faces (3 faces):**
  - **Boot (x2 faces):** The active roller is kicked out of the vault (`status = "BOOTED"`), scores `$0` for the round, and turn passes to the next `"IN"` player. The pot remains intact for remaining players.
  - **Busted / Red X (x1 face):** The alarm triggers! The round ends immediately. Every player still `"IN"` scores `$0` for the round.

## 3. Clause Rules: First Roll Protection (`roll_count == 0`)
- **Mandatory Cash Opening:** On the very first roll of every round (`roll_count == 0`), the active roller **must land on a Cash Face** (`$100`, `$200`, `$300`, or `$500`) to open the vault.
- **Protected Reroll Clause:** If the die lands on **Boot**, **Busted (Red X)**, or **Money Bag** while `roll_count == 0`, the roll is completely voided. Do **not** increment `roll_count`, do **not** trigger hazards or modifiers (e.g., *Safe Passage* or *Wire Cutter* are not consumed), display *"Vault Locked — Safe First Roll Reroll!"*, and automatically reroll until a Cash Face lands.
- **No Pre-Roll Cash-Out Before Roll #1:** Players cannot click **"I'm Out!"** while `roll_count == 0` (even if *Head Start* puts `$300` in the pot). The cash-out window opens only after the first valid Cash Face resolves (`roll_count >= 1`).
- **Modifier Interaction on Roll #1:** Once a Cash Face lands on roll #1, add its value to `pot`, set `roll_count = 1`, and apply any active modifier effects that trigger on cash rolls (e.g., *Double Down* doubles the first cash roll; *Head Start* adds the cash roll on top of the starting `$300` pot).

## 4. Clause Rules: Shared Vault Modifier Cards
- **Table-Wide Scope (No Player Hands):** Players never hold private action cards. Instead, 1 Vault Modifier Card is drawn from the selected `difficulty_tier` deck and placed face-up in the center of the table so its rule applies simultaneously to all players for that round.
- **Deck & Reshuffle Clause:** Shuffle the selected tier deck at game start. Draw 1 card without replacement at the start of each round. If the deck runs out before Round 10, reshuffle the discard pile into a new draw deck.
- **Round Timing & Expiration:**
  - *Start-of-Round Effects* (e.g., *Head Start*, *Wire Cutter*) trigger immediately when the card is flipped before Roll #1.
  - *Ongoing/Trigger Effects* (e.g., *Locked Doors*, *Tax Collector*, *Pickpocket*) remain active until the round ends.
  - *End-of-Round Cleanup:* At the end of the round, discard `active_modifier` and strip all temporary round states/tokens (such as unused *Wire Cutter* tokens) before starting the next round.

## 5. Turn Sequence Within a Round
1. **Flip Shared Vault Card:** Draw and display `active_modifier` (skip if `vanilla_first_round == true` and `round_number == 1`) and resolve any Start-of-Round effects.
2. **Execute Roll #1 (Protected):** Active roller rolls until a Cash Face lands (`roll_count` becomes `1`).
3. **Pre-Roll Cash-Out Window (`roll_count >= 1`):**
   - Before the next roll, any `"IN"` player may click **"I'm Out!"** (unless blocked by a card like *Locked Doors*).
   - Cashing out sets their status to `"CASHED_OUT"` and adds `pot` (adjusted by any exit modifiers like *Tax Collector* or *Early Bird Bonus*) to `total_score`.
   - If all `"IN"` players cash out, end the round immediately.
4. **Subsequent Rolls (`roll_count >= 1`):**
   - Advance the active roller clockwise to the next `"IN"` player and roll the d12.
   - Increment `roll_count` and resolve the rolled face (`Cash`, `Money Bag`, `Boot`, or `Busted`) under the active Vault Modifier rules.
   - If at least one player remains `"IN"` and `Busted` was not triggered, return to Step 3.

## 6. Vault Modifier Card Definitions (3 Tiers)
- **Simple:**
  - *Head Start:* `pot` starts at `$300` before Roll #1.
  - *Double Down:* All cash rolls are doubled while `roll_count <= 3`.
  - *Safe Passage:* The first `Boot` rolled when `roll_count >= 1` is ignored and rerolled.
  - *Early Bird Bonus:* The first player to cash out receives an extra `+$200`.
- **Challenging:**
  - *Wire Cutter:* Each player receives 1 single-use token for this round to negate a `Boot` or `Busted` roll (if used on `Busted`, only the token holder survives; other `"IN"` players still bust).
  - *Locked Doors:* Players cannot cash out until `roll_count >= 3`.
  - *High Stakes:* `Money Bag` triples the `pot` (`pot * 3`) instead of doubling it, but `Boot` faces count as `Busted`.
  - *Tax Collector:* Cashing out deducts a `$150` exit fee from your round payout (minimum `$0`).
- **Cutthroat:**
  - *Pickpocket:* When you cash out, steal `$200` (or their full round payout if less than `$200`) from one chosen player who already cashed out this round.
  - *Sabotage:* If you roll a `Boot`, choose one other `"IN"` player to get booted with you.
  - *Winner Take All:* Only the last player to cash out before the round ends keeps their round payout; earlier cash-outs get `$0`.
  - *Dead Man's Switch:* Whoever rolls `Busted` loses `$300` from their banked `total_score` (minimum `$0`).
