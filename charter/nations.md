# Nations

A nation is a group of towns under a capital. Its leader is the mayor of the capital.

- **Founding:** `/nation new <name>` makes your town the capital, for 50 gold from the town bank.
- **Towns:** `/nation invite <town>`, then that town's mayor runs `/nation join <nation>`. `/nation kick <town>` removes a town; `/nation leave` takes your town out.
- **Assistants:** `/nation assistant add|remove <player>`. Assistants can invite and remove towns and change the nation board. War, money and the capital stay with the leader.
- **Money:** `/nation deposit` pays into the nation bank, and `/nation tax <amount>` charges every member town except the capital each day (up to 10 gold). The nation pays 1 gold a day in upkeep, plus 5 iron for every member town after the capital. If it can't pay for 3 days, it breaks apart.
- **The capital:** `/nation set capital <town>` moves it, and with it the leadership. If the capital leaves or falls, the biggest town left takes over. The capital may claim 8 more chunks and pays 10% less upkeep.
- **Spawn:** `/nation set spawn` (inside the capital) and `/nation spawn [nation]`. Open to the nation and its allies, or to everyone after `/nation toggle public`.
- **Chat and tags:** `/nc <message>` talks to the nation, and `/ac <message>` to the nation and its allies. On their own, `/nc` and `/ac` switch your chat there until you type them again. `/nation set tag <tag>` shows a short tag before the town tag.

## Allies, enemies and neutrality

- **Allies:** `/nation ally <nation>` offers an alliance. It starts when the other nation's leader runs the same command back. Allies' members count as allies on each other's land (see [Rules and protection](rules.md)) and can't hurt each other.
- **War:** `/nation enemy <nation>` declares war. Members of nations at war can always fight, even in towns with PvP off, except in peaceful towns.
- **Allies stand together:** when your ally is at war, its enemies count as your enemies too. You can fight them anywhere (as above), and they can fight you. A nation that's allied to both sides stays out of it. Turn this off with `alliesJoinWars` in the `nations` section of the [config](configuration.md).
- **Peace:** `/nation neutral <nation>` ends an alliance, or your side of a war. A war ends when both sides have called it off.
- **Neutral nations:** `/nation toggle neutral` makes a nation neutral. Nobody can declare war on it, and it can't declare war. Neutral nations pay 25% more upkeep.

## Sieges

A nation at war can besiege an enemy town and plunder its bank.

- **Starting:** the leader or an assistant runs `/nation siege <town>`. It costs 20 gold from the nation bank, and the town must belong to a nation you're at war with.
- **The fight:** for 20 minutes, every attacker standing in the town's land pushes a capture bar up and every defender standing there pushes it down (up to 2 points a second either way). Allies of either side count for that side. Both sides see the bar at the top of the screen. Attackers and defenders can fight inside the town the whole time, even if its PvP is off.
- **Winning:** fill the bar (600 points) and the attackers take 25% of the town bank into the nation bank. If time runs out first, the town keeps the 20 gold the siege cost.
- **Limits:** peaceful towns and neutral nations can't be besieged, at least one of the town's residents must be online, a nation runs one siege at a time, and a town can't be besieged again for 24 hours.
- **Checking:** `/siege` lists sieges in progress. Operators can end one with `/charter endsiege <town>`, which refunds the attackers. They're also refunded if the server stops mid-siege.

All of these numbers are in the `sieges` section of the [config](configuration.md).

## Levels

Nations grow with the residents of all their towns, and every member town gets bonus land:

| Residents | Level | Leader's title | Bonus chunks per town |
|---|---|---|---|
| 1 | Land | Chief | 0 |
| 10 | Federation | Duke | 2 |
| 20 | Dominion | Lord | 4 |
| 40 | Kingdom | King | 8 |
| 60 | Empire | Emperor | 12 |

`/nation list`, `/nation info [nation]` and `/nation top residents|towns|land` show the nations on the server.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
