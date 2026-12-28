# Getting started

Put Charter on the server and every client and start the server once. It writes its settings to `config/charter-common.toml`.

Before anything else, decide how players will pay. With Lightman's Currency installed, everything comes out of players' bank accounts. Without it, players pay in emeralds, one emerald for each gold coin's worth. [Configuration](configuration.md) explains how to change that rate.

## Your first town

Stand where you want the town and run `/town new <name>`. That costs 10 gold by default, claims the chunk you're standing in, and makes your spot the town spawn.

`/town` opens the town screen. Everything on it is also a command, all listed in [Commands](commands.md). Pay something into the town bank with `/town deposit 5g`, then go to the **Land** tab and click the wilderness next to your town to claim more of it. For a bigger view, `/town map` opens a map you can drag, zoom and claim from, a box at a time.

To get people in, invite them with `/town invite <player>`, or open the town to anyone with `/town toggle open`.

## Mail

Craft a post box from three iron ingots, a chest and a fence, and place it by your door. Mail sent to you waits there, and the postman brings it when you're nearby. [Mail and couriers](mail.md) covers letters, parcels and courier contracts.

## Players without a town

Anyone can protect their own land with `/claim here`. See [Your own land](claims.md).

## Moving from Flan

While Flan is still installed, run `/charter importflan` once. Every Flan claim becomes a Charter claim, and then you can remove Flan.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
