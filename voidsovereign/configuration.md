# Configuration

The settings are per world, in `voidsovereign-server.toml`. You'll find it in the server's `config` folder.

In single player you can also change them in game: open **Mods** from the pause menu, pick Void Sovereign and press **Config**.

| Setting | Default | What it does |
|---|---|---|
| `owners` | `[]` | Names of the players who may pick Voidborn. Empty means the first to pick it gets it |
| `damageMultiplier` | 1.0 | Multiplies the damage of every void art, weapon art, domain and Avatar strike |
| `abilitiesHitPlayers` | true | Whether any of it can hurt other players |
| `executionKillsPlayers` | true | Whether Absolute Execution kills players outright. If off, they take 10,000 damage |
| `rebirthCooldown` | 180 | Seconds between Void Rebirths. 0 turns Rebirth off |
| `domainCooldown` | 90 | Seconds between Domain Expansions |

## Keeping it for one player

```toml
owners = ["YourName"]
```

## Making it gentler

If the Void is winning a bit too much, start with `damageMultiplier = 0.5` and `executionKillsPlayers = false`. For a server without PvP, set `abilitiesHitPlayers = false`.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

