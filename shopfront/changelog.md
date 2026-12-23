# Changelog

What changed in each version of Shopfront, newest first. Downloads are on [CurseForge](https://www.curseforge.com/minecraft/mc-mods/shopfront/files).

## Shopfront 1.20.0: Reviews and Settings

Released 22 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Optional: Flan, Chipped, Rechiseled, Biomes O' Plenty, Terralith, Structory, Cobblemon and Create.

### Reviews
- **Customers are asked to review.** After a customer's first purchase from a shop they haven't reviewed, they get one chat message with five clickable stars, and clicking one leaves that rating from anywhere. Each customer is asked once per shop. Turn it off with `askForReviews` in the loyalty settings.
- **Best rated sort.** The Market directory's sort button now goes from busiest to best rated to A to Z.

### Settings and events
- **Config button.** Shopfront's settings can now be changed from the Mods list in game, with a readable name for every setting. Market settings are per world, so they're only editable in single player or from the server's files.
- **Event warnings.** Scheduled marketplace events are announced 15 and 5 minutes before they start, and festivals remind shopkeepers they can join with `/market festival <percent>`.
- The mod's info in the Mods list links to the wiki, and NeoForge's update checker now finds new versions.

### Look
- The plot office, shop terminal, market directory, cash register and display counter look more like vanilla. Bright emerald, neon and flat-colour textures became wood, a notice board, a slate menu board, a parchment map and shaded gems.
- Removed 50 textures nothing used any more (the old parasol and merchant textures).

### Tests
- New test: customers are asked to review once and can rate from anywhere. 65 tests in all.

## Shopfront 1.19.0: Market Towns

Released 21 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Optional: Flan, Chipped, Rechiseled, Biomes O' Plenty, Terralith, Structory, Cobblemon and Create.

### Market towns
- **A new structure:** a walled market town that now and then generates. It keeps its distance from villages so the two never overlap.
- **Three styles,** each with its own biomes:
  - **timber** in plains, meadows, forests, taiga and savanna;
  - **stone** in windswept hills, savanna plateaus, snowy plains, snowy taiga and groves: stone walls, deepslate roofs, stone counters and benches, spruce trees;
  - **sandstone** in deserts and badlands: sandstone walls with jungle-wood timbers, red sandstone roofs, sandstone counters, acacia trees.
- **Inside the walls:**
  - a timber-and-stone wall with four corner towers and arched gates north and south;
  - eight striped stalls, each run by a merchant who buys and sells: farmer, butcher, gardener, snack vendor, blacksmith, mason, jeweler and a supplies vendor;
  - a roofed well with benches where the two roads cross, a tree in each quarter, street lamps and bunting;
  - a farm store, a smithy, a reading nook and a place to sit in the corners.
- **`/shopfront place town [timber|stone|sandstone]`** builds one wherever you stand (operators only).
- To stop towns generating, a data pack can override `data/lcshopfront/worldgen/structure_set/market_towns.json`.

### Sit on benches
- **Market Benches are now seats.** Right-click one with an empty hand to sit down, facing the way the bench faces. Sneak to stand up.
  - Standing up puts you in front of the bench, or on top if the front is blocked.
  - One person per bench block. Holding a block still places it as usual.
  - Breaking the bench stands you up.

### A more detailed Market
- **Market Square:**
  - The fountain has a raised inner basin, a stepped stone rim and a carved column in the middle.
  - New paving: rings round the fountain, eight rays across the plaza and a dark border.
  - Bunting hangs between the corner lamps.
  - The trees sit in kerbed planters with flowers.
  - The Plot Office has a roofed booth.
- **Plots and streets:**
  - Gateways have stone pillars topped with lanterns.
  - A short path of trodden earth leads in from each gateway, with wildflowers along the inside of the walls.
  - Street corners without a lamp get a flower planter.
- New Market chunks get the new look. Areas already generated stay as they are until the Market is reset.

### Stone furniture
- **New: stone versions** of the Shop Counter, Display Counter, Stall Frame, Market Bench and Flower Planter, and of the Shop Counter and Display Counter traders.
- Twelve stones: stone, cobblestone, stone brick, deepslate, granite, diorite, andesite, sandstone, red sandstone, brick, blackstone and tuff.
- Crafted like the wooden ones, with that stone's block and slab in place of planks. Mined with a pickaxe.
- The stone benches are seats too.

### Chipped and Rechiseled
- **Swap between variants of the same piece.** With Chipped, put one in any Chipped workbench; with Rechiseled, use the chisel, or left-click a placed block with it.
- Twelve groups:
  - awnings (16 colours) and stall canopies (16 colours);
  - produce crates (apple, carrot, potato, beetroot, melon, sweet berry, fish, plus the Cobblemon crates);
  - stall frames, chalkboards, shop counters and display counters (every wood);
  - stone shop counters, display counters, stall frames, benches and planters (every stone). Stone swaps only with stone, so wood never turns into stone.
- Only decorative pieces are included. Traders, shelves, racks, safes and anything else that holds items are left out, so nothing can be lost by swapping.
- Nothing changes without these mods.
- Pack makers can add blocks to a group: for Chipped through the item tag `lcshopfront:variants/<group>`, for Rechiseled with a file of the same name in `chiseling_recipes`, which merges with ours.

### Biomes O' Plenty
- **Furniture in BOP's 13 woods:** fir, pine, maple, redwood, mahogany, jacaranda, palm, willow, dead, magic, umbran, hellbark and empyreal. Every wooden family gets them: shop and display counters, merchant shelves, storage racks, chalkboards, stall frames, and the counter and shelf traders.
- Crafted from BOP's planks and slabs, the same way as the vanilla woods. They use BOP's own textures.
- Market towns generate in 20 of BOP's biomes (grassland, prairie, lavender fields, orchards, maple woods and more); stone towns in its highlands and snowy forests; sandstone towns in its drylands and lush deserts.
- BOP's villages already get village market halls, since they use the vanilla village pieces.

### Terralith
- Market towns generate in Terralith's biomes: timber towns in its valleys, steppes, shrublands and forested highlands; stone towns in its highlands and alpine groves; sandstone towns in its oases, sandstone valleys and arid highlands.
- Terralith's villages get village market halls as before.

### Structory
- **Market towns keep clear of Structory's structures** (its settlements, ruins and manors), as well as of villages.
- **An outcast merchant's camp** joins Structory's settlements, in a grassy and a desert version: a striped tent with a merchant selling supplies, a handcart, and a campfire with a bench.

### Cobblemon
- **Poke Mart:** the supplies merchant in village halls, market towns and Structory camps sells Poke Balls, Great Balls, Ultra Balls, Potions, Super Potions and Revives instead.
- **Wild Pokemon** turn up in a market town when it is first visited, picked to suit the style: Eevee, Pidgey and Growlithe in timber towns, Geodude and Machop in stone ones, Sandshrew and Trapinch in sandstone ones.
- **Three creatures of Shopfront's own,** designed and modelled for it, that Cobblemon spawns like any other species:
  - **Pennypig** (Steel/Normal): a coin-bank piglet with a coin on its back. It drops Lightman's Currency coins.
  - **Awnmit** (Bug/Normal): a little crab that wears a scrap of striped market awning as its shell. Found on beaches.
  - **Cratling** (Grass): a sprout living in a produce crate, with fruit in its leaves. Found in plains and forests.
  - All three are common around market towns, and turn up among a town's first visitors. They have a Pokedex entry, shiny colours, moves, abilities and drops. Spawn one with `/pokespawnat <pos> lcshopfront:pennypig`.
- **13 new crates:** the seven apricorns, and Oran, Pecha, Cheri, Chesto, Rawst and Sitrus Berries.
- **Prices** for about 60 Cobblemon items (balls, medicine, vitamins, candies, berries, apricorns, evolution stones), so the Shop Terminal and supply requests know them.
- Two new settings in `lcshopfront-common.toml`, under `cobblemon`: `pokeMart` and `wildPokemon`.

### Create
- **Furniture in Create's seven stones** (asurine, crimsite, limestone, ochrum, scorchia, scoria and veridium), crafted from their cut blocks and slabs.
- **Prices** for Create's parts and materials: andesite alloy, zinc, brass, sheets, cogwheels, shafts, casings, mechanisms, food and more.
- Create's funnels, chutes and mechanical arms can fill a Delivery Crate, like a hopper can. They can't take anything out of shop storage.
- Needs Create 6.0.10 or newer (which itself needs NeoForge 21.1.219+).

### For all of these
- Nothing changes without the other mod, and nothing is copied from it: blocks for another mod's woods, stones or crops exist only when it is installed, and models use that mod's own textures.
- Tested with Biomes O' Plenty 21.1.0.14, Terralith 2.6.2, Structory 1.3.17, Cobblemon 1.8.4, Create 6.0.10, Chipped 4.0.2 and Rechiseled 1.3.0.

### A more detailed village market hall
- A two-tone roof with overhanging eaves, and a bell tower with a working bell on top.
- Beams along the tops of the walls, with carved brackets beside the posts.
- Floorboards, a stone aisle from the door to the fountain, and a stone ring round the fountain.
- Lanterns on chains, flowers in planters outside the rails, barrels, hay and crates by the corners.
- New villages get the new hall; ones already generated keep theirs.

### Live config editor
- **`/shopfront editor [server|commerce|common]`** gives you a link to the config editor on the website with your server's current settings loaded. Change things there, then run the command the page gives you: **`/shopfront applyedits <code>`**. The changes apply straight away, without a restart.
  - Every value is checked against the setting's type and range. Bad values are refused and listed.
  - If the changes are too long for chat, the page splits them into several commands, or gives one command for the server console.
  - Who applied what is written to the server log.
- **`/shopfront reload`** re-reads all three config files after you edit them by hand.
- **`/shopfront`** on its own lists these commands; **`/shopfront version`** shows the installed version.
- A new setting, `editorUrl` in the editor section of `lcshopfront-server.toml`, in case you host your own copy of the editor.

## Shopfront 1.18.0: Village Commerce

Released 20 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Flan is optional.

### Item values
- **Every item now has a value in coins**, worked out from its recipe:
  - Raw materials have set values: cobblestone half a copper, raw iron 8 copper, a diamond 2 gold 5 iron.
  - A crafted item costs its ingredients plus 10% for the work. Smelting adds 1 copper for fuel. Stonecutting and smithing count too.
  - The cheapest recipe wins.
  - Modded items get values automatically from their recipes.
  - Worn tools are worth less, and enchantments add value.
  - Coins never have a value.
- **`/shop value`** shows what the item in your hand is worth, and what the Shop Terminal pays and charges for it.
- **The Market price check** now shows an estimated value too.
- **Data packs** can set or change base values in `data/<namespace>/item_values/*.json`, for items or whole tags. The item tag `lcshopfront:no_value` takes an item out completely.

### Shop Terminal
- **A new block:** a server-run shop where players buy and sell anything that has a value. Every terminal on the server shares one catalogue and its stock.
- **Browsing:**
  - Eleven category tabs, matching the creative menu, plus Other Mods.
  - A search box and pages.
  - Buy and sell 1, 16 or 64 at a time.
  - Hover an item to see its stock, how many you have and how many more you can buy.
- **Prices:** you pay the item's value × 1.5 and get value × 0.4 when you sell, so buying and selling back never makes a profit.
- **Limited stock:**
  - Each item gets 4,000 copper's worth (2 to 512 of it), so cheap items come in bigger piles.
  - Stock refills every hour.
  - Selling adds stock, up to twice the full amount.
- **Per-player limits:** at most 128 of each item per player between restocks.
- **Money:** purchases are paid with coins, and sales are paid into your bank account.
- **History tab:** your recent purchases and sales.
- **Operator commands:**
  - `/shop admin price <item> <price>` sets an item's price.
  - `/shop admin reset <item>` puts the worked-out price back.
  - `/shop admin remove <item>` takes an item out of the shop.
  - `/shop admin restock` refills everything now.
  - `/shop admin revalue` works all values out again.
- **`/shop`** opens the catalogue from anywhere if you turn on `shopCommand`. It's off by default, so players need to find a terminal. Operators can always use it.
- **What the shop doesn't sell:** creative-only blocks, spawn eggs, coins and Shopfront's own blocks. Add more items with the `exclude` list or the `lcshopfront:not_in_shop` tag.
- **Placing terminals:** operators place them from the creative menu. There's no crafting recipe, because the shop sells everything.

### Village markets
- **Merchants run out now:** each trade can be made 16 times, then the merchant restocks every Minecraft day (20 minutes).
  - This uses Lightman's Currency's own Trade Limit rule, so the trade screen shows how many are left.
  - A trade in a merchant file can set its own `"Stock"`.
- **Optional per-player limit** on each trade (`playerLimit`, off by default).
- **`limitedStock = false`** brings back endless stock.

### Villager supply requests
- **Villagers ask for goods that fit their job:** a farmer wants wheat or carrots, a fletcher sticks or feathers, a librarian paper or books. All 13 professions have a list.
- **They pay in coins:** the goods' value × 1.5, paid into your bank.
- **The wanted item floats over the villager's head** with how many they need. A corner of the screen counts the requests within 32 blocks.
- **Handing goods over:**
  - Right-click the villager while holding the item to hand over the full amount.
  - Shift + right-click with an empty hand to see what they want and what they pay.
  - Otherwise villagers trade as normal.
- **Filled requests raise your reputation**, so that villager gives you cheaper trades.
- **Timing:** requests stay open an hour. A villager waits 20 minutes before asking again.
- **What each profession asks for** comes from data packs (`data/<namespace>/villager_requests/`), so modded professions can ask for things too.

### Settings
- New file **`config/lcshopfront-commerce.toml`** for item values, the Shop Terminal and supply requests.
- Village market stock settings are in `config/lcshopfront-common.toml`.

## Shopfront 1.17.0

Released 15 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Flan is optional.

### Village markets
- Villages can now generate a **market hall** in plains, desert, savanna, taiga and snowy villages, built in each village's own materials.
- Inside are eight **NPC merchants**: Lightman's Currency traders owned by the village, with endless stock.
  - **Farmer:** bread, apples, pumpkin pie and cake; buys wheat and carrots.
  - **Butcher**, in a freezer: cooked meat and fish; buys raw beef, cod and salmon.
  - **Blacksmith:** iron tools and a shield; buys iron ingots.
  - **Mason:** stone bricks, bricks, glass and lanterns; buys cobblestone and clay.
  - **Gardener:** saplings, bone meal and sunflowers; buys seeds.
  - **Snack Machine** and **Supply Machine:** two vending machines with snacks, torches, arrows, buckets, maps and name tags.
  - **Jeweler:** a display case with a diamond.
- The hall also has an **ATM** for exchanging coins, a coin fountain with benches, Shopfront stalls, canopies, bunting, crates and planters, and a villager.
- Players can't break the merchants. Server operators can still edit them through Lightman's Currency's admin mode.
- Everything is configurable:
  - `config/lcshopfront-common.toml` → `village_markets`: turn markets off, change how often they appear (`weight`, default 2), or stop merchants buying from players (`merchantsBuy`), so coins only come from players.
  - Merchants are data-driven: each is a file in `data/lcshopfront/village_merchant/`, written in Lightman's Currency's persistent-trader format. A data pack can change what any merchant sells or add new merchants. Prices are numbers in copper coins (10 = 1 iron coin, 100 = 1 gold coin) or any value LC accepts.
- Only new chunks get markets; villages that already exist are unchanged.

## Shopfront 1.16.0

Released 13 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Flan is optional.

### Wanted board screen
- `/market wanted` now opens a proper screen, also reachable from the new **Wanted** button in the Market Directory.
  - Every buy order is listed with its item icon, how many are still wanted, the price each and the buyer. Hover the icon for the item's tooltip.
  - Your own orders come first, in blue, with a **Cancel** button. On other orders, **Sell** lights up when you have matching items, and a green "you have N" shows how many.
  - The search box filters by item or buyer.
  - **Post order:** hold an item, type how many and the price each (e.g. `5i`), and press Post.
  - **Collect (N)** picks up items bought for you. The result of each action shows at the bottom.
- The chat version is still there as `/market wanted list` and `/market wanted search <item>`.

### Resetting the Market keeps traders' goods safe
- `/market admin wipe` now also deals with Lightman's Currency traders that stood in the Market. Their stock and money go into LC's emergency ejection storage, where owners recover them from LC's own menu, and then the traders are removed so LC no longer lists them.
- `/market admin rebuild plots` hands any trader block it clears to LC the same way, instead of removing it silently.
- If a server has turned LC's safe ejection off, LC drops the contents in the world as usual; the rebuild then leaves those items alone.

## Shopfront 1.15.0

Released 13 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Flan is optional.

### Wanted board (buy orders)
- Post what you want to buy: hold the item and use `/market wanted post <count> <price each>`, e.g. `/market wanted post 64 5i`. The full amount is taken when you post and held until the order is filled.
- `/market wanted` shows open orders with a clickable **[Sell]** on each. `/market wanted search <item>` narrows the list down.
- `/market wanted sell <id> [count]` sells matching items from your inventory. You're paid into your bank account straight away, and only what the order still wants is taken.
- The buyer gets a message with a **[Collect]** link and picks the items up with `/market pickup`, from anywhere. Anything that doesn't fit drops at their feet. Waiting items are mentioned at login.
- `/market wanted cancel <id>` refunds whatever wasn't spent to the buyer's bank account. Orders also expire after 7 days with a refund.
- Up to 5 open orders per player. Server owners can change the limit and expiry (`wantedMaxOrders`, `wantedDays`).

### Price check
- Hold an item and use `/market prices` to see:
  - what it sold for in the Market over the past week (average, low and high per item, units and trades), counting shop sales and filled buy orders;
  - the three cheapest shops with it in stock right now;
  - the best open buy order for it.

### Promoted shops
- `/market promote` (in your own shop) puts it near the top of the Market Directory, just under the Shop of the Week, marked "»". It lasts 24 hours, and promoting again adds time. Merged shops are promoted as a whole.
- The fee (5 gold by default) goes to the rent recipient, if one is set, otherwise it leaves the economy. Configure it with `promotePrice` and `promoteHours`.

### Resetting the Market world (admins)
- `/market admin rebuild streets` rebuilds every street, junction and the outer hedge in the current style, plus the borders of free plots. This gives an existing world the 1.13/1.14 districts, walls and gateways without a restart.
  - Rented plots and the streets inside merged shops are never touched.
  - It runs a few chunks per tick with progress in your action bar; the whole Market took about 20 seconds in testing.
- `/market admin rebuild plots` (asks to confirm) also clears every free plot and the Market Square back to fresh ground.
  - It fills in what was dug out underneath, removes containers without spilling their items, and clears loose items, item frames and armour stands.
  - `/market admin rebuild stop` stops a running rebuild.
- `/market admin wipe` (asks to confirm) gives a completely fresh Market at the next restart. Every rental is cleared, and the Market's folder is **moved** to `shopfront-backups/market-<date>` in the world folder, never deleted.
  - `/market admin wipe cancel` calls it off. It refuses to run if the Market is set up as the overworld.
  - Lightman's Currency may still list traders that stood in the old Market; remove those with LC's own admin tools.

### Also new
- `/market help` lists every command, grouped; admins also see the admin commands.

### Fixes
- `/market admin reset` (and expired plots, when reset is on) now rebuild the plot's border and gateways, and fill in holes dug under it.

## Shopfront 1.14.0

Released 12 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Flan is optional.

### Four ways into every plot
- Plot borders now run all the way round each plot, with a 4-block gateway in the middle of every side and a bush on either side of each gate.
- Street lamps along each block now stand beside the gate bushes instead of in front of a gateway.

### Merged shops look like one shop
- When plots merge, the shop gets one border round its whole outline. The wall runs on across the old streets, each plot keeps the gateways on its outer sides, and nothing is left standing inside.
- Splitting puts each plot's own border back.
- Only empty air and the Market's own walls, hedges and bushes are changed. Anything players built, or a wall they knocked through on purpose, stays as it is.
- Border walls and bushes no longer count as "something built on the street" when you split.

### Rent discount for merged shops
- Merged shops pay less rent: 5% off per plot beyond the first, up to 20% (a 2-plot shop pays 5% less, a 5-plot shop 20% less).
- The discount applies to Pay ahead and auto-renew. The Plot Office shows the discounted rent, e.g. "(-15% merged)".
- Server owners can change it with `mergeDiscountPercent` and `mergeDiscountMax` in `lcshopfront-server.toml` (0 turns it off).

### Notes
- Like the districts in 1.13, the new borders appear in parts of the Market generated from now on. Plots in existing chunks keep the 1.13 border until the Market dimension is reset.

## Shopfront 1.13.0

Released 12 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Flan is optional.

### Merged plots
- Rent plots next to each other and merge them into one big shop. Stand on one of your plots and use `/market merge <north|south|east|west>`, or press **Merge** in the Plot Office to join it with all your plots next to it.
- The street between merged plots turns into grass that belongs to the shop, so you can build across it. Where four plots meet, the crossing in the middle is yours too.
- A merged shop works as one: trusted builders, staff, name, greeting, open/closed and auto-renew are shared. Its traders, safes, bells, crates and signs count for the whole shop, and the Market Directory lists it once ("· 4 plots"), with goods and visitors added up.
- **Pay ahead** pays rent for every plot in the shop at once (as far as your money goes), and auto-renew covers them all.
- Split with `/market unmerge <direction>` or **Split** in the Plot Office. The street comes back, so clear anything you built on it first.
- Give up and Transfer ask you to split first. If a plot's rent runs out, its merges break and the street comes back.
- The Plot Office map draws merged plots as one block, and your plot list shows each merged shop once.

### Districts
- The Market is now split into four districts, each with its own look:
  - **Market Row:** stone brick sidewalks, andesite roads, low stone brick walls.
  - **Garden Row:** mossy sidewalks, packed mud lanes, flowering azalea hedges.
  - **Brick Lane:** brick sidewalks, deepslate roads, brick walls.
  - **Bazaar Row:** sandstone with terracotta crossings and sandstone walls.
- Every plot has a low wall or hedge around its sides and back, with bushes at its front corners. The shop front stays open to the street.
- The district's name shows as you walk into it, and the Plot Office shows which district a plot is in.
- The area around the Market Square stays Market Row. Districts only appear in parts of the Market that haven't been generated yet; reset the Market dimension to see them everywhere.

### Fixes
- The Plot Office legend no longer runs labels into the next colour swatch.

## Shopfront 1.12.0

Released 12 December 2026.

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Flan is optional.

### Shop reviews
- Customers who have bought from a shop can rate it 1 to 5 stars with a short comment: stand in the shop and use `/market review <stars> [comment]`. One review per customer; a new one replaces the old. Owners and staff can't review their own shop.
- `/market reviews` shows the shop's average and latest reviews (your own shop when you're not standing in one).
- The Market Directory shows each shop's rating, and the Merchant Dashboard shows yours. Owners hear about new reviews.
- New advancement **Five Stars** for getting a five-star review.

