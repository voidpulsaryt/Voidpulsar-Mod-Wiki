# Spawn and teleports

## /setspawn

`/setspawn` saves the block you're standing on, at your exact height and facing.

- **New players** appear there.
- **Respawning players** appear there too, unless they have a bed or respawn anchor.
- **Unlike vanilla:** the vanilla game puts you on the highest block near the world spawn, which breaks spawns that are indoors, under a roof or on a platform. Townhall uses the exact block.
- **`/back`** still takes you to where you died after respawning.
- **To use vanilla's behaviour:** set `exactSpawn = false` in the config.

`/spawn` takes you there at any time.

With [the lobby](lobby.md) on (it is by default), brand-new players start in the lobby instead, and its gate takes them to this spawn.

## Homes, warps and requests

![Homes](../images/townhall/08-homes.webp)

- **`/home`:** your homes in a list screen with search, pages, Go and Delete buttons, and "Set home here". Players get 3 homes by default and operators 20; change both in the config.
- **`/warp`:** the server's warps, set by operators with `/setwarp`.
- **`/tpa`:** every online player, with **To** and **Here** buttons. Incoming requests can be accepted or denied right there.

![Teleport requests](../images/townhall/09-teleport-requests.webp)

## Warm-ups and cooldowns

- **Warm-up:** teleports wait a few seconds while you stand still (3 by default), then a short cooldown applies.
- **Skipping them:** `townhall.bypass.cooldown` skips both.
- **`/rtp`:** has its own radius and cooldown, and never lands in a Flan claim.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
