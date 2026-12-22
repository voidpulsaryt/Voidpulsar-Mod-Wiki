# Data packs

Shopfront reads three kinds of data-pack files, so you can change them without touching the mod.

## Village merchants

`data/<namespace>/village_merchant/<name>.json`

Each file is a trader in Lightman's Currency's persistent-trader format.

```json
{
  "Name": "Farmer",
  "OwnerName": "Village",
  "Trades": [
    {"SellItem": {"id": "minecraft:bread", "count": 6}, "TradeType": "SALE", "Price": 30, "Stock": 32},
    {"SellItem": {"id": "minecraft:wheat", "count": 16}, "TradeType": "PURCHASE", "Price": 10}
  ]
}
```

- **Price:** a number of copper coins (10 = 1 iron coin, 100 = 1 gold coin), or any value LC accepts in its own files.
- **TradeType:** `SALE` sells to players, `PURCHASE` buys from them.
- **Stock** (optional, Shopfront's own): how many times this trade can be made between restocks.
- **Rules** (optional): any LC trade rules, written the way LC writes them.

Override a file with the same name to change a merchant, e.g. `data/lcshopfront/village_merchant/farmer.json`.

## Item values

`data/<namespace>/item_values/<name>.json`

```json
{"values": {"minecraft:iron_ingot": 10, "#minecraft:logs": 4, "somemod:mythril_ore": 40}}
```

- **Values** are in copper coins, for items or `#tags`.
- **Precedence:** an item named on its own wins over a tag.
- **Derived values:** everything made from these gets its value from recipes.
- **No value:** add items to the item tag `lcshopfront:no_value` to give them none.
- **Not in the shop:** add items to `lcshopfront:not_in_shop` to keep them out of the Shop Terminal.

After changing values, `/shop admin revalue` works them out again without a restart.

## Villager requests

`data/<namespace>/villager_requests/<name>.json`

```json
{
  "profession": "minecraft:farmer",
  "requests": [
    {"item": "minecraft:wheat", "min": 16, "max": 32},
    {"item": "minecraft:carrot", "min": 16, "max": 32}
  ]
}
```

- **Adding:** files for the same profession add to each other.
- **Replacing:** set `"replace": true` to replace the list instead.
- **Modded professions:** use their profession id.
- **Rewards:** worked out from item values, so an item needs a value to be requested.

## Market towns

- **Structures:** `lcshopfront:market_town`, `market_town_stone` and `market_town_sandstone`. Each has a biome tag, `data/lcshopfront/tags/worldgen/biome/has_structure/<structure>.json`, that you can add biomes to.
- **Spacing:** all three share the structure set `market_towns`. Its placement, `lcshopfront:random_spread_apart`, works like vanilla's random spread but can keep clear of several structure sets at once. List them under `keep_apart`; sets from mods that aren't installed are ignored.
- **Turning towns off:** override `data/lcshopfront/worldgen/structure_set/market_towns.json`.

## Chipped and Rechiseled groups

Shopfront's variant groups are `awnings`, `stall_canopies`, `produce_crates`, `stall_frames`, `chalkboards`, `shop_counters`, `display_counters`, `stone_shop_counters`, `stone_display_counters`, `stone_stall_frames`, `stone_market_benches` and `stone_flower_planters`.

- **Chipped:** add items to the tag `data/lcshopfront/tags/item/variants/<group>.json`. The Chipped workbench offers everything in the tag.
- **Rechiseled:** add a file at `data/lcshopfront/chiseling_recipes/<group>.json`. Files with the same name merge, so you only list the new blocks:

```json
{
  "type": "rechiseled:chiseling",
  "entries": [
    {"block": "yourmod:teal_awning", "optional": true}
  ]
}
```

- Only add blocks without a block entity. Both mods swap a placed block for another, and anything stored in it would be lost.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
