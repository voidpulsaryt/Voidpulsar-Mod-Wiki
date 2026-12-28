# Commands

`/town` opens the town screen, and `/mail` the post office. Everything on them is also a command. Amounts are written like `5g` or `2g 5i`.

## Towns

| Command | What it does |
|---|---|
| `/town` | Open the town screen |
| `/town new <name>` | Found a town where you stand |
| `/town claim` | Claim the chunk you stand in |
| `/town claim outpost` | Claim an outpost away from the town |
| `/town claim rect <radius>` | Claim a square around you |
| `/town claim auto` | Claim as you walk (again to stop) |
| `/town unclaim` | Give the chunk back |
| `/town map` | Open the big map (`/town map chat` for a map in chat) |
| `/town outpost [number or name]` | Teleport to an outpost |
| `/town warp <name>` / `/town warp <town>:<name>` | Teleport to a warp |
| `/town warp set <name>` / `/town warp remove <name>` | Set or remove a warp |
| `/town warps` | List the warps and outposts |
| `/town buy bonus <chunks>` | Buy extra land for the town |
| `/town invite <player>` | Invite someone to live here |
| `/town join <town>` | Join an open town, or one that invited you |
| `/town leave` | Leave your town |
| `/town kick <player>` | Remove a resident |
| `/town rank add\|remove <player> <rank>` | Give or take a rank |
| `/town rank perm <rank> <permission> on\|off` | Change a rank, or make a new one |
| `/town rank new\|delete <rank>` | Make or delete a rank |
| `/town election` | The election, if one is running |
| `/town election start\|stand\|withdraw` | Call an election / stand for mayor / stop standing |
| `/town election vote <player>` | Vote for a candidate |
| `/town notice add <text>` / `/town notice remove <number>` | Pin a notice / take one down |
| `/town notices` | The notice board |
| `/town ranks` | List the ranks and who holds them |
| `/town deposit <amount>` | Pay into the town bank |
| `/town withdraw <amount>` | Take money out |
| `/town tax <amount>` | Set the daily tax |
| `/town toggle <switch>` | open, public, pvp, explosions, fire, mobs, peaceful or taxpercent |
| `/town perm <group> <action> on\|off` | Who may build, break, switch or use items |
| `/town trust add\|remove <player>` | Treat someone as a resident on your land |
| `/town outlaw add\|remove\|list <player>` | Outlaws are sent away from your land |
| `/town jail <player> <hours>` | Jail someone |
| `/town unjail <player>` | Free a prisoner |
| `/town spawn [town]` | Teleport to a town |
| `/town set spawn` | Move the town spawn here |
| `/town set mayor <player>` | Hand the town over |
| `/town set name <name>` | Rename the town |
| `/town set board <text>` | The town's message |
| `/town set tag <tag>` | A short tag for chat |
| `/town set title\|surname <player> <text>` | A resident's title or surname |
| `/town set tax plot\|shop\|embassy <amount>` | Plot taxes |
| `/town set salestax <percent>` | A share of what residents' shops sell |
| `/town set outpostname <name>` | Name the outpost you're in |
| `/town stall add\|remove`, `/town stalls` | Make a Market plot a town stall, stop, list them (Shopfront) |
| `/town merge <town>` / `/town merge accept` | Take another town in / accept |
| `/town info [town]`, `/town here` | About a town, or the land you stand on |
| `/town list`, `/town top residents\|land\|bank` | Every town, and the biggest |
| `/town online`, `/town plots`, `/town prices` | Who's on, plots, every price |
| `/town mail <message>` | A letter to every resident |
| `/town delete` | End your town |

## Nations

| Command | What it does |
|---|---|
| `/nation new <name>` | Found a nation with your town as capital |
| `/nation invite <town>` / `/nation join <nation>` | Invite a town / join a nation |
| `/nation leave`, `/nation kick <town>` | Leave, or remove a town |
| `/nation ally <nation>` | Offer or accept an alliance |
| `/nation enemy <nation>` | Declare war |
| `/nation neutral <nation>` | End an alliance, or your side of a war |
| `/nation siege <town>` | Besiege an enemy town (see [Sieges](nations.md#sieges)) |
| `/siege` | Sieges in progress |
| `/nation toggle neutral\|public` | Stay out of wars / open the nation spawn |
| `/nation assistant add\|remove <player>` | Nation assistants |
| `/nation deposit\|withdraw\|tax <amount>` | The nation bank and tax |
| `/nation spawn [nation]`, `/nation set spawn` | The nation spawn |
| `/nation set capital\|name\|board\|tag ...` | Nation settings |
| `/nation list`, `/nation info [nation]`, `/nation top <by>` | The nations |
| `/nation delete` | End your nation |

## Plots

| Command | What it does |
|---|---|
| `/plot` | About the plot you stand in |
| `/plot claim` / `/plot unclaim` | Buy it / give it back |
| `/plot forsale <price>` / `/plot notforsale` | Sell it / stop selling |
| `/plot give <player>`, `/plot evict` | Hand it over / take it back |
| `/plot set type <type>` | shop, embassy, arena, inn, farm, wilds, jail or default |
| `/plot set name\|group <text>`, `/plot set spawn` | Name, group, jail or inn spawn |
| `/plot perm <friend\|town\|ally\|outsider> <action> on\|off` | Your plot's permissions |
| `/plot toggle pvp` | PvP on this plot |

## Your own land

| Command | What it does |
|---|---|
| `/claim here` | Claim the chunk you stand in |
| `/claim release` / `/claim releaseall` | Give one back / all |
| `/claim trust <player> [access\|container\|build]` | Let someone in |
| `/claim untrust <player>` | Take it away |
| `/claim toggle <switch>` | pvp, explosions, fire, mobs or doors |
| `/claim buy <chunks>` | Buy more claim chunks |
| `/claim info` | Your claims |

## People, mail and chat

| Command | What it does |
|---|---|
| `/res [player]` | About a player |
| `/res friend add\|remove\|list <player>` | Friends on your plots |
| `/res bail` | Pay bail to leave jail |
| `/mail`, `/mail send <player> <message>`, `/mail read` | Your post, a quick letter, letters in chat |
| `/tc`, `/nc`, `/ac <message>` | Town, nation and ally chat |
| `/tc`, `/nc`, `/ac` | On their own: switch your chat there (again to switch back) |

## For operators

| Command | What it does |
|---|---|
| `/charter editor` | Edit the config in your browser |
| `/charter applyedits <code>` | Apply changes from the editor, no restart |
| `/charter reload` | Re-read the config after editing it by hand |
| `/charter bypass` | Ignore protection yourself (again to stop) |
| `/charter serverland add\|remove` | Protect the chunk you stand in as server land |
| `/charter allowance <player> <chunks>` | Give or take claim chunks |
| `/charter importflan` | Turn every Flan claim into Charter land |
| `/charter newday` | Collect taxes and upkeep now |
| `/charter disband <town>` | End a town |

Operators in creative mode ignore town protection.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
