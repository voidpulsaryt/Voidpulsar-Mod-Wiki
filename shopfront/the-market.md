# The Market

![The Market Square](../images/shopfront/market-square.webp)

The Market is a separate dimension: a town of rentable plots around a central **Market Square**. Every player can rent a plot, build a shop and sell to everyone else.

## Getting there

- `/market` takes you to the Market Square; `/market leave` takes you back.
- Players arrive just south of the fountain, next to a **Plot Office** and a **Market Directory**.

![The Market Square's fountain, benches and planters](../images/shopfront/square-fountain.webp)

## Renting a plot

- Open the **Plot Office** in the Square, or click the **For Rent** sign in front of any plot, to see the map. Rent with one click, or use `/market rent` while standing on a plot.
- Rent is paid per period (by default 10 gold per 24 hours) from your money:
  - `/market extend` pays ahead, up to a limit.
  - `/market autorenew on` renews automatically.
- **Prime plots** next to the Square cost more.
- When rent runs out there's a grace period. After that the plot is freed, and can be reset if the server owner turned that on.
- Your plot is protected: only you, people you `/market trust`, and your staff can build there. There's no PvP or monsters in the Market (configurable).

## Merged shops

- Rent plots next to each other and merge them into one shop:
  - `/market merge <north|south|east|west>`, or **Merge** in the Plot Office.
  - The street between merged plots becomes grass you can build on.
- A merged shop works as one: trust, staff, name, greeting, open/closed and auto-renew are shared, and the Directory lists it once.
- Merged shops get a rent discount: 5% off per extra plot, up to 20%.
- Split with `/market unmerge <direction>` or **Split**. Clear anything you built on the street first.

## Districts

![Market streets](../images/shopfront/market-streets.webp)

The Market has four districts, each with its own look:

- **Market Row:** stone brick and andesite.
- **Garden Row:** moss, mud lanes and azalea hedges.
- **Brick Lane:** brick and deepslate.
- **Bazaar Row:** sandstone and terracotta.

Every plot has a low wall or hedge with a gateway on each side, and the street lamps light the way.

## Finding shops

- The **Market Directory** (also `/market directory`) lists every shop with its name, owner, rating, visitors and what it sells.
- Search by shop, owner or goods: type "bread" to find every shop with bread in stock.
- Shop of the Week and promoted shops are listed first; closed shops are marked.

## Your plot

- `/market name <name>` and `/market greeting <text>` set what visitors see when they walk in.
- `/market home` takes you to your plot.
- `/market transfer <player>` hands a plot over, and `/market abandon` gives it up.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
