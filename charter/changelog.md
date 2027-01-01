# Changelog

## Charter 2.1.0: Ranks

Only the server needs updating. LuckPerms and FTB Ranks stay optional.

- **Claim chunks per rank:** `charter.claims.bonus`, a number permission, adds chunks on top of the starting, earned and bought ones. The chunks follow the rank, so a store only has to give the rank, and a refund takes them away with it. `/charter allowance` still works for one-off gifts.
  - LuckPerms: `/lp group rank5 meta set charter.claims.bonus 8`.
  - FTB Ranks: `charter.claims.bonus: 8` in the rank in `ranks.snbt`. Charter reads FTB Ranks directly, because FTB Ranks doesn't answer NeoForge's permission system.
  - When several ranks set it, the highest number counts.
- **Over the limit:** if a player's allowance drops below what they've claimed (a rank removed, a refund), their claims are kept, but they can't claim more until they're back under it. `/claim` and the claim message say how many to give up.
- New tests: no rank means no bonus; claims are kept over the limit and new ones refused; and, with FTB Ranks installed, the highest of two ranks counts and the chunks go when the player leaves the rank. 37 tests in all.

## Charter 2.0.0: Government and maps

Released 28 December 2026.

Update the server and every client together.

- **The big map.** `/town map`, or **Full map** on the Land tab, opens a full-screen map. It shows the land around you as your game has loaded it, with towns, nations, allies, enemies and personal claims drawn over it and town names on their land. Drag to look around and scroll to zoom. Click wilderness to claim it, or shift-click your own land to give it up. Drag with the right mouse button to pick a box of chunks and claim them all at once: only chunks that join your land are taken, nearest first, until the money or allowance runs out. You can claim up to 16 chunks from where you stand. The chat map is now `/town map chat`.
- **Town levels count land and age.** Towns earn points: 10 for each resident, 1 for each chunk, and 1 for each day since founding (up to 60). The levels run from Settlement to Metropolis. Besides bonus land and outposts, each level now brings **warps**, a **discount on upkeep** (up to 20%) and **effects in town**: residents get Haste, then Speed, then Regeneration while they're on their own town's land, but not while it's besieged. When a town reaches a new level, the whole server is told, and residents see a title and a list of the new perks. The Town tab shows the points, a bar to the next level and the perks. Everything is in the new `levels` section of the config.
- **Warps.** `/town warp set <name>` saves a spot in town, for 2 gold from the town bank. `/town warp <name>` goes there, and `/town warp <town>:<name>` goes to another town's warp, if its spawn is public. `/town warps` lists them. How many a town may have depends on its level. There's a new **Places** tab for warps and outposts.
- **Outposts have names.** `/town set outpostname <name>` names the outpost you're in, and `/town outpost <name>` goes there.
- **Ranks in the screen.** The new **Ranks** tab lists the town's ranks and what each may do. The mayor switches permissions on and off with a click and makes or deletes ranks. Anyone allowed to manage ranks can give and take them there. There are three new permissions: warps, notices and stalls (assistants get all three). A rank with no permissions now stays until it's deleted, with `/town rank delete <rank>`, and `/town rank new <rank>` makes an empty one.
- **Elections.** Any resident can call an election with `/town election start`. The mayor and their assistants can call one at any time; anyone else must wait a week after the last. For a day, residents stand with `/town election stand` and vote with `/town election vote <name>`, or by clicking a name in the People tab. They can change their vote until the end. Most votes wins, and a tie keeps the mayor. The old mayor becomes an assistant.
- **A mayor who's away.** If the mayor hasn't played for 14 days, the town elects a new one by itself. With elections off, the best-ranked resident who's still around takes over. Set the days with `mayorAwayDays` (0 turns it off).
- **The notice board.** `/town notice add <text>` pins a notice for every resident, up to five at a time. The oldest comes down when a sixth is pinned, and notices come down by themselves after 14 days. Residents see the board in chat when they log in, along with any election, and in the new **Notices** tab. Pinning needs the notices permission.
- **Chat channels.** `/tc`, `/nc` or `/ac` on their own switch your chat so that everything you type goes to your town, nation or allies. Type the same command again to go back to public chat.
- **Nations.** The capital may claim 8 more chunks and pays 10% less upkeep. A nation's upkeep is now 1 gold plus 5 iron for every member town after the capital. **Allies stand together in war.** When your ally is at war, its enemies are your enemies too: you can fight them, and you join sieges on your ally's side, as attackers or defenders. A nation allied to both sides stays out. Turn this off with `alliesJoinWars`.
- **Shopfront: town stalls.** A resident who rents a plot in Shopfront's Market can make it a town stall with `/town stall add`, standing on it. The town bank pays its rent each new day, before it would run out. Residents whose rank has the stalls permission, and the mayor, are taken on as its managers, and they're let go again if they lose the rank. `/town stalls` lists them, and the Bank tab shows them. The stall goes back to its renter if they leave the town or run `/town stall remove`.
- **Sales tax.** `/town set salestax <percent>` (up to 10%) takes a share of what residents' shops sell, collected on the next new day with the other taxes. It counts Lightman's Currency traders anywhere, Shopfront's included. The mayor doesn't pay it.
- **Web maps.** Towns, nations and personal claims are drawn on **BlueMap**, **squaremap** and **Dynmap** if one of them is installed. Each town is an outline in its colour with a border in its nation's colour, holes included, and clicking it shows the mayor, residents, level and nation. They're redrawn within seconds of any change. See the `webMaps`, `webMapPlots` and `webMapOpacity` settings. (Dynmap has no official NeoForge 1.21.1 build, so this is for ports of it.)
- **The town screen** is a little taller to fit the Ranks, Places and Notices tabs. The Bank tab has the sales tax and stalls, and the People tab has the election.
- **Upgrading.** Town levels moved to a new `levels` section of the config, so a server that changed them gets the new defaults. Copy your lines into the new section to keep yours: lines with only five parts (residents|name|title|bonus|outposts) still work, counting residents as before.
- New tests for levels and perks, warps and notices, elections and an away mayor, chat channels, capitals, upkeep and allies at war, sales tax, town stalls, and web map outlines. 34 tests in all.

