# Permissions and LuckPerms

Each command has a node `townhall.command.<name>`, e.g. `townhall.command.home`, registered through NeoForge's permission API.

- **Without a permission mod:** each command's config setting decides (`EVERYONE` or `OP`).
- **With LuckPerms:** the config setting is only the default, and anything you set in LuckPerms wins. Operators no longer get everything automatically.
- **`ignorePermissionMods = true`:** Townhall uses only its config.
- **`DISABLED` always wins:** the command isn't added at all (needs a restart).

`/townhall commands` lists every command with its node and a click-to-copy button.

## Extra nodes

| Node | Allows |
|---|---|
| `townhall.vanish.see` | Seeing vanished staff |
| `townhall.bypass.cooldown` | Skipping warm-ups and cooldowns |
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

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
