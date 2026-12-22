# Nations

A nation is a group of towns under a capital. Its leader is the mayor of the capital.

- **Founding:** `/nation new <name>` makes your town the capital, for 50 gold from the town bank.
- **Towns:** `/nation invite <town>`, then that town's mayor runs `/nation join <nation>`. `/nation kick <town>` removes a town; `/nation leave` takes your town out.
- **Assistants:** `/nation assistant add|remove <player>`. Assistants can invite and remove towns and change the nation board. War, money and the capital stay with the leader.
- **Money:** `/nation deposit` pays into the nation bank, and `/nation tax <amount>` charges every member town except the capital each day (up to 10 gold). The nation pays 1 gold a day in upkeep. If it can't pay for 3 days, it breaks apart.
- **The capital:** `/nation set capital <town>` moves it, and with it the leadership. If the capital leaves or falls, the biggest town left takes over.
- **Spawn:** `/nation set spawn` (inside the capital) and `/nation spawn [nation]`. Open to the nation and its allies, or to everyone after `/nation toggle public`.
- **Chat and tags:** `/nc <message>` talks to the nation, and `/ac <message>` to the nation and its allies. `/nation set tag <tag>` shows a short tag before the town tag.

## Allies, enemies and neutrality

- **Allies:** `/nation ally <nation>` offers an alliance. It starts when the other nation's leader runs the same command back. Allies' members count as allies on each other's land (see [Rules and protection](rules.md)) and can't hurt each other.
- **War:** `/nation enemy <nation>` declares war. Members of nations at war can always fight, even in towns with PvP off, except in peaceful towns.
- **Peace:** `/nation neutral <nation>` ends an alliance, or your side of a war. A war ends when both sides have called it off.
- **Neutral nations:** `/nation toggle neutral` makes a nation neutral. Nobody can declare war on it, and it can't declare war. Neutral nations pay 25% more upkeep.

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
