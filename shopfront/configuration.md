# Configuration

Shopfront has three config files in the server's `config` folder.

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

---

**Need help or have an idea?** Join the [Discord](https://discord.com/invite/tg8KJkvxUn). **Like the mods?** You can support development on [PayPal](https://paypal.me/KameronBENNETT672).

[Wiki home](../README.md) · [Shopfront](../shopfront/README.md) · [Townhall](../townhall/README.md)
