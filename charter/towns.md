# Towns

![The town screen: level and points, perks, land, bank, tax and upkeep](/images/charter/town-overview.webp)

## Founding and land

`/town new <name>` founds a town where you stand, for 10 gold by default. Each extra chunk costs 1 gold from the town bank. Claim on the map (see below), from the **Land** tab of `/town` by clicking wilderness next to your town, or with:

- `/town claim`: the chunk you stand in;
- `/town claim rect <radius>`: a square around you;
- `/town claim auto`: claim as you walk (run it again to stop);
- `/town unclaim`: give a chunk back. Shift-click your land on the map does the same.

### The map

![The big map: terrain, towns, an ally, an enemy, and a box of chunks to claim](/images/charter/big-map.webp)

`/town map`, or **Full map** on the Land tab, opens a map of the land around you, drawn from the chunks your game has loaded. Towns, nations and personal claims are drawn over it in their colours: your town green, your nation dark green, allies blue and enemies red, with each town's name on its land.

- **Drag** to look around and **scroll** to zoom. **Me** brings you back to where you stand.
- **Click** wilderness next to your town to claim it. **Shift-click** your town's land to give it up.
- **Drag with the right mouse button** to pick a box of chunks, then press **Claim**. Only chunks that join your land are taken, nearest first, until the bank or the town's allowance runs out.
- You can claim up to 16 chunks from where you stand. The faint square shows how far.
- `/town map chat` prints a small map in chat instead.

New land must touch the town. Towns of different nations must keep 2 chunks of wilderness between them. Towns can't claim server land, someone else's personal claim or a Flan claim. A resident's own personal claim becomes their plot when the town takes it.

**How much land:** 8 chunks, plus 4 for every resident after the mayor, plus the level bonus, plus your nation's level bonus, plus bought chunks (`/town buy bonus <n>`, 2 gold each).

## Outposts

`/town claim outpost` claims land that doesn't touch the town, for 5 gold. It saves the spot you stand on as a teleport point: `/town outpost [number]`. Name it with `/town set outpostname <name>`, standing in it, and `/town outpost <name>` goes there too. How many outposts a town may have depends on its level.

## Warps

![The Places tab: warps and outposts](/images/charter/town-places.webp)

Warps are named spots in town that residents can teleport to.

