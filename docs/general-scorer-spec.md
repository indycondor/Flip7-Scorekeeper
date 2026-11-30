# General turn scorer — spec (paused)

**Status:** Paused at the owner's request. Nothing built.

A turn-taking score pad for any game, configured on the setup screen. Built from the Farkle page minus the Farkle-specific rules.

## Proposed design
- **Setup:** players with ⠿ drag, arrows and Shuffle, plus a **Game settings** card:

| Setting | Options | Default |
|---|---|---|
| Game name (optional) | Free text, e.g. "Rummy" | blank, shown as "Game" |
| Who wins | Highest or lowest total | Highest |
| Game ends | At a target score, after N rounds, or when we say so | Target score |
| Target / rounds | Number | 100 |
| Even turns at the end | When someone hits the target, everyone else gets a last turn | On |
| Negative scores | Allow a ± key | On |

- **Play:** like Farkle. Seat order, highlighted "Their turn" tile, pinned **Enter [name]'s score** button, auto-advance. Keypad with ±, **0 / Pass**, and quick-add buttons. Badges, Leaders and placement colors flip for lowest-wins.
- **Ending:** target score ends with a final round (like Farkle); N rounds ends after the last round; "when we say so" adds **End game** to the New game menu.
- **Picker tile** shows the game name, e.g. "Rummy · Resume · Round 6".

## Open questions
1. One saved game at a time, or **saved setups** (e.g. "Rummy: highest to 500")?
2. Quick-add buttons: fixed +1 / +5 / +10 / +50, or scaled to the target?
3. Anything missing from settings (e.g. starting score for countdown games)?
4. Tile name on the picker: "Any Game", "Turn Scorer", or other?
