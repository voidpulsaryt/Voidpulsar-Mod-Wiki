# Configuration

Charter's settings are in `config/charter-common.toml`. The easiest way to change them is the [config editor](/config).

You can also change them in game: open **Mods** from the main menu or pause menu, pick Charter and press **Config**.

## Changing settings without a restart

1. Run `/charter editor` in game or in the console. It gives a link to the config editor, filled in with your server's current settings.
2. Change what you like.
3. The editor shows a command under **Apply without restarting**, like `/charter applyedits q1ZKU7…`. Run it. Settings take effect at once.

Edited the file by hand? Run `/charter reload`.

## Amounts

Money settings are written the way players type them: `10g`, `2g 5i`, `50c` (copper, iron, gold, emerald, diamond, netherite coins). With Lightman's Currency they are coins from bank accounts. Without it, players pay in emeralds: `emeraldWorth` sets how much one emerald is worth (100, a gold coin, by default).

## The sections

- **towns:**
  - money: `foundingCost` (10g), `claimCost` (1g), `outpostCost` (5g), `townUpkeep` (5i), `chunkUpkeep` (1i), `maxTax` (5g), `bonusChunkCost` (2g) and `visitFee`;
  - land: `baseChunks` (8), `chunksPerResident` (4) and `townGap` (2 chunks between towns);
  - debt: `allowDebt` and `maxDebtDays` (7), or `missedUpkeepDays` without debt;
  - the rest: `purgeInactiveDays` (off), `dayHours` (24), chat tags and entry titles.
- **levels:** `pointsPerResident` (10), `pointsPerChunk` (1), `pointsPerDay` (1), `maxAgePoints` (60), `levels`, `announce` and `effects`. Each line of `levels` reads points|name|mayor title|bonus chunks|outposts|warps|upkeep discount %|effects (see [Levels](towns.md#levels)).
- **government:** `warpCost` (2g), `mayorAwayDays` (14), `elections`, `electionHours` (24), `electionCooldownDays` (7), `maxNotices` (5) and `noticeDays` (14).
- **nations:** `foundingCost` (50g), `nationUpkeep` (1g), `upkeepPerTown` (5i), `maxTax` (10g), `capitalBonusChunks` (8), `capitalUpkeepDiscount` (10), `alliesJoinWars`, `warPvp`, `friendlyFire`, `neutralUpkeepPercent` and `levels`.
- **sieges:** `enabled`, `cost` (20g), `minutes` (20), `pointsToWin` (600), `plunderPercent` (25), `cooldownHours` (24) and `minDefendersOnline` (1).
- **protection:**
  - `opsInCreativeBypass`;
  - `alwaysUsable`: blocks anyone may use, like shops and crates;
  - `noTownDimensions`: Shopfront's Market and Townhall's lobby by default;
  - `showOnMaps` and `guardHomes`;
  - web maps: `webMaps`, `webMapPlots` and `webMapOpacity` (30).
- **claims:** `enabled`, `startingChunks` (4), `hoursPerChunk` (2), `maxEarnedChunks` (64), `chunkPrice` (1g), `maxBoughtChunks` (64) and `allowNextToTowns`.
- **jail:** `maxHours` (72), `bailPerHour` (1g) and `blockedCommands`.
- **mail:**
  - postage: `letterPostage` (free), `parcelPostage` (2i) and `parcelStackPostage` (1i);
  - sizes: `parcelStacks` (9), `letterLength` and `contractStacks` (27);
  - delivery: `deliverySeconds` (20), `postman` and `lettersAnywhere`;
  - contracts: `contractMaxHours` (72) and `contractsPerCourier` (3).
- **shopfront:** `townStalls` and `maxSalesTax` (10, 0 turns the sales tax off).
- **money:** `emeraldWorth`.
- **editor:** `editorUrl`, the page `/charter editor` links to.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