## Charter 1.1.1: News by post

Released 28 December 2026.

- **News by post.** Players who are offline when the day's taxes and upkeep are collected now get a letter from their town: a tax they couldn't pay (or had to leave over), a plot that went back to the town, and, for the mayor, a town in debt or that missed its upkeep. When a town falls, every resident who wasn't online gets a letter too. Turn it off with `dailyNotices` in the `mail` section of the config.
- **Townhall's lobby** never has towns or personal claims, whatever `noTownDimensions` says.
- The CurseForge page moved to [curseforge.com/minecraft/mc-mods/charterlc](https://www.curseforge.com/minecraft/mc-mods/charterlc).
- New test for news by post. 26 tests in all.

## Charter 1.1.0: Sieges

Released 22 December 2026.

- **Sieges.** The leader or an assistant of a nation at war can besiege an enemy town with `/nation siege <town>`, paid from the nation bank. For the next 20 minutes, attackers standing in the town's land fill a capture bar and defenders standing there empty it, shown as a boss bar to both sides. Fill it and the attackers take 25% of the town bank; hold out and the town keeps what the siege cost. Both sides can fight inside the town during the siege. Peaceful towns and neutral nations can't be besieged, a resident must be online, and a town gets a 24-hour cooldown after a siege. Everything is set in the new `sieges` section of the config. `/siege` lists sieges in progress, and operators can end one with `/charter endsiege <town>` (the attackers get their money back, as they do if the server stops mid-siege).
- The town screen, post office and parcel screen now look like vanilla containers, the same as Shopfront's and Townhall's. Rules that are switched on show in green, and the open tab looks pressed in.
- **Config button.** Charter's settings can now be changed from the Mods list in game, with a readable name for every setting.
- NeoForge's update checker now finds new versions.
- New test for sieges. 25 tests in all.

## Charter 1.0.0

Released 22 December 2026.

The first release.

### Towns and nations
- Found a town, claim land chunk by chunk (or a square around you, or as you walk), and manage it from the town screen or with commands.
- Town bank, daily tax (fixed or a percentage), plot, shop and embassy taxes, daily upkeep and debt.
- Ranks (assistant, sheriff, recruiter, builder, or your own from twelve permissions), titles, surnames and tags.
- Levels from Settlement to Metropolis, outposts, bought bonus chunks, merging towns, outlaws, trusted players and jail with bail.
- Who may build, break, switch and use items, for residents, nation members, allies and outsiders. PvP, explosions, fire, monsters, open, public spawn and peaceful switches.
- Nations with a capital, bank, tax, allies, enemies, neutrality, assistants, a spawn and a tag. Enemies can fight anywhere unless a town is peaceful.
- Town, nation and ally chat, top lists, prices and a land map in chat.

### Plots
- Sell or hand out plots, alone or in groups. Owners set their own permissions and friends.
- Types: shop, embassy, arena, inn, farm, wilds and jail.

### Personal claims
- Claim land outside towns, earn more chunks by playing, buy more, and trust others with doors, chests or everything.
- Server land for spawn and roads, and `/charter importflan` to move Flan claims over.

### Mail
- Post boxes with a flag, a postman, letters, parcels with cash on delivery, and courier contracts.

### Everything else
- Towns and claims on Xaero's World Map, Xaero's Minimap and JourneyMap.
- Works with Lightman's Currency (or emeralds without it), Shopfront and Townhall.
- `/charter editor`: edit the config on the website and apply it without a restart. `/charter reload` takes changes made to the file by hand.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
