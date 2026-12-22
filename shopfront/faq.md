# Questions and answers

Short answers to what server owners and players ask most. Each one links to the page with the details.

## Does Shopfront work without Lightman's Currency?

No. Shopfront is an add-on: its shops are Lightman's Currency traders, and rent, salaries, buy orders and the Shop Terminal all use LC money. Install Lightman's Currency 2.3 for 1.21.1 first. See [Getting started](getting-started.md).

## Do players need it installed, or just the server?

Both. Install Shopfront on the server and on every client, and keep the versions the same. Players without it can't join.

## How do I turn a piece of furniture into a shop?

Use a Lightman's Currency **Trading Core** on a placed counter, shelf or basket, or craft them together. It becomes a trader where it stands, owned by you. See [Shop furniture](furniture.md).

## How do players get to the Market?

`/market` takes you to the Market Square and `/market leave` brings you back. Rent a plot at the **Plot Office** or by clicking the **For Rent** sign in front of a plot. See [The Market](the-market.md).

## What happens when a plot's rent runs out?

There's a grace period first. After that the plot is freed, and it can be reset if the server owner turned that on. `/market autorenew on` renews rent automatically, and `/market extend` pays ahead. See [The Market](the-market.md#renting-a-plot).

## Why don't I see village markets?

Market halls only generate in newly generated chunks, so explore new land or start a new world. They appear in plains, desert, savanna, taiga and snowy villages. You can change how often they appear, or turn them off, in `lcshopfront-common.toml`. See [Village commerce](village-commerce.md#village-markets).

## How do players get a Shop Terminal?

Operators place them from the creative menu; there's no crafting recipe, because the terminal sells everything. To let players open it anywhere, turn on `shopCommand` and they can use `/shop`. See [Village commerce](village-commerce.md#the-shop-terminal).

## Can players make money by buying from the terminal and selling it back?

Not with the default settings. The terminal sells at an item's value × 1.5 and buys back at value × 0.4, so buying and selling back always loses money. If you change those numbers, keep the sell rate below the buy markup. The [config editor](/config) warns you if it isn't.

## How are Shop Terminal prices worked out?

Each item's value comes from its recipe: the value of its ingredients plus a markup for the work, starting from base values for raw materials. You can change any base value with a data pack, or set a price by hand with `/shop admin price`. See [Data packs](data-packs.md#item-values).

## Does it work with Flan claims?

Yes. Customers can shop inside claims, claim members can use your shop storage, and nobody can claim land in the Market. Each of these is a config option. See [Server admin](admin.md#protection).

## Does it work with Chipped or Rechiseled?

Yes, since 1.19.0. Awnings, stall canopies, produce crates, stall frames, chalkboards and decorative counters can be swapped between colours and woods in a Chipped workbench or with the Rechiseled chisel. See [Shop furniture](furniture.md#swapping-colours-and-woods-with-chipped-or-rechiseled).

## Does it work with Biomes O' Plenty, Terralith, Structory, Cobblemon or Create?

Yes, since 1.19.0. BOP and Create get furniture in their woods and stones. Market towns generate in BOP and Terralith biomes and keep clear of Structory's structures. Cobblemon gets three creatures of Shopfront's own (Pennypig, Awnmit and Cratling), a Poke Mart, Pokemon in market towns and apricorn crates. See [Other mods](mod-support.md).

## Is there stone furniture?

Yes, since 1.19.0. Counters, stall frames, benches and planters come in twelve stones. See [Shop furniture](furniture.md#stone-furniture).

## Does it work with Townhall?

Yes. Both use Lightman's Currency bank accounts, and Townhall vote and crate rewards can give Shopfront free Market rent and shop promotions. See the [Townhall guide](../townhall/README.md).

## Can I change settings without restarting the server?

Yes. Run `/shopfront editor`, change settings in the [config editor](/config) that opens, then run the `/shopfront applyedits` command it gives you. If you edited the config file by hand instead, run `/shopfront reload`. See [Configuration](configuration.md#changing-settings-without-a-restart).

## Can players sit on benches?

Yes, since 1.19.0. Right-click a Market Bench with an empty hand to sit, and sneak to stand up.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
