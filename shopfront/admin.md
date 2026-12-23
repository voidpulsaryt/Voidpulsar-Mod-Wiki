# Server admin

## Marketplace events

- **Event types:**
  - `festival`: shops that opted in run their sale.
  - `rent_sale`: rent 25% off.
  - `grand_opening`: both.
- **Running one:** `/market event start <type> <minutes> [name]` and `/market event stop`. A countdown bar shows while it runs.
- **Schedule:** events can run weekly from the `events` section of the config. The Market is told 15 and 5 minutes before a scheduled event starts, and festivals remind shopkeepers to join with `/market festival <percent>`.

## Resetting the Market

- **`/market admin rebuild streets`:** rebuilds every street, junction and the outer hedge in the current style, plus the borders of free plots. Rented plots and merged shops are never touched.
- **`/market admin rebuild plots`:** also clears every free plot and the Square back to fresh ground. It asks to confirm first.
  - Traders it clears hand their goods to Lightman's Currency's ejection storage, where owners recover them.
  - `/market admin rebuild stop` stops it.
- **`/market admin wipe`:** a completely fresh Market at the next restart. It asks to confirm first.
  - Every rental is cleared, and the Market folder is **moved** to `shopfront-backups/` in the world folder, never deleted.
  - Traders' goods go to LC's ejection storage.
  - `/market admin wipe cancel` calls it off.

## Protection

- **Plots:** only renters, people they trust and their staff can build on a plot.
- **Shop storage:** only the placer (or an operator) can break Shopfront storage blocks.
- **Flan:** customers can shop inside claims, claim members can use your shop storage, and nobody can claim land in the Market. Each is a config option.
- **Other mods:** Biomes O' Plenty, Terralith, Structory, Cobblemon and Create are covered on [Other mods](mod-support.md).
- **Chipped and Rechiseled:** players can swap decorative pieces between colours and woods (see [Shop furniture](furniture.md#swapping-colours-and-woods-with-chipped-or-rechiseled)). It's data only, so it has no settings. A data pack can add blocks: for Chipped through the item tag `lcshopfront:variants/<group>`, for Rechiseled with a file in `data/lcshopfront/chiseling_recipes/` named like ours (`awnings.json`, `stall_frames.json` and so on), which merges with it.

## Village merchants and the Shop Terminal

- **Village merchants:** owned by the village, not a player. Edit them with LC's admin mode.
- **Shop Terminal:** shares one catalogue across the server. Use `/shop admin` to set prices, take items out or restock.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
