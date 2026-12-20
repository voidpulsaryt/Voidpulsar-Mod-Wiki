# Configuration

The main settings are in `config/townhall-common.toml`. Votes, crates and buttons are JSON files in `config/townhall/` (see [Voting](voting.md) and [Crates](crates.md)).

| Section | Settings |
|---|---|
| `votifier` | `enabled`, `host`, `port` (8192), `debug` |
| `commands` | one `EVERYONE` / `OP` / `DISABLED` per command, `yieldToOtherMods`, `ignorePermissionMods` |
| `teleport` | warm-up and cooldown seconds, `/tpa` timeout, home limits (3, operators 20), `/rtp` radius and cooldown, `backOnDeath`, **`exactSpawn`** |
| `chat` | join, first-join and leave messages, AFK minutes, nickname colours, `/clean` radius |
| `compat` | `flanHomesRespectClaims`, `flanRtpAvoidsClaims`, `claimTeleport`, `claimShop`, `claimPacks` |

`/townhall reload` reloads votes, crates and buttons. Changes to the `.toml` file are picked up on save; disabling a command needs a restart.

---

**Need help or have an idea?** Join the [Discord](https://discord.com/invite/tg8KJkvxUn). **Like the mods?** You can support development on [PayPal](https://paypal.me/KameronBENNETT672).

[Wiki home](../README.md) · [Shopfront](../shopfront/README.md) · [Townhall](../townhall/README.md)
