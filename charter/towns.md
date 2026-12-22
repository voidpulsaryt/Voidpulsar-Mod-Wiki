# Towns

![The town screen: level, land, bank, tax and upkeep](/images/charter/town-overview.webp)

## Founding and land

`/town new <name>` founds a town where you stand, for 10 gold by default. Each extra chunk costs 1 gold from the town bank. Claim from the **Land** tab of `/town` by clicking wilderness next to your town, or with:

- `/town claim`: the chunk you stand in;
- `/town claim rect <radius>`: a square around you;
- `/town claim auto`: claim as you walk (run it again to stop);
- `/town unclaim`: give a chunk back. Shift-click your land on the map does the same.

New land must touch the town. Towns of different nations must keep 2 chunks of wilderness between them. Towns can't claim server land, someone else's personal claim or a Flan claim. A resident's own personal claim becomes their plot when the town takes it.

**How much land:** 8 chunks, plus 4 for every resident after the mayor, plus the level bonus, plus your nation's level bonus, plus bought chunks (`/town buy bonus <n>`, 2 gold each).

## Outposts

`/town claim outpost` claims land that doesn't touch the town, for 5 gold. It saves the spot you stand on as a teleport point: `/town outpost [number]`. How many outposts a town may have depends on its level.

## Money

- **The bank:** anyone in the town can pay in with `/town deposit`. Taking money out (`/town withdraw`) needs the mayor or a rank with the withdraw permission.
- **Tax:** `/town tax <amount>` charges every resident each day (up to 5 gold). The mayor and residents with a rank don't pay. With `/town toggle taxpercent` the tax is a percentage of each resident's money instead (up to 25%, and no more than 10 gold a day).
- **Plot taxes:** `/town set tax plot|shop|embassy <amount>`, paid daily by plot owners (see [Plots](plots.md)).
- **Upkeep:** every town pays 5 iron a day, plus 1 iron for each chunk. Peaceful towns pay 25% more.
- **Debt:** a town that can't pay its upkeep goes into debt. While in debt it can't claim land or take money out. When it owes more than 7 days of upkeep, it falls and its land is freed.

A new day comes every 24 real hours: taxes come in first, then nation taxes, then upkeep. The **Town** tab shows when.

## People and ranks

- `/town invite <player>`, `/town join <town>`, `/town leave` and `/town kick <player>`.
- **Ranks:** towns start with four. **Assistant** can do everything except take money out and change ranks. **Sheriff** can outlaw, jail and kick. **Recruiter** can invite. **Builder** can claim land and manage plots.
- `/town rank add|remove <player> <rank>` gives and takes ranks. `/town ranks` lists them.
- `/town rank perm <rank> <permission> on|off` changes a rank or makes a new one. The permissions are invite, kick, claim, plots, tax, settings, withdraw, spawn, outlaw, jail, mail and ranks.
- `/town set mayor <player>` hands the town over. The old mayor becomes an assistant.
- **Titles:** `/town set title|surname <player> <text>` adds a title or surname to a resident's name in chat.
- **Tags:** `/town set tag <tag>` shows a short tag in chat instead of the town's name.

## Levels

Towns grow as residents join:

| Residents | Level | Mayor's title | Bonus chunks | Outposts |
|---|---|---|---|---|
| 1 | Settlement | Founder | 0 | 0 |
| 2 | Hamlet | Elder | 2 | 1 |
| 6 | Village | Mayor | 6 | 1 |
| 10 | Town | Mayor | 12 | 2 |
| 14 | Large Town | Mayor | 18 | 2 |
| 20 | City | Lord Mayor | 26 | 3 |
| 24 | Large City | Lord Mayor | 34 | 3 |
| 28 | Metropolis | Governor | 44 | 4 |

Servers can change the levels in the config.

## Spawn and visiting

`/town spawn [town]` teleports you there (once every 30 seconds). Other towns' spawns are open to visitors while their **Public** switch is on. `/town set spawn` moves the spawn.

## Merging and ending a town

- **Merging:** `/town merge <town>` offers to take another town in. If its mayor accepts with `/town merge accept`, its people, land and bank join your town.
- **Ending:** `/town delete` ends your town, frees its land and pays the bank to the mayor.

## Chat and lists

- `/tc <message>` talks to your town.
- `/town mail <message>` sends a letter to every resident.
- `/town list`, `/town top residents|land|bank`, `/town online`, `/town info [town]`, `/town here`, `/town map` and `/town prices`.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
