# Voting

![Votifier built in](https://raw.githubusercontent.com/voidpulsaryt/Townhall-images/main/09-votifier-built-in.png)

Townhall has its own vote listener, so server lists send votes straight to your NeoForge server.

- **Protocols:** it speaks **Votifier v1** (RSA keys) and **NuVotifier v2** (tokens), so any server list works.
- **Safety:** NuVotifier votes are signed and challenge-checked, forged votes are refused, and a list sending the same vote twice counts once.

## Setting up

1. **Open the port:** open the vote port (default **8192**, TCP) in your host's panel or firewall. Change it with `port` in `config/townhall-common.toml`.
2. **Register on each list:** on each server list, enter your server address, the vote port, and either the public key (v1) or the token (v2). `/townhall info` shows both with click-to-copy buttons.
3. **Add your links:** put your vote links in `votes.json` under `sites`. They're what players see in `/vote`.
4. **Test it:**
   - `/townhall testvote <player>` sends a real vote through the listener;
   - `/townhall fakevote <player> [list]` hands out a vote without the network.

Already used Votifier? Drop your old keys into `config/townhall/votifier/` and the lists keep working.

## votes.json

```json
{
  "sites": [{"name": "PlanetMinecraft", "url": "https://..."}],
  "broadcast": "&6{player} &evoted on &6{service}&e! &7(/vote)",
  "perVote": [ {"type": "key", "crate": "vote", "count": 1}, {"type": "money", "amount": "5i"} ],
  "offlineVotes": true,
  "duplicateMinutes": 5,
  "streaks": { "graceHours": 36, "rewards": { "7": [ ], "30": [ ] } },
  "party": { "every": 50, "rewards": [ ] },
  "reminder": { "minutes": 60, "onJoin": true }
}
```

- **offlineVotes:** votes for offline players are handed out when they join.
- **streaks:** days in a row with at least one vote. A reward is given on the exact day listed.
- **party:** every `every` votes server-wide, everyone online gets the party rewards.

## Reward types

These work for votes, streaks, parties and crate prizes.

| type | fields | gives |
|---|---|---|
| `item` | `item`: `{"id": "...", "count": n, "components": {...}}` | any item |
| `command` | `command` (`{player}` is replaced) | runs a server command |
| `money` | `amount`, e.g. `"5g"` | money into the player's Lightman's Currency bank |
| `key` | `crate`, `count` | crate keys (virtual if the inventory is full) |
| `xp` | `levels` or `points` | experience |
| `claim_blocks` | `amount` | Flan bonus claim blocks |
| `market_rent` | `periods` | Shopfront free rent on every plot they rent |
| `promote` | `hours` | Shopfront shop promotion |
| `message` | `text` | a chat message |

## Player commands

`/vote`, `/votetop [month|all]`, `/votes [player]`, `/voteparty`.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