### Open and closed
- Close a shop and its traders turn customers away ("This shop is closed right now"). The owner, staff and trusted builders can still use them.
- Close and open with `/market close` and `/market open` (the shop you're in, or all your shops), the new button on the Dashboard, or the **Open/Closed Sign**: on a rented plot the sign now opens and closes the shop itself, and only the shop's own people can flip it.
- The Directory marks closed shops and lists open ones first.

### Shop of the Week
- Every Monday the shop with the most sales over the past seven days becomes **Shop of the Week**: it's announced to everyone, gets a gold star and the top spot in the Directory, and its owner gets the new **Shop of the Week** advancement (on next login if they were offline).
- `/market shopoftheweek` shows the current winner.

### Display Pedestal
- A quartz stand with a velvet cushion and a brass-framed glass cover. Put an item on it and it turns slowly under the glass, a different angle for each stand. The item is really stored: the owner (or on a Market plot, anyone who may build there) puts it in and takes it out; visitors see its name when they click. Breaking the stand drops the item. Crafted from glass panes, red carpet and quartz slabs.

## Shopfront 1.11.0

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Flan is optional.

### Billboards
- **Adjustable height:** the owner can raise a free-standing billboard's board up to 4 blocks on a taller pole, from the terms page ("<" and ">"). It checks that the pole's path and the board's space are clear. A raised board leaves only the pole to bump into; click the pole to open it.
- **Map pictures:** hold a filled map and press "Show item" to put its picture on the board, filling the board's height beside the text. Draw your own art on a map for a custom ad. Nearby players are sent the map's picture, the way item frames do.
- **Text alignment:** left, centre or right ("Mid", "Left", "Right" next to the page button).
- **Glowing ads have outlined text,** like vanilla glowing signs, so they stay readable on any board colour.
- A new lease starts centred again.

### Models
- **Market Parasol** remodelled: a striped, domed canopy in four tiers with a scalloped edge, brass finial and collar, in all 16 colours.
- **Hanging Shop Sign** remodelled: a framed board hanging on two chains from an iron bar, with gold studs. Its hitbox matches.
- **Fixed magenta and stray pixels** on the Street Lamp's head, the Safe, the Market Directory and every Parasol. Faces that reached outside the block, or had zero-size texture coordinates, were sampling neighbouring textures. 256 faces corrected, and the asset check now catches both mistakes.

## Shopfront 1.10.0

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x). Flan is optional.

