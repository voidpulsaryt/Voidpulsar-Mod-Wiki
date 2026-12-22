# Questions and answers

## Do players need Charter installed?

Yes. Install it on the server and on every client, with the same version. The town screen, post office and postman run on the client.

## Is Lightman's Currency required?

No. With it, everything is paid from bank accounts. Without it, players pay in emeralds, and money waits for players who are offline.

## Do I still need Flan?

No. Charter has its own personal claims. If you used Flan, run `/charter importflan` once with Flan still installed, then remove Flan. See [Your own land](claims.md).

## How do players protect a house outside a town?

`/claim here` in each chunk, and `/claim trust <player>` for friends. Everyone starts with 4 chunks and earns more by playing.

## Why can't visitors use my shop in town?

They can, for Shopfront and Lightman's Currency shop blocks: those are always usable. For anything else, make the chunk a shop plot (`/plot set type shop`) so anyone can open doors and chests there. See [Plots](plots.md).

## How does war work?

`/nation enemy <nation>` declares war. Members of nations at war can fight anywhere, even in towns with PvP off, except in peaceful towns. The war ends when both sides run `/nation neutral`. See [Nations](nations.md).

## What happens when a town can't pay its upkeep?

It goes into debt: it can't claim land or take money out until someone pays in. If the debt grows past 7 days of upkeep, the town falls and its land is freed.

## How do I change settings without restarting?

Run `/charter editor`, change settings in the config editor that opens, then run the `/charter applyedits` command it gives you. See [Configuration](configuration.md).

## The postman didn't come. Is my mail lost?

No. Mail is safe in your post box the moment it arrives. The postman only comes when you're near your post box, and he's just for show.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
