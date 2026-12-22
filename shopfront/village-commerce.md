# Village commerce

Ways to spend and earn money outside the Market, for survival worlds.

## Village markets

![A village market](../images/shopfront/village-market.webp)

![Inside the market](../images/shopfront/village-merchants.webp)

A **market hall** can generate in plains, desert, savanna, taiga and snowy villages, built in that village's own materials.

### What's inside

- **Eight village merchants:** Lightman's Currency traders that belong to the village. Players can't break them; operators can still edit them through LC's admin mode.

  | Merchant | Trader | Sells | Buys |
  |---|---|---|---|
  | Farmer | Merchant Shelf | bread, apples, pumpkin pie, cake | wheat, carrots |
  | Butcher | Freezer | cooked meat and fish | raw beef, cod, salmon |
  | Blacksmith | Display Counter | iron pickaxe, iron sword, shield | iron ingots |
  | Mason | Merchant Shelf | stone bricks, bricks, glass, lanterns | cobblestone, clay |
  | Gardener | Display Counter | saplings, bone meal, sunflowers | seeds |
  | Snack Machine | Vending Machine | cookies, honey, golden carrots, berries, melon | |
  | Supply Machine | Vending Machine | torches, arrows, leads, buckets, maps, name tags | |
  | Jeweler | Display Case | a diamond | |

![Buying from the farmer](../images/shopfront/village-farmer.webp)

- **An ATM** for exchanging coins, a coin fountain with benches, stalls, canopies, bunting, crates and planters, and a villager.

### Stock

- **How much:** merchants run out. Each trade can be made 16 times, then the merchant restocks every Minecraft day (20 minutes). This uses LC's own Trade Limit rule, so the trade screen shows how many are left.
- **Per-player limit:** you can also limit how often each player makes a trade between restocks.
- **Endless stock:** turn `limitedStock` off.

Each village type has its own style:

![The desert market](../images/shopfront/desert-market.webp)

Markets only appear in newly generated chunks. Change how often they appear, or turn them off, in [Configuration](configuration.md#lcshopfront-commontoml).

## Market towns

![Inside a market town: the roofed well, benches and striped stalls](../images/shopfront/market-town.webp)

Since 1.19.0 a walled market town now and then generates on its own, well away from villages. It comes in three styles, each in its own biomes:

- **Timber:** plains, meadows, forests, taiga and savanna.
- **Stone:** windswept hills, savanna plateaus, snowy plains, snowy taiga and groves. It has stone walls, deepslate roofs, and stone counters and benches.
- **Sandstone:** deserts and badlands. It has sandstone walls with jungle-wood timbers, red sandstone roofs and acacia trees.

With [Biomes O' Plenty or Terralith](mod-support.md) installed, towns also generate in their biomes. With Structory, they also keep clear of its structures.

- A timber-and-stone wall with corner towers, and arched gates in the north and south walls.
- Eight striped stalls, each run by a merchant who buys and sells for coins: farmer, butcher, gardener, snack vendor, blacksmith, mason, jeweler and supplies.
- A roofed well where the roads cross, benches you can sit on, trees, street lamps and bunting.
- A farm store, a smithy, a reading nook and a place to sit in the corners.

Operators can build one anywhere with **`/shopfront place town`**, adding `stone` or `sandstone` for those styles. It's built centred on you, so stand in an open, flat spot. Its merchants work like the ones in [village markets](#village-markets): limited stock that restocks on its own.

![The north gate of a market town](../images/shopfront/market-town-gate.webp)

![A stone market town](../images/shopfront/market-town-stone.webp)

![A sandstone market town in the desert style](../images/shopfront/market-town-sandstone.webp)

To stop towns generating, override `data/lcshopfront/worldgen/structure_set/market_towns.json` in a data pack.

## The Shop Terminal

![The Shop Terminal](../images/shopfront/shop-terminal.webp)

A server-run shop where players buy and sell anything that has a value. Every terminal on the server shares one catalogue and its stock.

### Browsing

- **Categories:** eleven tabs, matching the creative menu, plus Other Mods.
- **Search and pages:** a search box, with pages for long lists.
- **Amounts:** buy and sell 1, 16 or 64 at a time.
- **Details:** hover an item for its stock, how many you have and how many more you can buy.
- **History:** a tab of your recent purchases and sales.

### Prices

- **Buying:** you pay the item's value × 1.5.
- **Selling:** you get value × 0.4, paid into your bank.
- **No profit loop:** buying and selling back always loses money.

### Stock

- **How much:** each item gets 4,000 copper coins' worth of stock (between 2 and 512), so cheap items come in bigger piles.
- **Restocks:** stock refills every hour, and selling adds stock, up to twice the full amount.
- **Per-player limit:** each player can buy up to 128 of an item between restocks.

### Setting it up

- **Placing terminals:** operators place them from the creative menu. There's no crafting recipe, because the shop sells everything.
- **`/shop`:** opens the catalogue from anywhere if you turn on `shopCommand`. It's off by default, so players need to find a terminal. Operators can always use it.
- **Operator commands:** set prices, remove items or restock with `/shop admin`. See [Commands](commands.md#shop-terminal).

## Item values

Every item has a value in coins, worked out from its recipe. The Shop Terminal and supply requests use it, and so does the Market price check.

- **Raw materials** have set values: cobblestone is half a copper, raw iron 8 copper, a diamond 2 gold 5 iron.
- **Crafted items** cost their ingredients plus 10% for the work. Smelting adds 1 copper for fuel, and stonecutting and smithing count too. The cheapest recipe wins.
- **Modded items** get values automatically from their recipes.
- **Wear and enchantments:** worn tools are worth less, and enchantments add value.
- **Coins** never have a value.

`/shop value` shows what the item in your hand is worth, and what the Shop Terminal buys and sells it for. To change values, see [Data packs](data-packs.md#item-values).

Some examples with the defaults:

| Item | Value |
|---|---|
| Stone | 1.5 copper |
| Bread | 3 copper |
| Iron ingot | 9 copper |
| Iron sword | 2 iron |
| Diamond sword | 5 gold 5 iron |
| Beacon | 5 emerald 5 gold |

## Villager supply requests

![Villager supply requests](../images/shopfront/supply-requests.webp)

Villagers ask for goods that fit their job, and pay coins for them:

- **What they ask for:** a farmer wants wheat or carrots, a fletcher sticks or feathers, a librarian paper or books. All 13 professions have a list.
- **What they pay:** the goods' value × 1.5, into your bank.
- **Where to look:** the wanted item and how many floats over the villager's head, and a corner of the screen counts requests within 32 blocks.

To hand goods over:

- **Deliver:** right-click the villager while holding the item. The full amount is taken from your inventory.
- **Check first:** shift + right-click with an empty hand to see what they want and what they pay.
- **Trade as normal:** any other right-click opens the usual trade screen.

Filling a request raises your **reputation** with that villager, so their trades get cheaper. Requests stay open an hour, and a villager waits 20 minutes before asking again.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