### Flan support
- **Customers can shop in claims.** Shopfront's traders, billboards, sandwich boards, donation boxes, bells, cash registers, coin fountains, directories, Plot Offices and plot signs, and every Lightman's Currency trader, can be used by anyone inside a Flan claim. Each block's own screen still decides who may change anything, so only owners and staff can edit trades or take money. Breaking and building stay protected by Flan.
- **Claim members can work your shop storage.** Players you trust to open containers in your claim can use your merchant shelves, storage racks, baskets, money bags, coin piles and Delivery Crates there. Safes stay owner-only.
- **No Flan claims in the Market.** Land there is rented at the Plot Office, so claiming tools are refused in the Market dimension.
- Three server config options under `[flan]`: `customersCanShopInClaims`, `claimMembersUseStorage`, `noClaimsInMarket` (all on by default). With the first turned off, Shopfront's shop blocks follow each claim's own Flan "Trading" permission instead.
- Flan is optional: Shopfront works the same without it.

### Every counter can be a trader
- Use a Lightman's Currency Trading Core on any placed display counter or shop counter, in any wood, and it becomes that counter's trader where it stands, facing the same way and owned by you. Crafting a counter with a Trading Core still works too.

### A better Market
New Market chunks are generated with:
- **Streets** with stone-brick sidewalks on both sides, a cobbled carriageway with a dashed centre line, zebra crossings at every junction, and street lamps at junction corners and halfway along every block (they replace the fence-post lanterns in the middle of junctions).
- **A For Rent sign** on the sidewalk in front of every plot. It shows whether the plot is free, and clicking it opens the Plot Office on that plot.
- **A real Market Square:** a paved plaza with a fountain whose rim has four Coin Fountains, benches facing it, flower planters, trees in the corners, street lamps, and a Plot Office and Market Directory where players arrive.
- **A hedge** around the edge of the Market, so nobody walks off into the void.
- Players now arrive in the Square just south of the fountain.

