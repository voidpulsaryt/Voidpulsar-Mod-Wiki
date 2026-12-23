# Configuration

Shopfront has three config files in the server's `config` folder. You can change all three while the server runs: see [Changing settings without a restart](#changing-settings-without-a-restart).

In single player you can also change them in game: open **Mods**, pick Shopfront and press **Config**. On a server, use the files or the [config editor](/config).

## lcshopfront-server.toml

The Market and running shops. Per world (in `serverconfig`) unless you copy it to `defaultconfigs`.

| Section | Settings |
|---|---|
| `market` | `enabled`, `publicTravelCommand`, `pvp`, `monsters`, `enterMessages` |
| `layout` | `plotSize`, `roadWidth`, `radius`. Change these before anyone visits the Market |
| `rent` | `price`, `periodHours`, `maxPrepaidPeriods`, `maxPlotsPerPlayer`, `graceHours`, `resetExpiredPlots`, `primeRadius`, `primePercent`, `mergeDiscountPercent`, `mergeDiscountMax`, `rentRecipient`, `protectContainers`, `wantedMaxOrders`, `wantedDays`, `promotePrice`, `promoteHours` |
| `loyalty` | `bronzePurchases`, `silverPurchases`, `goldPurchases`, `maxDiscountPercent` |
| `staff` | `salaryPeriodHours`, `maxSalary`, `pauseAfterMissedPayments` |
| `stock` | `scanSeconds`, `notifyStaff`, `lowStockThreshold` |
| `deliveries` | `restockSeconds`, `shipFee`, `shipMinutes`, `maxPendingShipments` |
| `events` | `schedule`, `rentSalePercent`, `maxFestivalSalePercent`, `bossbar`, `broadcast` |
| `flan` | `customersCanShopInClaims`, `claimMembersUseStorage`, `noClaimsInMarket` |

Prices are typed the way Lightman's Currency shows them (`5g`, `2g 5i`) or in LC's config format (`10-lightmanscurrency:coin_gold`).

## lcshopfront-commerce.toml

Item values, the Shop Terminal and villager supply requests.

| Section | Setting | Default | What it does |
|---|---|---|---|
| `item_values` | `craftMarkup` | 1.1 | A crafted item is worth its ingredients times this |
| | `smeltCost` | 1 | Copper added for fuel per smelted item |
| | `enchantLevelValue` | 25 | Copper added per enchantment level |
| `shop_terminal` | `enabled` | true | Turn every terminal on or off |
| | `shopCommand` | false | `/shop` works from anywhere |
| | `buyMarkup` | 1.5 | Players pay value × this |
| | `sellRate` | 0.4 | Players get value × this |
| | `restockMinutes` | 60 | Minutes between restocks |
| | `stockBudget` | 4000 | Copper's worth of stock per item |
| | `minStock` / `maxStock` | 2 / 512 | Stock limits per item |
| | `playerLimit` | 128 | Most of one item per player between restocks (0 = none) |
| | `exclude` | creative-only blocks, spawn eggs, coins | Items never sold: ids, `#tags` or `namespace:*` |
| `supply_requests` | `enabled` | true | Villagers ask for goods |
| | `chance` | 20 | Percent chance per villager every 5 minutes |
| | `cooldownMinutes` | 20 | Wait before asking again |
| | `expiresMinutes` | 60 | How long a request stays open |
| | `rewardBonus` | 1.5 | Pays the goods' value × this |
| | `reputation` | 10 | Reputation given per filled request (0 = off) |

## lcshopfront-common.toml

Village markets. This is a common config because the buildings are added while the world loads.

| Setting | Default | What it does |
|---|---|---|
| `enabled` | true | Generate village markets in new chunks |
| `weight` | 2 | How often villages pick the market (vanilla houses use 1 to 6) |
| `merchantsBuy` | true | Merchants also buy goods from players |
| `limitedStock` | true | Trades run out and restock |
| `stock` | 16 | Times each trade can be made between restocks |
| `playerLimit` | 0 | Times one player can make each trade between restocks (0 = none) |
| `restockMinutes` | 20 | Minutes between restocks (20 = one Minecraft day) |

The `cobblemon` section is only used when [Cobblemon](mod-support.md#cobblemon) is installed:

| Setting | Default | What it does |
|---|---|---|
| `pokeMart` | true | The supplies merchant in village halls, market towns and Structory camps runs a Poke Mart |
| `wildPokemon` | true | A few wild Pokemon are about when a market town is first visited |

## Changing settings without a restart

Since Shopfront 1.19.0:

1. Run **`/shopfront editor`** for `lcshopfront-server.toml`, or `/shopfront editor commerce` or `/shopfront editor common` for the other two. Click **Open the editor**.
2. The [config editor](/config) opens with your server's current settings. Change what you like.
3. Copy the `/shopfront applyedits …` command it shows under **Apply without restarting** and run it in game or in the console.

Every value is checked first, and refused ones are listed. Changes apply at once: the Market's layout settings are recalculated, item values are worked out again if you changed an item value setting, and players' command lists update.

Edited a file by hand? **`/shopfront reload`** re-reads all three and lists what changed. The `editorUrl` setting in the editor section of `lcshopfront-server.toml` is only for hosting your own copy of the editor.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
