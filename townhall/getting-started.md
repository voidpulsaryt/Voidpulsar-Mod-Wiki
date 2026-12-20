# Getting started

1. **Install** Townhall on the server and clients, and start the server once. Townhall makes `config/townhall/` with:
   - `votifier/public.key` and `votifier/private.key`: an RSA key pair for Votifier v1 lists;
   - `votifier/tokens.json`: a token for NuVotifier v2 lists;
   - `votes.json`: your vote sites and what voting gives;
   - `crates/vote.json` and `crates/legendary.json`: two example crates;
   - `buttons/`: example buttons for the crate screens.
2. **Set up voting:** see [Voting](voting.md).
3. **Place crates:**
   - take a **Crate** block from the creative tab, place it, look at it and run `/crate set <crate>`;
   - use the **Crate Configurator** to pick its model.
4. **Set your spawn** with `/setspawn`. New players and respawning players appear on that exact block (see [Spawn and teleports](teleports.md)).
5. **Choose commands:** pick which commands are on in `config/townhall-common.toml` (see [Permissions](permissions.md)).

---

**Need help or have an idea?** Join the [Discord](https://discord.com/invite/tg8KJkvxUn). **Like the mods?** You can support development on [PayPal](https://paypal.me/KameronBENNETT672).

[Wiki home](../README.md) · [Shopfront](../shopfront/README.md) · [Townhall](../townhall/README.md)