Chunks that were already generated keep their old look. To get the new layout on an existing server, delete the Market dimension's region folder (`world/dimensions/lcshopfront/market/region`) while the server is stopped. Plot rentals are kept, but anything built in the Market is lost.

### Screens
- **Plot Office** is shorter (236 instead of 278 pixels) so it fits a 1080p window at the default GUI scale: the travel, "where am I" and Dashboard buttons are now in one row along the bottom, and the legend no longer runs into the PvP note.
- **Donation Box:** the total no longer overlaps its label, and recent donors get a full-width row with whole names and amounts ("+2" when there are more).
- Donation boxes, billboards and safes no longer disconnect the player if their screen opens before the block has reached the client (on a laggy server).

## Shopfront 1.9.0

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x).

### Billboards
- New model: taller frame and cornice, a catwalk, a sturdier pole and floodlights that shine up at the face from below, so they never cover the ad.
- **Board colours:** paper, black, red, blue, green, yellow, white or wood behind the text.
- **Big first line:** make the first line a larger headline.
- **Show an item:** put a copy of the item in your hand on the board, next to the text. Nothing is taken from you.
- **Two pages:** write a second page of four lines and the board switches between them every six seconds.
- **The lamps light up:** a glowing ad turns the lamps on, and the board lights up its surroundings (light level 12).
- **Needs room:** a billboard now checks that the three blocks across and the row above are free before it is placed, instead of clipping into walls.
- **New: Wall Billboard,** three blocks wide and two high, flat against the wall you place it on, with lamps on top.
- **New: Sandwich Board,** a small two-sided A-frame for the pavement outside a shop. Rentable like any billboard.
- The billboard screen has labels for each setting and a page switch, and is titled with the board you opened.
- Billboards from 1.8 load unchanged (their four lines, colour and glow carry over).

