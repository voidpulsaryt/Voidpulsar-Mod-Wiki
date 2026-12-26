# The lobby

![The lobby: a floating island with a round plaza, a gate, a crate court, a notice board and a garden](../images/townhall/lobby-overview.webp)

Townhall 1.5.0 and newer come with a lobby: a dimension of its own, `townhall:lobby`, with a floating island in it. It's built the first time the server starts, and new players begin there.

## What's in it

- **The spawn pad** in the middle of the plaza, where players arrive. They face north, toward the gate.
- **The gate**, north of the plaza. Walk through it to go to `/spawn`. If `/setspawn` was used inside the lobby, the gate goes to the overworld's spawn instead.
- **The crates**, to the east: the vote crate and the legendary crate, already set up and ready to open. They're only placed if those crates exist in `config/townhall/crates/` when the lobby is built.
- **A notice board**, to the west, with the main commands on it.
- **A garden** with benches, to the south.

![From the spawn pad, looking at the gate](../images/townhall/lobby-gate.webp)

![The crate court](../images/townhall/lobby-crates.webp)

## Commands

| Command | Who | What it does |
|---|---|---|
| `/lobby` | Everyone | Go to the lobby, with the usual warm-up |
| `/setlobby` | Operators | Make where you're standing in the lobby the place `/lobby` lands you |
| `/setlobby reset` | Operators | Go back to landing on the spawn pad |
| `/setlobby rebuild` | Operators | Put the default lobby back, crates included. Anything built around it is cleared |

## Game mode

Players are in **adventure mode** in the lobby. They can open crates, read signs and walk about, but not break or place blocks. When they leave, by the gate, `/spawn`, `/home` or any other way, they get back the game mode they had.

Operators, and anyone you give `townhall.lobby.build`, keep their own game mode there. Set `gameMode` to `SURVIVAL` or `CREATIVE` for a different lobby mode, or `KEEP` to leave game modes alone.

## Protected and safe

- **Nobody can break or place blocks** in the lobby without `townhall.lobby.build`, and explosions do no harm there (`protect`).
- **Nobody takes damage or gets hungry**, and anyone who falls off the island is put back on the spawn pad (`safe`).
- **No homes:** players can't use `/sethome` in the lobby.
- **`/rtp` from the lobby** picks a spot in the overworld.
- **No mobs** spawn there, it's always midday, and it never rains.

## Who starts there

All in the `[lobby]` section of `townhall-common.toml`, or the [config editor](/config):

| Setting | Default | What it does |
|---|---|---|
| `enabled` | `true` | Off: `/lobby` stops working and nobody is sent there |
| `newPlayersStartHere` | `true` | Players joining for the first time start in the lobby, instead of on the `/setspawn` block |
| `everyJoin` | `false` | Everyone starts in the lobby each time they join. `/back` takes them to where they logged out |
| `respawnHere` | `false` | Players who die without a bed or respawn anchor come back in the lobby |
| `gameMode` | `ADVENTURE` | The game mode in the lobby: `KEEP`, `ADVENTURE`, `SURVIVAL` or `CREATIVE` |
| `protect` | `true` | Only `townhall.lobby.build` may build there; explosions do no harm |
| `safe` | `true` | No damage or hunger, and falls go back to the spawn pad |
| `build` | `true` | Build the default lobby on first start. Off: an empty void, for your own |
| `addCrates` | `true` | Put the vote and legendary crates in the default lobby when it's built |

## Building your own

Turn `build` off before the first start for an empty void with just a small platform under the spawn point, or build over the default one as an operator. Then stand where players should arrive and use `/setlobby`.

The default lobby is built once. Changing `build` or `addCrates` later doesn't touch it: use `/setlobby rebuild` for that.

## With other mods

- **Charter:** players can still use Charter's claim and town commands while standing in the lobby. If you use both mods, keep in mind the lobby isn't a place for claims.
- **Shopfront:** the lobby is a good spot for a Shop Terminal. Place one there as an operator.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