- `/town warp set <name>` saves where you stand, for 2 gold from the town bank. Setting a warp's name again moves it for free.
- `/town warp <name>` goes there (the same 30-second wait as `/town spawn`). `/town warp <town>:<name>` goes to another town's warp, if its spawn is public or you're its ally.
- `/town warps` lists the warps and outposts, and `/town warp remove <name>` deletes one.
- The **Places** tab of `/town` does all of this. Setting and removing warps needs the warps permission.
- A town may have one warp to start and more as it levels up (see [Levels](#levels)).

## Money

- **The bank:** anyone in the town can pay in with `/town deposit`. Taking money out (`/town withdraw`) needs the mayor or a rank with the withdraw permission.
- **Tax:** `/town tax <amount>` charges every resident each day (up to 5 gold). The mayor and residents with a rank don't pay. With `/town toggle taxpercent` the tax is a percentage of each resident's money instead (up to 25%, and no more than 10 gold a day).
- **Plot taxes:** `/town set tax plot|shop|embassy <amount>`, paid daily by plot owners (see [Plots](plots.md)).
- **Sales tax:** `/town set salestax <percent>` (up to 10%) takes a share of what residents' shops sold since the last new day: any Lightman's Currency trader they own, Shopfront's included. The mayor doesn't pay it. It needs Lightman's Currency.
- **Upkeep:** every town pays 5 iron a day, plus 1 iron for each chunk. Peaceful towns pay 25% more. Higher levels pay less (see [Levels](#levels)), and a nation's capital pays 10% less.
- **Debt:** a town that can't pay its upkeep goes into debt. While in debt it can't claim land or take money out. When it owes more than 7 days of upkeep, it falls and its land is freed.

A new day comes every 24 real hours: taxes come in first, then nation taxes, then upkeep. The **Town** tab shows when.

## People and ranks

- `/town invite <player>`, `/town join <town>`, `/town leave` and `/town kick <player>`.
- **Ranks:** towns start with four. **Assistant** can do everything except take money out and change ranks. **Sheriff** can outlaw, jail and kick. **Recruiter** can invite. **Builder** can claim land and manage plots.
- `/town rank add|remove <player> <rank>` gives and takes ranks. `/town ranks` lists them.
- `/town rank new <rank>` makes a rank, `/town rank perm <rank> <permission> on|off` changes what it allows (and makes it if it's new), and `/town rank delete <rank>` removes it. The permissions are invite, kick, claim, plots, tax, settings, withdraw, spawn, outlaw, jail, mail, ranks, warps, notices and stalls.
- The **Ranks** tab of `/town` shows every rank, what it allows and who holds it. The mayor switches permissions with a click and makes or deletes ranks there. Anyone with the ranks permission can give and take ranks there.
- `/town set mayor <player>` hands the town over. The old mayor becomes an assistant.

![The Ranks tab](/images/charter/town-ranks.webp)

## Elections

![Voting in the People tab](/images/charter/town-people.webp)

Residents can choose their mayor.

- **Calling one:** `/town election start`, or **Call election** in the People tab. The mayor and assistants can call one at any time; anyone else must wait a week after the last election.
- **Standing and voting:** for the next 24 hours, residents stand with `/town election stand` (`/town election withdraw` to stop) and vote with `/town election vote <name>`. In the People tab, click a candidate's name to vote. Votes can be changed until the end, and `/town election` shows the count.
- **The result:** most votes wins, and a tie keeps the mayor. A new mayor is announced to the whole server, and the old mayor becomes an assistant.
- **A mayor who's away:** if the mayor hasn't played for 14 days, the town starts an election by itself, without them. If nobody stands, or elections are switched off, the best-ranked resident still playing takes over.

The length, the wait between elections and the days away are in the `government` section of the [config](configuration.md).
- **Titles:** `/town set title|surname <player> <text>` adds a title or surname to a resident's name in chat.
- **Tags:** `/town set tag <tag>` shows a short tag in chat instead of the town's name.

## Levels

Towns earn points as they grow: **10 for each resident**, **1 for each chunk** of land, and **1 for each day** since the town was founded (up to 60). Each level brings more land, outposts and warps, a discount on upkeep, and effects for residents while they're on their own town's land:

| Points | Level | Mayor's title | Bonus chunks | Outposts | Warps | Upkeep | Effects in town |
|---|---|---|---|---|---|---|---|
| 0 | Settlement | Founder | 0 | 0 | 1 | full | none |
| 20 | Hamlet | Elder | 2 | 1 | 2 | full | none |
| 60 | Village | Mayor | 6 | 1 | 3 | 5% off | Haste |
| 110 | Town | Mayor | 12 | 2 | 4 | 10% off | Haste |
| 160 | Large Town | Mayor | 18 | 2 | 5 | 10% off | Haste, Speed |
| 240 | City | Lord Mayor | 26 | 3 | 6 | 15% off | Haste, Speed |
| 300 | Large City | Lord Mayor | 34 | 3 | 7 | 15% off | Haste, Speed, Regeneration |
| 380 | Metropolis | Governor | 44 | 4 | 8 | 20% off | Haste II, Speed, Regeneration |

- The **Town** tab shows the town's points, a bar to the next level and what the level brings.
- When a town reaches a new level, the whole server is told, and residents see its name as a title.
- The effects last a few seconds after leaving town land, and stop while the town is under siege.
- A town of 2 is a Hamlet from the start. A town of 6 residents with 40 chunks, three weeks old, has 60 + 40 + 21 = 121 points: a Town.

Servers can change everything in the `levels` section of the [config](configuration.md), effects included (any effect id, with a level: `haste`, `speed:2`, `minecraft:regeneration`).

## Notice board

![The Notices tab](/images/charter/town-notices.webp)

- `/town notice add <text>` pins a notice for every resident. A town can have 5 at a time: pinning a sixth takes down the oldest. Notices come down by themselves after 14 days.
- Residents see the notice board in chat when they log in, along with any election, and in the **Notices** tab of `/town`.
- `/town notices` lists them, numbered, and `/town notice remove <number>` takes one down. Pinning and removing need the notices permission.

## Spawn and visiting

`/town spawn [town]` teleports you there (once every 30 seconds). Other towns' spawns are open to visitors while their **Public** switch is on. `/town set spawn` moves the spawn.

## Merging and ending a town

- **Merging:** `/town merge <town>` offers to take another town in. If its mayor accepts with `/town merge accept`, its people, land and bank join your town.
- **Ending:** `/town delete` ends your town, frees its land and pays the bank to the mayor.

## Chat and lists

- `/tc <message>` talks to your town. `/tc` on its own switches your chat so everything you type goes to the town; type `/tc` again to go back to public chat. `/nc` and `/ac` work the same for your nation and allies.
- `/town mail <message>` sends a letter to every resident.
- `/town list`, `/town top residents|land|bank`, `/town online`, `/town info [town]`, `/town here`, `/town map` (`/town map chat` for a map in chat) and `/town prices`.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