### New blocks
- **Market Bunting:** strings of red, yellow and blue pennants that join into one long line, with hooks at the ends.
- **Market Bench:** an iron-and-wood park bench. Benches side by side make one long bench.
- **Flower Planter:** a planter of poppies, dandelions, cornflowers, tulips and alliums. Planters in a row join into one long bed.
- **Weighing Scale:** brass balance scales for the counter.
- **Beetroot, Sweet Berry and Fish Crates.**

### Remodelled
- **Money Bag:** a tied sack with a coin emblem and coins spilling out (was a stack of boxes).
- **Coin Pile:** stacks of coins of different heights, a leaning coin and strays (was two gold slabs). Its hitbox now matches.
- **Shop Bell:** a domed brass desk bell with a plunger on a wooden base.
- **Market Basket:** woven wicker with a carrying handle and a gingham cloth.

## Shopfront 1.8.0

For Minecraft 1.21.1, NeoForge 21.1.197+, Lightman's Currency 1.21-2.3.0.6 (2.3.x).

### Finished in this release

| Feature | Status | What it does now |
|---|---|---|
| Native functional traders | Done | Display Counter Trader (4 trades), Merchant Shelf Trader (6), Shop Counter Trader (2) and Market Basket Trader (1) are real LC item traders using LC's own block entity, trade screens, storage, logs, upgrades and item display. Craft any wood of the furniture with a Trading Core. |
| Merchant dashboard GUI | Done | `/market dashboard` or the Plot Office button. Tabs: Overview, Sales, Stock, Staff, Loyalty, each with action buttons (auto-renew, pay ahead, visit, festival sale, low-stock threshold, change role, fire, loyalty discounts). `/market dashboard text` keeps the chat version. |
| Employee permissions | Done | Roles grant LC trader permissions on every trader the owner has on that plot. Manager: storage, trades, rules, names, settings, coins, logs. Stockkeeper: storage and logs. Cashier: collect/deposit coins and logs. Never ownership, allies, permissions, bank links or breaking. Revoked at once on firing, transfer or lapsed rent. Shopfront coin storage opens for managers and cashiers; goods storage and Delivery Crates for managers and stockkeepers. |
| Employee salaries | Done | `/market salary <name> <amount>` pays from the owner's LC bank into the employee's bank every salary period (default 24 h). Missed payments are counted, both sides are told, and pay pauses after 3 misses in a row (configurable). Payments appear in the Sales tab. |
| Customer loyalty tracking | Done | Permanent per-owner purchase counts, Bronze/Silver/Gold tiers (3/10/25 purchases by default). `/market loyalty`, `/market loyalty card` for customers. |
| Automatic loyalty discounts | Done | Owners turn on discounts per tier (default 2/5/10 %, server cap 25 %). Applied through LC's trade cost event, so the discounted price is what is charged, logged and taxed, and LC's trade screen shows the discounted price to the customer (checked in game). Owners, staff and trusted builders never get them. |
| Continuous stock monitoring | Done | Every sale/barter trade on rented plots is checked every 2 minutes and after each sale. Alerts fire once when a trade goes low or out (not on every sale), go to the owner and optionally managers/stockkeepers, and owners get a summary on login. Per-plot threshold. `/market stock`. |
| Merchant deliveries | Done | Delivery Crate: restocks traders on its plot with the goods they sell, emptiest first. `/market ship [count]` sends the held stack from anywhere to your crate for a small fee after a short delay; `/market shipments` lists them. Goods are returned if the crate is gone. |
| Automatic stall connections | Done | Stall frames of any wood join side by side (inner posts disappear). Canopies of any colour join into one roof (end caps disappear) and turn to match a frame they are placed on. Canopies now sit on the frame instead of floating above it. |
| Additional furniture wood variants | Done | Shop counter, display counter, merchant shelf, storage rack, chalkboard and stall frame in all 11 vanilla woods (60 new blocks), with recipes, loot, tags and wood-matched counter upgrade recipes. |
| Marketplace events | Done | `festival` (opted-in shops get their sale), `rent_sale` (rent 25 % off), `grand_opening` (both). Operators: `/market event start <type> <minutes> [name]`, `/market event stop`. Weekly schedule in the server config. Countdown bar in the Market, broadcasts, festival badge in the Market Directory. Owners opt in with `/market festival <percent>`. |

