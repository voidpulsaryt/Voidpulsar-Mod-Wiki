# Permissions, LuckPerms and FTB Ranks

Each command has a node `townhall.command.<name>`, e.g. `townhall.command.home`, registered through NeoForge's permission API.

- **Without a permission mod:** each command's config setting decides (`EVERYONE` or `OP`).
- **With LuckPerms:** the config setting is only the default, and anything you set in LuckPerms wins. Operators no longer get everything automatically.
- **With FTB Ranks** (1.6.0+): Townhall asks FTB Ranks directly for every node, so extra nodes like `townhall.nick.color` work too. Put them in a rank in `ranks.snbt` (`townhall.nick.color: true`) and run `/ftbranks reload`.
- **`ignorePermissionMods = true`:** Townhall uses only its config.
- **`DISABLED` always wins:** the command isn't added at all (needs a restart).

`/townhall commands` lists every command with its node and a click-to-copy button.

## Extra nodes

| Node | Allows |
|---|---|
| `townhall.vanish.see` | Seeing vanished staff |
| `townhall.bypass.warmup` | Skipping the teleport warm-up (1.6.0+) |
| `townhall.bypass.cooldown` | Skipping cooldowns: teleports, `/rtp` and kits (before 1.6.0 it skipped warm-ups too) |
| `townhall.kit.<kit>` | Taking a restricted kit (1.6.0+) |
| `townhall.kit.all` | Taking every restricted kit |
| `townhall.staff` | Staff chat |
| `townhall.ec.others`, `townhall.heal.others`, `townhall.fly.others` | Using those on other players |
| `townhall.nick.color` | Colour codes in nicknames |
| `townhall.invsee.edit` | Changing items in `/invsee` |
| `townhall.crate.preview` | Seeing a crate's prizes (everyone by default) |
| `townhall.crate.configure` | Changing crate models, rotation and settings (operators by default) |
| `townhall.crate.remove` | Removing crates (operators by default) |

Example:

```text
/lp group default permission set townhall.command.fly true
/lp group admin permission set townhall.crate.configure true
```

## Number permissions (1.6.0+)

These take a number instead of true or false. When one isn't set, the config value applies. When several of a player's ranks set one, the highest number counts.

| Node | What the number is | Unset |
|---|---|---|
| `townhall.homes.max` | How many homes the player may set | `maxHomes` (`maxHomesOp` for operators) |
| `townhall.teleport.warmup` | Seconds to stand still before a teleport | `warmupSeconds` |
| `townhall.teleport.cooldown` | Seconds between teleports | `cooldownSeconds` |

LuckPerms keeps numbers as meta:

```text
/lp group vip meta set townhall.homes.max 6
/lp group vip meta set townhall.teleport.warmup 1
```

In FTB Ranks they're plain values in the rank:

```text
vip: {
	name: "VIP"
	power: 50
	condition: "rank_added"
	townhall.homes.max: 6
	townhall.teleport.warmup: 1
}
```

## Kits for one rank (1.6.0+)

Kits are open to everyone until you restrict one: `/kit restrict vipkit true`. Then only players with `townhall.kit.vipkit` (or `townhall.kit.all`) can take it, and `/kits` hides it from everyone else. Without a permission mod, restricted kits are for operators. `/kit restrict vipkit false` opens it again.

```text
/lp group vip permission set townhall.kit.vipkit true
```

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
