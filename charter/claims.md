# Your own land

![The My land tab: claimed chunks, trusted players and switches](/images/charter/town-claims.webp)

Outside towns, every player can protect their own land: a house, a farm, a mine. Only they, and the people they trust, can change it. This replaces Flan.

## Claiming

- **Claiming:** `/claim here` claims the chunk you stand in. Chunks don't need to touch each other.
- **Releasing:** `/claim release` gives one back, and `/claim releaseall` gives them all back.
- **The screen:** the **My land** tab of `/town` (or `/claim`) shows your chunks, who you trust and your switches.

**How much land:** everyone starts with 4 chunks and earns one more for every 2 hours played, up to 64 more. `/claim buy <chunks>` buys extra chunks of allowance, 1 gold each and up to 64. Operators can give or take chunks with `/charter allowance <player> <chunks>`, which works well as a vote reward in Townhall.

**Chunks by rank (2.1.0+):** the number permission `charter.claims.bonus` adds chunks on top of all that. With LuckPerms, set it as meta: `/lp group rank5 meta set charter.claims.bonus 8`. With FTB Ranks, add `charter.claims.bonus: 8` to the rank in `ranks.snbt`. When several ranks set it, the highest number counts. The chunks follow the rank: take the rank away and they go too.

**Over the limit:** if someone's allowance drops below what they've claimed, for example after losing a rank, they keep their claims but can't claim more until they're back under it.

Claims must keep 2 chunks away from towns you don't live in, unless the server allows claims right next to towns.

## Trust

`/claim trust <player> [level]` lets someone in, at one of three levels:

- **access:** doors, gates, buttons, levers and beds;
- **container:** also chests and other storage, and using items like buckets;
- **build:** everything.

Without a level, `/claim trust` gives build. `/claim untrust <player>` takes it away.

## Switches

`/claim toggle <switch>` changes your claims' rules:

- **pvp:** off by default.
- **explosions:** off by default.
- **fire:** off by default.
- **mobs:** on by default.
- **doors:** off by default. On, anyone may use your doors and buttons, but not your chests.

## Claims and towns

A town can't be founded on someone else's claim. If you found or join a town and it claims your land, your claim becomes your plot in that town.

## Server land

Operators can protect spawn, roads and other public places with `/charter serverland add` (the chunk you stand in), or release it with `/charter serverland remove`. Nobody can change server land except operators who turned protection off for themselves with `/charter bypass`.

## Moving from Flan

With Flan still installed, an operator runs `/charter importflan` once:

- **Player claims:** become personal claims of the same owner, covering every chunk a claim touched.
- **Admin claims:** become server land.
- **Trust:** everyone in a claim's groups is trusted to build.

Chunks already taken by a town or another claim are skipped. Then you can remove Flan. While Flan is installed, towns and claims stay clear of its claims.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