### Also new in 1.8

- Native traders come in every wood: a birch merchant shelf plus a Trading Core makes a Birch Merchant Shelf Trader, and so on (display counter, merchant shelf and shop counter traders; 30 wood variants).
- `/market employee` hires anyone who has joined the server before, online or not.
- Hoppers and item pipes can fill a Delivery Crate (they can never take from it), so farms can restock shops automatically.

- Dashboard Staff tab: type a name and press Hire manager / stockkeeper / cashier; pick an employee and type a salary to Set pay, or No pay.
- Amounts can be typed the way LC shows them: `5g`, `2g 5i` (works in the dashboard and `/market salary`).
- Market Directory searches goods too: type "bread" to find every shop with bread in stock ("Sells Bread").
- Sales tab shows best sellers; `/market history` and the dashboard name the item and quantity of each sale.
- Five new advancements: Staffed Up, Regulars, Valued Customer, Special Delivery, Festival Season.

- Connected furniture: blocks of one kind placed side by side, facing the same way, merge into one piece. End caps (side posts, glass walls, overhangs) show only at the ends of a row, and the small gaps are filled so trims, glass, velvet and shelves run straight through. Woods and colours mix freely. Kinds: display cases (display counters and their traders), plain counters (shop counters and their traders), merchant shelves (and shelf traders), storage racks, awnings, stall frames and stall canopies.

