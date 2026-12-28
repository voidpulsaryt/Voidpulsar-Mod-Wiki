# Cost calculator

How much does a town cost to run, and how long will its bank last? Fill in a town below and see what it earns and pays each day, worked out the same way the server does it.

The calculator starts from Charter's default prices. If you've changed settings in the [config editor](/config) in this browser, it uses yours instead. You can also change the prices under **Server prices and rules** to try out a new economy before you put it on your server.

<div id="charter-calc" class="calc"><p>The calculator needs JavaScript. Without it, the formulas are on the <a href="towns.md">Towns</a> page.</p></div>

## How it's worked out

Each Charter day, in this order:

1. Every resident except the mayor and ranked residents pays the town tax. A percent tax takes that share of their money, up to `taxPercentCap`.
2. Residents who own plots pay the plot, shop or embassy tax. The mayor's own plots are free. With a sales tax, residents pay that share of what their shops sold since the last day.
3. Member towns pay their nation's tax, if they can afford it.
4. The town pays its upkeep: `townUpkeep`, plus `chunkUpkeep` for every chunk, plus `peacefulUpkeepPercent` more if it's peaceful, less its level's discount (and `capitalUpkeepDiscount` for a nation's capital).
5. A town that can't pay goes into debt, and falls once it owes more than `maxDebtDays` days of upkeep. With `allowDebt` off, it falls after `missedUpkeepDays` missed days in a row instead.
6. Each nation pays its upkeep: `nationUpkeep`, plus `upkeepPerTown` for every member town after the capital, plus `neutralUpkeepPercent` more if it's neutral.

The town's level comes from its points: `pointsPerResident` for each resident, `pointsPerChunk` for each chunk, and `pointsPerDay` for each day since it was founded, up to `maxAgePoints`.

The calculator assumes every resident can pay their tax. If some can't, the town earns less.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
