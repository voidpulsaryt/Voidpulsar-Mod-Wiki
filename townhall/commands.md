# Commands

Every command can be set to `EVERYONE`, `OP` or `DISABLED` in `config/townhall-common.toml`. If another mod already has a command with the same name, Townhall steps aside.

## Voting and crates

- `/vote`, `/votetop [month|all]`, `/votes [player]`, `/voteparty`
- `/daily`, `/daily claim`: daily login rewards
- `/keys`, `/crates`
- Admin: `/townhall info|reload|editor|applyedits|commands|fakevote|testvote|setparty`, `/crate give|givevirtual|giveall|set|config|list|preview|open`

## Teleports

- `/home [name]` (opens a list screen), `/homes`, `/sethome [name]`, `/delhome <name>`
- `/spawn`, `/setspawn`
- `/warp [name]` (opens a list screen), `/warps`, `/setwarp`, `/delwarp`
- `/tpa [player]` (opens a list screen with To and Here buttons), `/tpahere`, `/tpaccept`, `/tpdeny`, `/tpacancel`
- `/back` (also after death), `/rtp`
- Admin: `/tpall`, `/tphere <player>`, `/tpoffline <player>`

## Players

- `/heal`, `/feed`, `/fly`, `/god`, `/gm <0-3>`, `/gmc`, `/gms`, `/gma`, `/gmsp`, `/speed <1-10> [walk|fly]`, `/repair [all]`
- `/invsee`, `/ec [player]`, `/workbench`, `/trash`, `/clearinventory`, `/inventory` (a personal backpack)
- `/kit [name]`, `/kit create <name> [cooldown]` (saves your hotbar), `/kit restrict <name> true|false` (rank-only kits, see [Permissions](permissions.md)), `/kit delete`, `/kits`

## Items (the item in your hand)

`/rename`, `/addlore`, `/setlore <line>`, `/removelore <line>`, `/glow`, `/unbreakable`, `/skull <player>`

## Chat

`/r`, `/nick`, `/broadcast`, `/afk`, `/seen`, `/playtime`, `/motd`, plus custom join, first-join and leave messages.

## Moderation

- `/mute`, `/tempmute <player> <30m|12h|7d>`, `/unmute`, `/tempban <player> <time> [reason]`
- `/freeze`, `/vanish` (hidden from the tab list and the world), `/staffchat`, `/sudo`
- `/clean`, `/cleanh`, `/delete <radius> [all]`

## World

`/day`, `/night`, `/sun`, `/rain`, `/thunder`

## Money and claims

See [Money and claims](money-and-claims.md): `/balance`, `/pay`, `/eco`, `/claims`.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