- All chat messages and dashboard text added in 1.8 are translatable (`msg.lcshopfront.*` in the lang file); the dashboard sends translation keys, so every player sees it in their own language.

### Fixes and polish

- `/market report` showed raw internal numbers ("core units" per currency id); it now shows real amounts (takings, paid out, salaries, taxes) like the dashboard.

- Stall canopy hitbox now matches the lowered model.

- Malformed dashboard messages from a client are ignored instead of throwing on the server.

- `coin_fountain_currency` recipe never loaded (unused key); fixed.
- Merchant shelf model faced backwards (its back panel faced the player); flipped.
- Storage rack recipe used oak planks for a spruce block; now spruce, so the oak variant has its own recipe.
- Stall canopy was a flat wool slab; now a sloped canopy with valance and end caps.
- Plot Office: "PvP is off" ran off the panel, rent label overlapped the price, legend labels touched. Three chat-only buttons replaced by the dashboard button.
- `/market history` lines now show age, verb and tax; salaries are recorded.
- Shopfront storage blocks: only the placer (or an operator) can break them, even when staff can open them.
- Dependency on LC pinned to `[1.21-2.3.0.6, 1.21-2.4)` since Shopfront uses LC internals.

### Upgrading from 1.7

Worlds load as before. New data is stored in `lcshopfront_loyalty`, `lcshopfront_deliveries` and `lcshopfront_events` saved data; plot records gain staff names, salaries, stock threshold and festival sale. Existing employees keep their roles but have no names on record until re-hired (they show as an id). Placed stall frames and canopies pick up connections the next time a neighbour changes. Old ledger "loyalty" counts are not migrated; loyalty counting starts with 1.8 purchases. The old recipes that converted Shopfront furniture into LC's own shelf/display case now make Shopfront's native traders (the storage rack one still makes an LC shelf).

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
