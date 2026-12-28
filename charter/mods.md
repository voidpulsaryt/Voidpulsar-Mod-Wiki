# Maps and other mods

## Xaero's maps and JourneyMap

Towns and claims show on **Xaero's World Map**, **Xaero's Minimap** and **JourneyMap**:

- **Colours:** each town is tinted in its own colour, and personal claims in gold.
- **Edges:** green for your town and nation, blue for allies, red for enemies, light for everyone else.
- **Names:** hover a chunk (Xaero's) or look at the labels (JourneyMap) to see whose land it is.

The maps update as land changes. Servers can turn this off with `showOnMaps`.

![Towns on Xaero's World Map and Minimap](/images/charter/xaeros-maps.webp)

![Towns on JourneyMap](/images/charter/journeymap.webp)

## BlueMap, squaremap and Dynmap

If the server runs a web map, Charter draws on it too. There's nothing to set up:

- **Two layers:** *Towns* and *Claims*, which visitors to the web map can switch on and off.
- **Towns** are outlined in their own colour, with a border in their nation's colour, and holes where a town has left gaps. Click one to see its mayor, level, residents, land and nation.
- **Claims** show personal land in gold and server land in grey.
- The map is redrawn within a few seconds of land, names or nations changing.
- Settings in the `protection` section of the [config](configuration.md): `webMaps` turns this off, `webMapPlots` also outlines plots for sale, and `webMapOpacity` sets how solid the colours are.

BlueMap and squaremap both have NeoForge builds for 1.21.1. Dynmap has no official NeoForge build for 1.21.1, so its support is for servers running a port of it.

## Lightman's Currency

With Lightman's Currency, all of Charter's money comes from and goes to players' bank accounts:

- town and nation banks, taxes and upkeep;
- postage, rewards and bail.

Amounts are written like `5g` or `2g 5i`. Without it, players pay in emeralds, one for each gold coin's worth. Money paid to someone offline, or change smaller than an emerald, waits for them.

## Shopfront

- **Shops in towns:** shop counters and other Shopfront blocks can be used by visitors on town land.
- **The Market:** towns can't be founded or claim land in Shopfront's Market dimension, which has its own plots.
- **Town stalls:** a resident who rents a Market plot can make it one of the town's stalls with `/town stall add`, standing on it (the renter or the mayor can, with the stalls permission). Then:
  - the town bank pays its rent on each new day, before it runs out. If the bank can't, the town is told and the renter pays as usual;
  - the mayor and residents whose rank has the stalls permission are taken on as its managers, so they can stock it and handle its takings. They're let go again if they lose the rank;
  - it stops being a town stall if the renter leaves the town or gives the plot up, or someone runs `/town stall remove` on it.
- `/town stalls` lists the town's stalls, and the **Bank** tab of `/town` shows them.
- **Sales tax:** a town can take a share of what its residents' shops sell, in the Market or anywhere else (see [Towns](towns.md#money)).

## Townhall

- **Nicknames:** `/nick` nicknames keep the town tag.
- **Crates:** crates can be opened on town land.
- **Homes:** players can't `/sethome` where they couldn't open a door.
- **Vote rewards:** `/charter allowance <player> <chunks>` makes a good vote reward.

## Flan

You don't need Flan. If it's installed, towns and claims stay clear of Flan claims, and `/charter importflan` moves them all over (see [Your own land](claims.md)).

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
