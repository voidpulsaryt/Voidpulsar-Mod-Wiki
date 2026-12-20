# Spawn and teleports

## /setspawn

`/setspawn` saves the block you're standing on, at your exact height and facing.

- **New players** appear there.
- **Respawning players** appear there too, unless they have a bed or respawn anchor.
- **Unlike vanilla:** the vanilla game puts you on the highest block near the world spawn, which breaks spawns that are indoors, under a roof or on a platform. Townhall uses the exact block.
- **`/back`** still takes you to where you died after respawning.
- **To use vanilla's behaviour:** set `exactSpawn = false` in the config.

`/spawn` takes you there at any time.

## Homes, warps and requests

![Homes](https://raw.githubusercontent.com/voidpulsaryt/Townhall-images/main/menus/08-homes.png)

- **`/home`:** your homes in a list screen with search, pages, Go and Delete buttons, and "Set home here". Players get 3 homes by default and operators 20; change both in the config.
- **`/warp`:** the server's warps, set by operators with `/setwarp`.
- **`/tpa`:** every online player, with **To** and **Here** buttons. Incoming requests can be accepted or denied right there.

![Teleport requests](https://raw.githubusercontent.com/voidpulsaryt/Townhall-images/main/menus/09-teleport-requests.png)

## Warm-ups and cooldowns

- **Warm-up:** teleports wait a few seconds while you stand still (3 by default), then a short cooldown applies.
- **Skipping them:** `townhall.bypass.cooldown` skips both.
- **`/rtp`:** has its own radius and cooldown, and never lands in a Flan claim.

---

**Need help or have an idea?** Join the [Discord](https://discord.com/invite/tg8KJkvxUn). **Like the mods?** You can support development on [PayPal](https://paypal.me/KameronBENNETT672).

[Wiki home](../README.md) · [Shopfront](../shopfront/README.md) · [Townhall](../townhall/README.md)
