# Rules and protection

![The rules screen: switches and the permission grid](/images/charter/town-rules.webp)

## Who may do what

Every town decides what four groups may do on its land:

- **Groups:** residents, nation members, allies and outsiders.
- **Actions:** build, break, switch (doors, levers, buttons, chests and anything you open) and item use (buckets, flint and steel, bone meal, spawn eggs and the like).

Set them on the **Rules** tab of `/town`, or with `/town perm <resident|nation|ally|outsider> <build|break|switch|itemuse> on|off`. By default residents can do everything, nation members can switch and use items, allies can switch, and outsiders can do nothing.

The mayor, and ranks with the claim or plots permission, can always build on town land that no one owns. Plots that residents own have their own rules (see [Plots](plots.md)).

**Always usable:** shop counters and traders (Shopfront, Lightman's Currency), Townhall crates and post boxes work for everyone on any land, because they guard themselves. Servers can change that list.

## Town switches

`/town toggle <switch>`, or the buttons on the **Rules** tab:

- **open:** anyone can join without an invitation.
- **public:** anyone can teleport to the town spawn.
- **pvp:** players can fight on town land.
- **explosions:** explosions break blocks.
- **fire:** fire spreads and burns. Off, it goes out at once.
- **mobs:** monsters spawn. Off, they don't spawn and wandering ones are removed.
- **peaceful:** no PvP and no war on the town's land, for 25% more upkeep.
- **taxpercent:** the daily tax is a percentage of each resident's money.

## Trusted players and outlaws

- **Trusted:** `/town trust add <player>` treats someone from elsewhere as a resident on your land.
- **Outlaws:** `/town outlaw add <player>` makes someone an outlaw. They can't join, can't teleport to the town, are treated as outsiders, and are sent to the world spawn if they stay on your land longer than 10 seconds. `/town outlaw remove` pardons them.

## Jail

Make a plot a jail (`/plot set type jail`), then a sheriff can run `/town jail <player> <hours>`. It works on residents, and on anyone standing on your land, for up to 72 hours. Prisoners are sent to the jail and kept there. They can't use teleport commands, and they wake up in jail if they die. Bail is 1 gold for each hour of the sentence: a prisoner pays it with `/res bail`, and it goes to the town bank. `/town unjail <player>` frees someone early.

## PvP

Players can fight unless something stops it. In order:

1. **Arena plots:** always allow PvP.
2. **War:** members of enemy nations can fight anywhere except in peaceful towns.
3. **Same side:** members of the same town, nation or allied nations can't hurt each other.
4. **Where they stand:** both players' land must allow PvP. That's the town's PvP switch (or the plot's own setting), or the claim's PvP setting.

## Homes

With Townhall (or a similar mod), players can't set a home where they couldn't open a door: inside towns or claims that keep them out.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
