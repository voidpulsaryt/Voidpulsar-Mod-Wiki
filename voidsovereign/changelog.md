# Changelog

## Void Sovereign 3.4.1: The titan finds its feet

Released 25 December 2026.

Update the server and every client together. If you are on 3.4.0, you want this update.

### Fixed
- **The dimension could crash while generating the islands.** The four biomes listed their structures in different orders, which the game rejects, so chunks out on the islands could fail to generate. The biomes now share one consistent order and the islands generate reliably. No reset needed; new chunks are fine from the moment you update.

### The Avatar
- It glides now instead of stuttering once a second: its movement is streamed smoothly to everyone watching.
- It no longer sinks into the gaps between the islands. It holds its height and floats across the void.
- It leaves a wake of void mist as it moves, with a heavy footfall, and leans into its stride.
- It turns to face where it is going instead of sliding sideways.
- `/voidsovereign avatar send` now also works with nothing under your crosshair: it marches to the spot you are looking at, not only to a target.

## Void Sovereign 3.4.0: A world of its own

Released 24 December 2026.

Update the server and every client together. Servers that already generated the dimension: run `/voidsovereign resetdimension confirm` and restart to get the fortress, biomes and island structures.

### The dimension
- Four biomes instead of one: the Nothingness, the Violet Wastes, the Ashen Hollow and the Crystal Expanse, each with its own colour, fog and mix of structures.
- A fortress base you can live in, at a fixed spot out on the islands, with chests, a bed and a seat.
- Ruined towers, loot shrines, open arenas and floating paths scattered across the islands.
- Monsters out there are now void-touched: bigger, glowing dark purple, and stronger the further out you go.
- `/voidsovereign resetdimension` wipes and rebuilds the dimension, for worlds that had the old one.

### The Avatar
- Bigger and more imposing, with a wider dread aura and a harder crush.
- Ride it: `/voidsovereign avatar ride`. Steer it; it fires a beam ahead. Sneak to climb down.
- Send it: look at a target and `/voidsovereign avatar send`, and it marches over to fight.
- A ground-shaking slam and a forward beam, on top of its guarding and smiting.

### Balance
- Harder to kill, but not impossible: more health, more damage shrugged off, the full Regalia now takes 25% off, and you recover a little during fights. The one-hit cap and the Avatar-then-Rebirth-then-death order still hold.

## Void Sovereign 3.3.0: Open to visitors

Released 24 December 2026.

Update the server and every client together.

### The dimension
- Void portals. Build a crying obsidian frame, light it with an eye of ender and walk in. There's a portal home in front of the throne.
- Visitors who come by portal are guests: they aren't crushed, they can fly, and they're caught if they fall. Guests who attack the Void lose that.
- Monsters hunt on the outer islands. They're worth three times the usual EP and get stronger the further out you go.
- The air is thick with magicules, so you recover quickly, and it no longer poisons weak players.
- Nobody can break or change the citadel, by hand, with explosions or with abilities.
- `/voidsovereign portal` raises a finished portal in front of you.

### Toned down
- Less health, attack, armor and healing for all four forms, the weapons and the Regalia.
- Void arts, the domain and the Avatar do about half the damage, and the big arts take longer to recover.
- Absolute Execution only erases targets at 35% health or less.
- Void Devour no longer heals you from the Avatar's strikes.
- New worlds wait 5 minutes between Void Rebirths and between Avatars that die for you, and 2 minutes between domains.
- `/voidsovereign ascend` gives 10 million EP unless you ask for another number.

### Changed
- Players killed by the void always die from a real hit, so their items, death message and grave mods work as usual.

## Void Sovereign 3.2.0: Killable, but it'll hurt

Released 24 December 2026.

Update the server and every client together.

### Killing the Void
- The Void Sovereign can really be killed now. Tensura's Infinite Regeneration came with the form and cancelled every ordinary death, so it's gone.
- The Avatar dies in its master's place. Void Rebirth comes after that, and both take 3 minutes to come back.
- One hit can't take more than 25% of a Void Sovereign's health, however strong the attacker.
- The race barely heals for 8 seconds after being attacked.
- Void Monarchs ignore 50% of damage instead of 60%, and Void Sovereigns 60% instead of 75%.
- The whole server is told when someone slays the Void.

### New
- Falling Night, a void art for the final form. The sky opens over a wide area and the night comes down on it.
- [Eterna, the Grand Library](library.md), a huge library that generates once in every world. Built by SemGamerNL.
- `/voidsovereign ascend` makes a player a full-power Void Sovereign in one go.
- `/voidsovereign avatar` raises the Avatar or sends it away.
- `/voidsovereign ally add` lists players your arts, domain, dimension and Avatar leave alone, without a scoreboard team.
- Three settings: `maxHitPercent`, `combatRegenPercent` and `avatarSacrificeCooldown`.

### Fixed
- The boss bar and stat bonuses left behind by the old datapack are cleared when you join.

## Void Sovereign 3.1.0: First public release

Released 24 December 2026.

The first version for everyone. Earlier versions were a private datapack.

### The race
- Four forms in Tensura's own race and evolution menus: Voidborn, Void Ascendant, Void Monarch and Void Sovereign.
- One player per server can hold it.
- Wings and a halo that grow with every evolution, Void Rift, flight and Void Rebirth.

### Void arts
- Void Devour, Abyss Surge, Sovereign Judgment, Sovereign Collapse and Absolute Execution.
- Domain Expansion, with a barrier, a hit that can't miss, and clashes between domains.
- The Avatar of Nothingness, a colossus that guards you.

### The Throne of Nothingness
- A dimension for the Void, with a throne citadel under a black hole.

### Weapons and armor
- Oblivion, Eventide, Nullpiercer and the four-piece Regalia, all in 3D.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

