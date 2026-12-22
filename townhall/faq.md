# Questions and answers

Short answers to what server owners and players ask most. Each one links to the page with the details.

## Do I need a Votifier plugin or a separate Votifier mod?

No. Townhall has its own vote listener built in. It speaks Votifier v1 (RSA keys) and NuVotifier v2 (tokens), so server lists send votes straight to your NeoForge server. See [Voting](voting.md).

## Votes aren't arriving. What should I check?

1. Open the vote port (8192 by default, TCP) in your host's panel or firewall.
2. Check the server list has your address, the vote port, and the right public key (v1) or token (v2). `/townhall info` shows both with click-to-copy buttons.
3. Run `/townhall testvote <player>`. It sends a real vote through the listener, the way a server list does.

Turning on `debug` in the votifier section of `townhall-common.toml` logs every connection and why a vote was refused.

## I used Votifier before. Do I have to set the lists up again?

No. Put your old keys in `config/townhall/votifier/` and the lists keep working.

## Do players need Townhall installed?

Yes. Install it on the server and on every client, with the same version. The crate screens, menus and floating crate names run on the client.

## Is Lightman's Currency required?

No, it's optional. Without it, money rewards, `/balance`, `/pay` and buying claim blocks aren't available. Everything else works. Flan is optional in the same way.

## How do I make a crate?

Take a **Crate** block from the creative tab, place it, look at it and run `/crate set <crate>`. Then use the Crate Configurator to pick one of the six models. Each crate's prizes live in a file in `config/townhall/crates/`. See [Crates](crates.md).

## Can a player lose a prize by closing the crate screen early?

No. The server picks the prize the moment the key is used. The reel only shows it, so closing early still gives the prize.

## Why do players spawn on the roof instead of at my spawn?

Vanilla puts players on the highest block near the spawn point. Townhall's `/setspawn` uses the exact block you stand on instead, for new players and for anyone respawning without a bed or respawn anchor. This needs Townhall 1.2.1 or newer; turn it off with `exactSpawn = false`. See [Spawn and teleports](teleports.md).

## How do I give a group of players a command?

Every command has a permission node, `townhall.command.<name>`. With LuckPerms, set it there, for example `/lp group default permission set townhall.command.fly true`. Without a permission mod, each command's config setting decides: Everyone, Ops or Off. See [Permissions and LuckPerms](permissions.md).

## How do I turn a command off completely?

Set it to `DISABLED` in `townhall-common.toml` and restart. A disabled command isn't added at all, so it can't clash with another mod's command of the same name. The [config editor](/config) can do this for a whole group at once.

## Can I change settings without restarting the server?

Yes. Run `/townhall editor`, change settings in the [config editor](/config) that opens, then run the `/townhall applyedits` command it gives you. If you edited the config file by hand instead, run `/townhall reload`. See [Configuration](configuration.md#changing-settings-without-a-restart).

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
