# Configuration

The main settings are in `config/townhall-common.toml`. Votes, crates and buttons are JSON files in `config/townhall/` (see [Voting](voting.md) and [Crates](crates.md)).

You can also change them in game: open **Mods** from the main menu or pause menu, pick Townhall and press **Config**.

| Section | Settings |
|---|---|
| `votifier` | `enabled`, `host`, `port` (8192), `debug` |
| `commands` | one `EVERYONE` / `OP` / `DISABLED` per command, `yieldToOtherMods`, `ignorePermissionMods` |
| `teleport` | warm-up and cooldown seconds, `/tpa` timeout, home limits (3, operators 20), `/rtp` radius and cooldown, `backOnDeath`, **`exactSpawn`** |
| `lobby` | `enabled`, `newPlayersStartHere`, `everyJoin`, `respawnHere`, `gameMode`, `protect`, `safe`, `build`, `addCrates`: see [The lobby](lobby.md) |
| `chat` | join, first-join and leave messages, AFK minutes, nickname colours, `/clean` radius |
| `compat` | `flanHomesRespectClaims`, `flanRtpAvoidsClaims`, `claimTeleport`, `claimShop`, `claimPacks` |
| `editor` | `editorUrl`: the page `/townhall editor` links to |

## Changing settings without a restart

Since Townhall 1.3.0 you can change the config while the server runs, the way LuckPerms' web editor works:

1. Run **`/townhall editor`** in game or in the console. Click **Open the editor** in the reply.
2. The [config editor](/config) opens with your server's current settings. Change what you like.
3. The editor shows a command under **Apply without restarting**, like `/townhall applyedits q1ZKU7…`. Copy it and run it in game or in the console.

The server checks every value against the setting's type and range, and tells you which ones it refused. Most changes apply at once:

- who can use each command (everyone or ops), and every player's command list updates;
- teleport, chat and Flan settings;
- the vote listener: changing `enabled`, `host` or `port` restarts it on the spot.

Switching a command fully on or off (to or from `DISABLED`) takes `/reload` or a restart, and the reply says so. If your changes are too long for chat, the editor splits them into several commands, or gives you one long command for the server console.

Edited `townhall-common.toml` by hand? Run **`/townhall reload`**. It re-reads the file as well as the vote and crate files, and lists what changed.

`/townhall reload` reloads votes, crates and buttons. Changes to the `.toml` file are picked up on save; disabling a command needs a restart.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
