# Plots

A plot is one town chunk with something special about it: a resident owns it, it's for sale, or it has a type. Stand in the chunk to manage it.

## Selling and owning plots

- **Selling:** `/plot forsale <price>` puts the chunk you stand in up for sale; `/plot notforsale` takes it back. Plot managers (the mayor, or a rank with the plots permission) sell town land. Owners can sell their own plot.
- **Buying:** `/plot claim` buys it. The money goes to the town bank, or to the previous owner. Only residents can buy, except embassy plots.
- **Giving up:** `/plot unclaim` gives your plot back to the town. `/plot give <player>` hands a plot to someone, and `/plot evict` takes it from its owner (plot managers).
- **Groups:** `/plot set group <name>` on several chunks makes them sell, buy and change hands as one plot. `/plot set group -` takes a chunk out.
- **Names:** `/plot set name <name>`.
- **Lists:** `/plot info` shows the plot you stand in, and `/town plots` lists them all. Plots for sale show a gold dot on the land map.

## Permissions and friends

On a plot you own, only you and your friends can build, by default. `/res friend add <player>` makes someone your friend on all your plots. `/plot perm <friend|town|ally|outsider> <build|break|switch|itemuse> on|off` changes what each group may do on this plot. `/plot toggle pvp` turns PvP on or off for the plot.

Mayors can't build on residents' plots, unless the server allows it (`mayorsBuildOnPlots`).

## Plot types

`/plot set type <type>` (plot managers):

- **shop:** anyone can open doors, chests and shop blocks.
- **embassy:** players from other towns can buy it.
- **arena:** PvP is always on, even between friends.
- **inn:** anyone can sleep in its beds.
- **farm:** residents and nation members can plant and harvest crops.
- **wilds:** residents and nation members can cut trees, mine ore and plant saplings.
- **jail:** where sheriffs hold prisoners (see [Rules and protection](rules.md)).
- **default:** plain town land.

Jail and inn plots save the spot you stand on as their spawn; `/plot set spawn` moves it.

## Plot taxes

`/town set tax plot|shop|embassy <amount>` charges plot owners each day. An owner who can't pay loses the plot back to the town.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
