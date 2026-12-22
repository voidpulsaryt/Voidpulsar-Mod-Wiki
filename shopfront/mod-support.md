# Other mods

Shopfront works with the mods below. All of them are optional: without one, nothing changes and nothing breaks. Furniture made from another mod's woods, stones or crops only exists when that mod is installed, and it uses that mod's own textures.

Tested with Biomes O' Plenty 21.1.0.14, Terralith 2.6.2, Structory 1.3.17, Cobblemon 1.8.4, Create 6.0.10, Chipped 4.0.2, Rechiseled 1.3.0 and Flan 1.12.9, all for NeoForge 1.21.1.

## Biomes O' Plenty

- **Furniture in all 13 BOP woods:** fir, pine, maple, redwood, mahogany, jacaranda, palm, willow, dead, magic, umbran, hellbark and empyreal.
  - That covers every wooden piece that comes in more than one wood: shop and display counters, merchant shelves, storage racks, chalkboards and stall frames, plus the counter and shelf traders.
  - Craft them the same way as the vanilla woods, with BOP planks and slabs.
- **Market towns in BOP biomes:**
  - timber towns in 20 of them, such as grasslands, prairies, lavender fields, orchards and maple woods;
  - stone towns in highlands and snowy forests;
  - sandstone towns in drylands and lush deserts.
- **Village market halls** turn up in BOP's villages as well, because those villages are built from the vanilla village pieces.

## Terralith

- **Timber towns** generate in its valleys, steppes, shrublands and forested highlands.
- **Stone towns** generate in its highlands and alpine groves.
- **Sandstone towns** generate in its oases, sandstone valleys and arid highlands.
- Terralith's villages get village market halls as usual.

## Structory

- **Market towns keep clear of Structory's structures:** its settlements, ruins and manors, as well as villages.
- **An outcast merchant's camp** can be one of Structory's settlements. It's a striped tent with a merchant selling supplies, a handcart, and a campfire with a bench. A grassy version and a desert version are included.

![Two outcast merchant camps, grassy and desert](../images/shopfront/merchant-camp.webp)

## Cobblemon

- **Poke Mart:** the supplies merchant sells Poke Balls, Great Balls, Ultra Balls, Potions, Super Potions and Revives instead. That merchant is found in village halls, market towns and Structory camps.
- **Wild Pokemon** are about when a market town is first visited, matching the town's style:
  - Eevee, Pidgey and Growlithe in timber towns;
  - Geodude and Machop in stone towns;
  - Sandshrew and Trapinch in sandstone towns;
  - and Shopfront's own creatures in all of them (see below).
- **Three creatures of Shopfront's own,** designed for it and spawned by Cobblemon like any other species:
  - **Pennypig** (Steel/Normal): a coin-bank piglet with a coin on its back, which drops Lightman's Currency coins;
  - **Awnmit** (Bug/Normal): a little crab wearing a scrap of striped market awning as its shell, found on beaches;
  - **Cratling** (Grass): a sprout living in a produce crate, with fruit in its leaves, found in plains and forests.

  All three are common around market towns and are among a town's first visitors. They have Pokedex entries, shiny colours, moves, abilities and drops. To spawn one, use `/pokespawnat <pos> lcshopfront:pennypig`.

![Pennypig, Awnmit and Cratling](../images/shopfront/cobblemon-creatures.webp)

- **13 crates:**
  - one for each of the seven apricorns;
  - one each for Oran, Pecha, Cheri, Chesto, Rawst and Sitrus Berries.
  - Craft one like the other produce crates: three of the fruit over a barrel between two spruce slabs.
- **Prices** for about 60 Cobblemon items, so the [Shop Terminal](village-commerce.md#the-shop-terminal) and [supply requests](village-commerce.md#villager-supply-requests) know what they're worth. That covers balls, medicine, vitamins, candies, berries, apricorns and evolution stones.
- **Settings:** `pokeMart` and `wildPokemon`, under `cobblemon` in `lcshopfront-common.toml`, turn the first two off. See [Configuration](configuration.md).

## Create

- **Furniture in Create's seven stones:** asurine, crimsite, limestone, ochrum, scorchia, scoria and veridium. It's the same set as the [stone furniture](furniture.md#stone-furniture), made from each stone's cut block and slab.
- **Prices** for Create's parts and materials, including andesite alloy, zinc, brass, sheets, cogwheels, shafts, casings, mechanisms and Create's food.
- **Automation:** Create's funnels, chutes and mechanical arms can fill a Delivery Crate, as a hopper can. Nothing can be taken out of shop storage this way.
- **Version:** Create 6.0.10 or newer, which needs NeoForge 21.1.219 or newer.

## Chipped and Rechiseled

Swap awnings, canopies, crates, counters, stall frames, benches and planters between colours, woods and stones. See [Shop furniture](furniture.md#swapping-colours-and-woods-with-chipped-or-rechiseled).

## Flan

- Customers can shop in claims.
- Claim members can use your shop storage.
- Nobody can claim land in the Market.
- See [Server admin](admin.md#protection).

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
