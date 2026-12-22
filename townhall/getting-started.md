# Getting started

Put Townhall on the server and every client, then start the server once. It creates `config/townhall/`, which holds:

- `votifier/public.key` and `votifier/private.key`, a key pair for Votifier v1 server lists
- `votifier/tokens.json`, a token for NuVotifier v2 lists
- `votes.json`, your vote sites and what each vote gives
- `crates/vote.json` and `crates/legendary.json`, two example crates to copy
- `buttons/`, example buttons for the crate screens

From there:

1. Set up voting by following [Voting](voting.md).
2. Place a crate. Take a Crate block from the creative tab, put it down, look at it and run `/crate set <crate>`. The Crate Configurator changes its model.
3. Stand where new players should appear and run `/setspawn`. Players spawn and respawn on that exact block (see [Spawn and teleports](teleports.md)).
4. Decide which commands to offer. Each one can be open to everyone, kept for operators or turned off, in `config/townhall-common.toml` or the [config editor](/config). [Permissions](permissions.md) explains how that works with LuckPerms.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
