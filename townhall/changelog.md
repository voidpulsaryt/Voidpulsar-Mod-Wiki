# Changelog

What changed in each version of Townhall, newest first. Downloads are on [CurseForge](https://www.curseforge.com/minecraft/mc-mods/townhall/files).

## Townhall 1.6.0: Ranks

For Minecraft 1.21.1, NeoForge 21.1.197+. Lightman's Currency, Shopfront, Flan, LuckPerms and FTB Ranks stay optional. Only the server needs updating.

### Ranks
- **FTB Ranks works for every node.** FTB Ranks doesn't answer NeoForge's permission system, so before this it could only grant commands, and nodes like `townhall.nick.color` were ignored. Townhall now asks FTB Ranks directly, and its answer comes first. LuckPerms works as before.
- **Homes per rank:** `townhall.homes.max`, a number permission. Unset, `maxHomes` (or `maxHomesOp` for operators) applies.
- **Warm-up and cooldown per rank:** `townhall.teleport.warmup` and `townhall.teleport.cooldown`, in seconds. Unset, the config values apply.
- **Warm-up and cooldown bypass are separate now.** The new `townhall.bypass.warmup` skips the teleport warm-up. `townhall.bypass.cooldown` now skips only cooldowns (teleports, `/rtp` and kits). **If a rank used `bypass.cooldown` to skip warm-ups too, give it `townhall.bypass.warmup` as well.**
- **Kits per rank.** `/kit restrict <kit> true` makes a kit need `townhall.kit.<kit>` (or `townhall.kit.all`); `/kit restrict <kit> false` opens it to everyone again. Without a permission mod, restricted kits are for operators. `/kits` lists only the kits a player may take.
- **When several ranks set a number, the highest counts**, whatever the ranks' order. On LuckPerms the numbers are meta: `/lp group vip meta set townhall.homes.max 6`. In FTB Ranks' `ranks.snbt` they're plain values: `townhall.homes.max: 6`.

### Tests
- New tests: without ranks the config decides; restricting a kit keeps its items and blocks players without the node; and, with FTB Ranks installed, two ranks where the highest homes number wins, nick colours, the warm-up bypass without the cooldown bypass, a rank's own cooldown and a rank-only kit. 42 tests in all. The FTB Ranks test was run with FTB Ranks 2101.1.5 installed.

## Townhall 1.5.0: The lobby

Released 25 December 2026.

Update the server and every client together: the lobby is a new dimension.

### The lobby
- A lobby dimension, `townhall:lobby`: a floating island with a round plaza and a spawn pad, built the first time the server starts. Walk through the gate to the north to go to `/spawn`. The vote and legendary crates are to the east, a notice board to the west, and a garden to the south. See [The lobby](lobby.md).
- `/lobby` takes anyone there, with the usual warm-up.
- `/setlobby` sets where `/lobby` lands you; `/setlobby reset` and `/setlobby rebuild` (operators).
- New players start in the lobby by default. The new `[lobby]` settings can also send everyone there on every join or after dying without a bed, or turn the lobby off.
- Adventure mode in the lobby, with each player's own game mode given back when they leave. Ops and the new `townhall.lobby.build` node keep theirs and can build.
- Protected and safe: no breaking or placing, no explosion damage, no damage or hunger, and falling off puts you back on the spawn pad.
- No homes in the lobby, and `/rtp` from it picks a spot in the overworld.

### Also
- The wiki moved to www.voidpulsemods.dev. The Mods list link, update checker and config editor link go there now.

## Townhall 1.4.0: Daily Rewards

Released 22 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+. Lightman's Currency, Shopfront and Flan stay optional.

### New
- **Daily rewards.** `/daily` opens a calendar with a reward for each day of a login streak. Claim once a day to keep the streak; miss a day and it starts again from day 1. Set the rewards in the new `config/townhall/daily.json`, using the same reward types as votes, and choose whether the last day repeats or the week starts over. Players get a clickable reminder on join, and `/daily claim` claims without the screen. The command is in the voting group and open to everyone by default.
- **Config button.** Townhall's settings can now be changed from the Mods list in game, with a readable name for every setting.
- **Vote party bar.** A purple boss bar shows the votes so far towards the next vote party. By default it appears for 30 seconds after each vote and to anyone who runs `/voteparty`; set `party.bossbar` in `votes.json` to `always` or `off`, and `bossbarSeconds` for how long it stays.
- **Crate effects.** Each crate style has its own sound and particles when a key goes in, and a bigger burst when the prize lands: sparkles from rare up, fireworks from epic, and a totem burst for legendary prizes. Only when opened at a crate block.
- The mod's info in the Mods list links to the wiki, and NeoForge's update checker now finds new versions.

### Look
- Every screen (crates, homes, warps, teleport requests, money, claims and the crate configurator) now looks like a vanilla container, the same as Shopfront's: grey panels, dark text, vanilla buttons and item slots.
- Crate gems are shaded like vanilla gems: emerald for Classic, gold for Iron, ruby for Royal, amethyst for Arcane and ender green for Ender. Supply crates have a paper shipping label.
- The money screen's "nothing yet" message no longer runs off the edges.
- Removed the old crate model and four textures nothing used.

### Tests
- New tests: daily rewards (claiming, streaks and missed days) and the vote party bar showing and hiding. 35 tests in all.

## Townhall 1.3.0

Released 21 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+. Lightman's Currency, Shopfront and Flan stay optional.

### Live config editor
- **`/townhall editor`** gives you a link to the config editor on the website with your server's current settings loaded. Change things in your browser, then run the command the page gives you: **`/townhall applyedits <code>`**. Like LuckPerms' web editor, there's nothing to host and no restart.
  - Every value is checked against the setting's type and range. Bad values are refused and listed, and so are settings your version doesn't have.
  - **Applies at once:**
    - who can use each command (everyone or ops), with every player's command list refreshed;
    - teleport, chat and Flan settings.
  - **Changes to the vote listener** (on/off, host, port) restart it on the spot.
  - **Switching a command fully on or off** takes `/reload` or a restart, and the reply says so.
  - Long sets of changes are split into several chat-sized commands, or one command for the console.
  - Who applied what is written to the server log.
- **`/townhall reload` now re-reads `townhall-common.toml` too**, not just the vote and crate files, and reports what changed.
- A new setting, `editorUrl` in the editor section, in case you host your own copy of the editor.

## Townhall 1.2.1

Released 20 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+. Lightman's Currency, Shopfront and Flan stay optional.

### Spawn
- **`/setspawn` now means that exact block.** New players, and players respawning without a bed or respawn anchor, appear exactly where `/setspawn` was used, facing the same way.
  - Vanilla puts you on the highest block nearby instead, which breaks spawns indoors, under a roof or on a platform.
  - The spawn is saved at the centre of the block you stand on, at your exact height.
  - Beds and respawn anchors still work as normal.
  - Turn it off with `exactSpawn = false` in the teleport section of the config.
- Respawning at the spawn doesn't overwrite `/back`, so `/back` still takes you to where you died.

### Fixes
- **Floating crate names are no longer half hidden.** The text and its background plate fought over the same depth, so parts of the name flickered away. The plate is now drawn first and the text just in front of it.
- **Labels no longer cut off:**
  - the crate screen's **Open** button;
  - **Strongbox** and **Reliquary** in the Crate Configurator;
  - **Group** on the claims Trust tab.
- **Claims overview:** the "Your claims" heading no longer overlaps the claim-block bar.

## Townhall 1.2.0

Released 16 December 2026.

### Configurable crate menus
- Reusable JSON button definitions, fixed slots, icons, lore, click commands/messages, and native open/refresh/catalog/close actions.
- Public paginated /crates catalog, configurable visibility and icon, opt-in remote opening.
- Separate physical/virtual key counts, refresh controls and persistent per-player opening statistics.
- Prizes use all unreserved cells; weighted draws use 64-bit totals and reject all-zero profiles.
- Menu requests are server-authoritative, tied to the original crate and loaded config revision. Menu commands execute as the player.
- Session-scoped roll completion prevents an older screen closing from completing a newer spin.

### Block management
- Configurator tabs for models, reward profiles and settings.
- Enable/disable opening, toggle the label, and set/reset custom display text.
- Survival recovery retains model and safe configuration; placement restores profile/settings for authorized staff.
- Both client and server require version 1.2.0 because the menu payload format changed.

## Townhall 1.1.0

### Crates and configuration
- Six new, distinct crate models, with unique block geometry, pixel textures, inventory previews, light levels and facing.
- Crate Configurator item and `/crate config` with interactive model selection, rotation and a confirmed removal action.
- Persistent blockstate style; changing appearance does not recreate a crate or alter reward assignment.
- Operator-default configure and remove permission nodes. Protected removal uses normal server break handling; survival recovery gives a standard crate.
- More compact, depth-tested floating labels and piston protection.

### Menus
- Consistent slate/amber styling and high-contrast controls for homes, warps, teleport requests, claims, economy, reward preview, and crate rolls.
- Improved crate pagination, scroll wheel support, reward reel progress indicator, and more footer spacing.
- Fixed overview claims pagination for the five-row layout.
- Added GameTests for style/rotation state preservation and access restrictions.
- Build updated for the supplied Shopfront 1.17.0 API; Minecraft and NeoForge target unchanged.

## Townhall 1.0.0

First release. For Minecraft 1.21.1, NeoForge 21.1.197+. Optional: Lightman's Currency 2.3.x, Flan, Shopfront 1.16+.

(Developed under the name VoteVault. If you tried a VoteVault test build, delete its `config/votevault` folder and `votevault-common.toml`. Townhall uses `config/townhall/` and `townhall-common.toml`, and its permission nodes start with `townhall.`.)

### Voting
- A built-in vote listener for server lists: Votifier v1 (RSA keys) and NuVotifier v2 (tokens, challenge-checked), on port 8192 by default.
  - Keys and a token are made on first start, and old Votifier keys can be dropped in.
  - Forged or wrongly signed votes are refused, and the list is told why.
- Vote rewards from `config/townhall/votes.json`: items, commands, Lightman's Currency money, crate keys, XP, Flan claim blocks, Shopfront Market rent and shop promotions.
- Votes for offline players are saved and handed out when they join.
- Vote streaks with milestone rewards, and vote parties every N votes.
- Repeated votes from the same list are ignored.
- `/vote` (clickable sites), `/votetop`, `/votes`, `/voteparty`, vote reminders and broadcasts.
- Admin: `/townhall info` (listener status, click-to-copy key and token), `reload`, `testvote` (a real vote over the network), `fakevote`, `setparty`, `commands`.

### Crates
- A Crate block with a floating name, and crate keys (one key item, set per crate). Virtual keys catch what doesn't fit in the inventory.
- Any number of crates in `config/townhall/crates/`, with weighted prizes, five rarities and server-wide announcements.
- **The crate screen:**
  - Preview: every prize as a card in its rarity's colour, with name, chance and contents on hover, your key count and an Open button.
  - Spin: a reel races past a gold marker, slows down and lands on your prize, then shows "You won…" with Open another.
  - The server draws the prize when the key is used. Closing the screen early gives it at once; it's never lost or given twice.
- `/crate give|givevirtual|giveall|set|list|preview|open`, `/keys`.

### Server commands (80+)
- **Teleports:** homes, spawn, warps, teleport requests, `/back` (also after death), `/rtp`, `/tpall`, `/tphere`, `/tpoffline`. Warm-ups and cooldowns.
- **List screens** for `/home`, `/tpa` and `/warp`: search, pages, Go and ✕ buttons, "Set home here", To/Here per player, and Accept/Deny for requests.
- **Players:** `/heal`, `/feed`, `/fly`, `/god`, game-mode shortcuts, `/speed`, `/repair`, `/invsee`, `/ec`, `/workbench`, `/trash`, `/clearinventory`, `/inventory` (backpack), kits with cooldowns.
- **Items:** `/rename`, `/addlore`, `/setlore`, `/removelore`, `/glow`, `/unbreakable`, `/skull`.
- **Chat:** `/r`, `/nick`, `/broadcast`, `/afk` (also automatic), `/seen`, `/playtime`, `/motd`, staff chat, custom join and leave messages.
- **Moderation:** `/mute`, `/tempmute`, `/unmute`, `/tempban`, `/freeze`, `/vanish` (also hidden from the world, not just the tab list), `/sudo`, `/clean`, `/cleanh`, `/delete`.
- **World:** `/day`, `/night`, `/sun`, `/rain`, `/thunder`.
- Includes the command set of Saro's Essentials, with the same names where they don't clash with vanilla (`/clearinventory` instead of `/clear`).

### Money screen (Lightman's Currency)
- `/balance` (also `/bal`, `/money`) opens a screen with three tabs:
  - **Balance:** your bank balance and a history of what Townhall moved.
  - **Pay:** pick a player, type an amount, Send.
  - **Admin:** search anyone, see their balance and history, and Give, Take or Set money.
- `/pay <player> <amount>` and `/eco give|take|set|get` work as commands too.

### Claims screen (Flan)
- `/claims` opens a screen with three tabs:
  - **Overview:** claim blocks earned, bonus, used and left, and every claim you own, with Teleport buttons.
  - **Trust:** put players into your claim's Flan groups, or take them out.
  - **Shop:** buy claim blocks with Lightman's Currency money. The packs and prices are in the config.
- `/rtp` never lands in a claim, and players can't set homes in claims they aren't trusted in (both switchable).

### Permissions
- Every command is set to `EVERYONE`, `OP` or `DISABLED` in `townhall-common.toml`, like Saro's Essentials.
- **LuckPerms:** each command has a node `townhall.command.<name>`. With LuckPerms the config is the default and LuckPerms has the final say. `ignorePermissionMods` makes Townhall use only its config.
- Townhall steps aside when another mod already has a command of the same name.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
