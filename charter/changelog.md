# Changelog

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
