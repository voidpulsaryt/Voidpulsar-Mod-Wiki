/* Shared by the website (in the browser) and scripts/prerender.mjs (in Node), so both build guide pages the same way. */
(function (root) {
  "use strict";
  const GUIDES = {
    shopfront: ["Shopfront", [["index", "Overview"], ["getting-started", "Getting started"], ["furniture", "Shop furniture"], ["the-market", "The Market"],
      ["running-a-shop", "Running a shop"], ["advertising", "Advertising"], ["trading", "Trading between players"], ["village-commerce", "Village commerce"],
      ["commands", "Commands"], ["configuration", "Configuration"], ["data-packs", "Data packs"], ["admin", "Server admin"], ["mod-support", "Other mods"], ["faq", "Questions and answers"], ["changelog", "Changelog"]]],
    townhall: ["Townhall", [["index", "Overview"], ["getting-started", "Getting started"], ["voting", "Voting"], ["crates", "Crates"], ["commands", "Commands"],
      ["teleports", "Spawn and teleports"], ["money-and-claims", "Money and claims"], ["permissions", "Permissions and LuckPerms"], ["configuration", "Configuration"], ["faq", "Questions and answers"], ["changelog", "Changelog"]]],
    charter: ["Charter", [["index", "Overview"], ["getting-started", "Getting started"], ["towns", "Towns"], ["nations", "Nations"], ["plots", "Plots"],
      ["rules", "Rules and protection"], ["claims", "Your own land"], ["mail", "Mail and couriers"], ["mods", "Maps and other mods"], ["commands", "Commands"],
      ["configuration", "Configuration"], ["faq", "Questions and answers"], ["changelog", "Changelog"]]],
  };

  const CMDS = [
    ["Charter", "/town", "Open the town screen"],
    ["Charter", "/town new <name>", "Found a town where you stand"],
    ["Charter", "/town claim", "Claim the chunk you stand in for your town"],
    ["Charter", "/town claim outpost", "Claim an outpost away from the town"],
    ["Charter", "/town claim auto", "Claim land as you walk"],
    ["Charter", "/town unclaim", "Give a chunk back"],
    ["Charter", "/town invite <player>", "Invite someone to your town"],
    ["Charter", "/town join <town>", "Join an open town, or one that invited you"],
    ["Charter", "/town leave", "Leave your town"],
    ["Charter", "/town deposit <amount>", "Pay into the town bank"],
    ["Charter", "/town withdraw <amount>", "Take money from the town bank"],
    ["Charter", "/town tax <amount>", "Set the daily tax"],
    ["Charter", "/town toggle <switch>", "Switch PvP, explosions, fire, mobs, open, public or peaceful"],
    ["Charter", "/town perm <group> <action> on|off", "Who may build, break, switch or use items"],
    ["Charter", "/town rank add <player> <rank>", "Give a resident a rank"],
    ["Charter", "/town rank perm <rank> <permission> on|off", "Change a rank or make a new one"],
    ["Charter", "/town spawn [town]", "Teleport to a town"],
    ["Charter", "/town outpost [number]", "Teleport to an outpost"],
    ["Charter", "/town buy bonus <chunks>", "Buy extra land for your town"],
    ["Charter", "/town outlaw add <player>", "Outlaw someone from your town"],
    ["Charter", "/town jail <player> <hours>", "Jail someone in your town's jail plot"],
    ["Charter", "/town merge <town>", "Offer to take another town in"],
    ["Charter", "/town top residents|land|bank", "The biggest towns"],
    ["Charter", "/town prices", "Every price on the server"],
    ["Charter", "/nation new <name>", "Found a nation with your town as capital"],
    ["Charter", "/nation invite <town>", "Invite a town into your nation"],
    ["Charter", "/nation ally <nation>", "Offer or accept an alliance"],
    ["Charter", "/nation enemy <nation>", "Declare war"],
    ["Charter", "/nation neutral <nation>", "End an alliance, or your side of a war"],
    ["Charter", "/nation toggle neutral", "Keep your nation out of wars"],
    ["Charter", "/nation spawn [nation]", "Teleport to a nation"],
    ["Charter", "/plot claim", "Buy the plot you stand in"],
    ["Charter", "/plot forsale <price>", "Put a plot up for sale"],
    ["Charter", "/plot set type <type>", "Make a plot a shop, embassy, arena, inn, farm, wilds or jail"],
    ["Charter", "/plot perm <group> <action> on|off", "Who may do what on your plot"],
    ["Charter", "/res friend add <player>", "Let a friend build on your plots"],
    ["Charter", "/claim here", "Claim the chunk you stand in for yourself"],
    ["Charter", "/claim trust <player> [level]", "Trust someone with doors, chests or everything"],
    ["Charter", "/claim toggle <switch>", "Your claims' PvP, explosions, fire, mobs or doors"],
    ["Charter", "/claim buy <chunks>", "Buy more claim chunks"],
    ["Charter", "/mail", "Open your post"],
    ["Charter", "/mail send <player> <message>", "Send a quick letter"],
    ["Charter", "/res bail", "Pay bail to leave jail"],
    ["Charter", "/tc <message>", "Talk to your town"],
    ["Charter", "/nc <message>", "Talk to your nation"],
    ["Charter", "/ac <message>", "Talk to your nation and allies"],
    ["Charter", "/charter editor", "Edit the config in your browser with your server's settings (operator)"],
    ["Charter", "/charter applyedits <code>", "Apply changes made in the config editor, no restart (operator)"],
    ["Charter", "/charter reload", "Re-read the config after editing it by hand (operator)"],
    ["Charter", "/charter serverland add", "Protect the chunk you stand in as server land (operator)"],
    ["Charter", "/charter allowance <player> <chunks>", "Give or take claim chunks (operator)"],
    ["Charter", "/charter importflan", "Turn every Flan claim into Charter land (operator)"],
    ["Charter", "/charter bypass", "Ignore protection yourself (operator)"],
    ["Shopfront", "/market", "Travel to the Market Square"], ["Shopfront", "/market leave", "Go back to where you came from"],
    ["Shopfront", "/market rent", "Rent the plot you stand on"], ["Shopfront", "/market extend", "Pay rent ahead"],
    ["Shopfront", "/market autorenew on", "Renew your rent automatically"], ["Shopfront", "/market plots", "List your plots"],
    ["Shopfront", "/market home", "Go to your plot"], ["Shopfront", "/market trust <player>", "Let someone build on your plot"],
    ["Shopfront", "/market name <name>", "Name your shop"], ["Shopfront", "/market greeting <text>", "Set the greeting visitors see"],
    ["Shopfront", "/market merge <direction>", "Merge plots into one shop"], ["Shopfront", "/market unmerge <direction>", "Split a merged shop"],
    ["Shopfront", "/market transfer <player>", "Hand a plot over"], ["Shopfront", "/market abandon", "Give a plot up"],
    ["Shopfront", "/market directory", "Open the Market Directory"], ["Shopfront", "/market dashboard", "Open the Merchant Dashboard"],
    ["Shopfront", "/market employee <player> <role>", "Hire a manager, stockkeeper or cashier"], ["Shopfront", "/market fire <player>", "Let an employee go"],
    ["Shopfront", "/market salary <name> <amount>", "Pay an employee every salary period"], ["Shopfront", "/market stock threshold <n>", "Set the low-stock alert"],
    ["Shopfront", "/market ship [count]", "Send the held stack to your Delivery Crate"], ["Shopfront", "/market loyalty card", "See your loyalty tier at a shop"],
    ["Shopfront", "/market discount <tier> <percent>", "Give loyal customers a discount"], ["Shopfront", "/market history", "Recent sales"],
    ["Shopfront", "/market report", "Takings, salaries and taxes"], ["Shopfront", "/market open", "Open your shop"], ["Shopfront", "/market close", "Close your shop"],
    ["Shopfront", "/market promote", "Promote your shop in the Directory"], ["Shopfront", "/market review <stars> [comment]", "Review a shop you bought from"],
    ["Shopfront", "/market reviews", "Read a shop's reviews"], ["Shopfront", "/market shopoftheweek", "This week's best-selling shop"],
    ["Shopfront", "/market wanted", "Open the Wanted board of buy orders"], ["Shopfront", "/market wanted post <count> <price each>", "Post a buy order for the held item"],
    ["Shopfront", "/market pickup", "Collect items bought for you"], ["Shopfront", "/market prices", "Price check for the held item"],
    ["Shopfront", "/market help", "Every Market command, grouped"], ["Shopfront", "/shop", "Open the Shop Terminal catalogue (if allowed)"],
    ["Shopfront", "/shop value", "What the held item is worth"], ["Shopfront", "/shop admin price <item> <price>", "Set a Shop Terminal price (operator)"],
    ["Shopfront", "/shop admin restock", "Refill the Shop Terminal now (operator)"], ["Shopfront", "/market event start <type> <minutes>", "Run a festival or rent sale (operator)"],
    ["Shopfront", "/market admin rebuild streets", "Rebuild the Market's streets (operator)"], ["Shopfront", "/market admin wipe", "A fresh Market at the next restart (operator)"],
    ["Shopfront", "/shopfront editor [file]", "Edit a config file in your browser with your server's settings (operator)"],
    ["Shopfront", "/shopfront applyedits <code>", "Apply changes made in the config editor, no restart (operator)"],
    ["Shopfront", "/shopfront reload", "Re-read the config files after editing them by hand (operator)"],
    ["Shopfront", "/shopfront place town [timber|stone|sandstone]", "Build a walled market town where you stand, in any style (operator)"],
    ["Townhall", "/vote", "Vote links, your votes and streak"], ["Townhall", "/votetop", "This month's top voters"], ["Townhall", "/voteparty", "Votes until the next vote party"],
    ["Townhall", "/keys", "Your virtual crate keys"], ["Townhall", "/crates", "Browse every crate and its prizes"],
    ["Townhall", "/crate set <crate>", "Point the crate you look at to a crate file (operator)"], ["Townhall", "/crate give <player> <crate> [count]", "Give crate keys (operator)"],
    ["Townhall", "/townhall editor", "Edit the config in your browser, then apply it without a restart (operator)"],
    ["Townhall", "/townhall applyedits <code>", "Apply changes made in the config editor (operator)"],
    ["Townhall", "/townhall reload", "Re-read the config and the vote and crate files (operator)"],
    ["Townhall", "/townhall info", "Votifier key and token, ready to copy (operator)"], ["Townhall", "/townhall testvote <player>", "Send a real test vote (operator)"],
    ["Townhall", "/townhall reload", "Reload votes, crates and buttons (operator)"], ["Townhall", "/home", "Your homes in a list screen"],
    ["Townhall", "/sethome [name]", "Save a home where you stand"], ["Townhall", "/delhome <name>", "Delete a home"], ["Townhall", "/spawn", "Go to spawn"],
    ["Townhall", "/setspawn", "Set spawn to the exact block you stand on (operator)"], ["Townhall", "/warp", "The server's warps in a list screen"],
    ["Townhall", "/setwarp <name>", "Create a warp (operator)"], ["Townhall", "/tpa", "Ask to teleport to someone, or ask them over"],
    ["Townhall", "/tpaccept", "Accept a teleport request"], ["Townhall", "/back", "Go back to where you were, or where you died"], ["Townhall", "/rtp", "Teleport somewhere random and safe"],
    ["Townhall", "/heal", "Heal yourself"], ["Townhall", "/feed", "Fill your hunger"], ["Townhall", "/fly", "Toggle flying"], ["Townhall", "/gmc", "Creative mode"],
    ["Townhall", "/repair all", "Repair everything you carry"], ["Townhall", "/invsee <player>", "Look in someone's inventory"], ["Townhall", "/ec", "Open your ender chest"],
    ["Townhall", "/workbench", "A crafting table anywhere"], ["Townhall", "/trash", "Throw items away"], ["Townhall", "/inventory", "Your personal backpack"],
    ["Townhall", "/kit <name>", "Claim a kit"], ["Townhall", "/kit create <name> [cooldown]", "Save your hotbar as a kit (operator)"],
    ["Townhall", "/rename <name>", "Rename the held item"], ["Townhall", "/addlore <text>", "Add a lore line to the held item"], ["Townhall", "/skull <player>", "Get a player's head"],
    ["Townhall", "/r <message>", "Reply to your last whisper"], ["Townhall", "/nick <name>", "Set a nickname"], ["Townhall", "/afk", "Mark yourself away"],
    ["Townhall", "/seen <player>", "When someone was last online"], ["Townhall", "/playtime", "How long you've played"],
    ["Townhall", "/mute <player>", "Mute a player (operator)"], ["Townhall", "/tempban <player> <time>", "Ban someone for a while (operator)"],
    ["Townhall", "/vanish", "Disappear from the tab list and the world (operator)"], ["Townhall", "/staffchat", "Talk to staff only"],
    ["Townhall", "/freeze <player>", "Stop a player moving (operator)"], ["Townhall", "/clean", "Clear dropped items nearby (operator)"],
    ["Townhall", "/day", "Make it day (operator)"], ["Townhall", "/balance", "Your money, history and the Pay tab"], ["Townhall", "/pay <player> <amount>", "Pay another player"],
    ["Townhall", "/eco give <player> <amount>", "Give someone money (operator)"], ["Townhall", "/claims", "Your Flan claims, trust and the claim block shop"],
  ];

  const SHOTS = [
    ["Charter", "charter/postman-on-the-way.webp", "The postman", "A postman walks your mail to your post box."],
    ["Charter", "charter/town-overview.webp", "The town screen", "Your town's level, land, bank, tax and upkeep."],
    ["Charter", "charter/town-map.webp", "The land map", "Towns, nations, allies, enemies and personal claims around you."],
    ["Charter", "charter/town-rules.webp", "Town rules", "Who may build, break, switch and use items, for each group."],
    ["Charter", "charter/town-claims.webp", "Your own land", "Personal claims outside towns, with trusted friends."],
    ["Charter", "charter/post-letter.webp", "The post office", "Letters, parcels and courier contracts."],
    ["Charter", "charter/post-contracts.webp", "Courier contracts", "Carry a parcel to its recipient's post box and get paid."],
    ["Charter", "charter/xaeros-maps.webp", "On Xaero's maps", "Towns drawn on Xaero's World Map and Minimap."],
    ["Charter", "charter/journeymap.webp", "On JourneyMap", "Towns drawn on JourneyMap, with their names."],
    ["Townhall", "townhall/00-six-crate-models.webp", "The six crate models", "Classic, Supply Crate, Strongbox, Royal Coffer, Reliquary and Ender Vault, each with its name floating above it."],
    ["Townhall", "townhall/01-crate-catalog.webp", "Crate catalogue", "/crates shows every crate. Pick one to see its rewards."],
    ["Townhall", "townhall/02-crate-preview.webp", "Crate preview", "Every prize, your keys and how many you've opened. Hover a prize to see its chance."],
    ["Townhall", "townhall/03-crate-spinning.webp", "The reel spinning", "The prize is already picked on the server; the reel just shows it."],
    ["Townhall", "townhall/04-crate-won.webp", "A prize won", "The reel lands on your prize. Open again if you have more keys."],
    ["Townhall", "townhall/05-configurator-models.webp", "Crate setup: models", "Admins pick a crate's model with the crate wand. It changes the look, not the rewards."],
    ["Townhall", "townhall/06-configurator-rewards.webp", "Crate setup: rewards", "Pick which reward profile a crate uses."],
    ["Townhall", "townhall/07-configurator-settings.webp", "Crate setup: settings", "Turn opening on or off and set the floating label."],
    ["Townhall", "townhall/08-homes.webp", "Homes", "Search, teleport to or delete your homes, or set one where you stand."],
    ["Townhall", "townhall/09-teleport-requests.webp", "Teleport to a player", "Send a /tpa or /tpahere request to anyone online."],
    ["Townhall", "townhall/10-warps.webp", "Warps", "Search the server's warps and go to one."],
    ["Townhall", "townhall/11-money-balance.webp", "Balance", "Your bank balance and your recent payments and rewards."],
    ["Townhall", "townhall/12-money-pay.webp", "Paying a player", "Pick a player and send them money from your bank."],
    ["Townhall", "townhall/13-money-admin.webp", "Money admin", "Ops see a player's history and give, take or set their money."],
    ["Townhall", "townhall/14-claims-overview.webp", "Claims overview", "With Flan, /claims shows your claim blocks and claims, with Teleport buttons."],
    ["Townhall", "townhall/15-claims-trust.webp", "Trusting players", "Make players co-owners of a claim or change their group."],
    ["Townhall", "townhall/16-claims-shop.webp", "Buying claim blocks", "Packs of claim blocks, paid from your bank."],
    ["Shopfront", "shopfront/market-town.webp", "A market town", "A walled town with eight merchants' stalls, a well and benches you can sit on."],
    ["Shopfront", "shopfront/market-town-gate.webp", "Market town gate", "Corner towers, a timber-and-stone wall and arched gates."],
    ["Shopfront", "shopfront/market-town-stone.webp", "Stone market town", "The stone style, for hills, plateaus and snowy lands: deepslate roofs and stone counters."],
    ["Shopfront", "shopfront/market-town-sandstone.webp", "Sandstone market town", "The desert style: sandstone walls, red sandstone roofs and acacia trees."],
    ["Shopfront", "shopfront/stone-furniture.webp", "Stone furniture", "Counters, stall frames, benches and planters in twelve stones."],
    ["Shopfront", "shopfront/cobblemon-creatures.webp", "Pennypig, Awnmit and Cratling", "With Cobblemon, three creatures of Shopfront's own live around market towns."],
    ["Shopfront", "shopfront/merchant-camp.webp", "Outcast merchant camps", "With Structory, a merchant's camp can be one of its settlements."],
    ["Shopfront", "shopfront/square-fountain.webp", "The Market Square fountain", "A raised basin, a carved column and benches round it."],
    ["Shopfront", "shopfront/bench-sitting.webp", "Sitting on a bench", "Right-click a Market Bench to sit; sneak to stand."],
    ["Shopfront", "shopfront/plot-gateway.webp", "Plot gateways", "Lantern-topped pillars and a path in from the street."],
    ["Shopfront", "shopfront/shop-terminal.webp", "Shop Terminal", "Buy and sell anything that has a value, by category, with restocks."],
    ["Shopfront", "shopfront/shop-terminal-history.webp", "Terminal history", "Everything you've bought and sold at the terminal."],
    ["Shopfront", "shopfront/supply-requests.webp", "Villager supply requests", "Villagers show what they want, and how many, above their heads."],
    ["Shopfront", "shopfront/village-market.webp", "A village market", "A market hall can generate in villages, with stalls, lanterns and bunting."],
    ["Shopfront", "shopfront/village-merchants.webp", "Village merchants", "Farmer, butcher, blacksmith, mason, gardener, jeweler and two vending machines."],
    ["Shopfront", "shopfront/village-farmer.webp", "Buying from a merchant", "Merchants sell food, tools and blocks for coins, and buy crops, ore and stone."],
    ["Shopfront", "shopfront/desert-market.webp", "Desert market", "Plains, desert, savanna, taiga and snowy villages each get their own style."],
    ["Shopfront", "shopfront/snowy-market.webp", "Snowy market", "Spruce, stone and an icy path."],
    ["Shopfront", "shopfront/furniture-that-trades.webp", "Furniture that trades", "Counters, shelves and baskets that are real Lightman's Currency traders."],
    ["Shopfront", "shopfront/connected-furniture.webp", "Connected furniture", "Counters, glass cases and awnings join into one long shopfront."],
    ["Shopfront", "shopfront/market-stalls.webp", "Market stalls", "Frames and canopies in every wood and all 16 colours."],
    ["Shopfront", "shopfront/billboards.webp", "Billboards", "Show an item and a few lines of text. Glowing ones light up at night."],
    ["Shopfront", "shopfront/dashboard.webp", "Merchant Dashboard", "Every plot, visitor and restock alert in one screen."],
    ["Shopfront", "shopfront/staff.webp", "Staff", "Hire managers, stockkeepers and cashiers and pay them a salary."],
    ["Shopfront", "shopfront/customer-discount.webp", "Loyal customers", "Loyal customers see their discounted price before they buy."],
    ["Shopfront", "shopfront/market-square.webp", "Market Square", "A fountain, benches and the Plot Office where you arrive in the Market."],
    ["Shopfront", "shopfront/market-streets.webp", "Market streets", "Sidewalks, street lamps and a For Rent sign at every plot."],
    ["Shopfront", "shopfront/new-blocks.webp", "The blocks", "Bunting, benches, planters, scales, crates and more."],
  ];
  
  const SITE = {
    // The address the site is served from. Change this one line if the Vercel project gets another name or a custom domain,
    // then run `node scripts/prerender.mjs` again.
    url: "https://voidpulsar-wiki.vercel.app",
    name: "voidpulse",
    repo: "https://github.com/voidpulsaryt/Voidpulsar-Mod-Wiki",
    discord: "https://discord.com/invite/tg8KJkvxUn",
    paypal: "https://paypal.me/KameronBENNETT672",
    versions: { shopfront: "1.19.0", townhall: "1.3.0", charter: "1.0.0" },
    curseforge: { shopfront: "https://www.curseforge.com/minecraft/mc-mods/shopfront", townhall: "https://www.curseforge.com/minecraft/mc-mods/townhall", charter: "https://www.curseforge.com/minecraft/mc-mods/charter-towns-nations-claims-mail" },
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const stripTags = (s) => decode(String(s).replace(/<[^>]+>/g, ""));
  const slug = (t) => t.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
  const guidePath = (mod, page) => `/${mod}${page === "index" ? "" : "/" + page}`;
  const guideFile = (mod, page) => `${mod}/${page === "index" ? "README" : page}.md`;
  const OVERVIEW_TITLES = {
    shopfront: "Shopfront guide: shop furniture and a Market dimension for Lightman's Currency",
    townhall: "Townhall guide: voting, crates and server commands for NeoForge",
    charter: "Charter guide: towns, nations, claims and mail for NeoForge",
  };
  const docTitle = (mod, page, h1) => (page === "index" ? OVERVIEW_TITLES[mod] : `${h1}: ${GUIDES[mod][0]} guide`);
  const pageTitle = (mod, page) => (GUIDES[mod][1].find((p) => p[0] === page) || [, "Overview"])[1];

  // drop the "Need help?" footer every Markdown page ends with; the site has its own
  function cleanMarkdown(md) {
    const cut = md.indexOf("\n---\n\n**Need help");
    return cut > 0 ? md.slice(0, cut) : md;
  }

  // Turn marked's HTML into the site's: ids and links on headings, site links instead of .md links, images from the right folder
  function finishGuideHTML(html, mod, page, updated) {
    const seen = {};
    html = html.replace(/<h([1-3])>([\s\S]*?)<\/h\1>/g, (m, n, inner) => {
      let id = slug(stripTags(inner)) || "section";
      if (seen[id]) id += "-" + seen[id]++; else seen[id] = 1;
      return n === "1" ? `<h1 id="${id}">${inner}</h1>` : `<h${n} id="${id}">${inner} <a class="hlink" href="#${id}" aria-label="Link to this section">#</a></h${n}>`;
    });
    html = html.replace(/<img src="([^"]*)"/g, (m, src) => /^https?:/.test(src) ? `<img loading="lazy" src="${src}"` : `<img loading="lazy" src="${new URL(src, "https://x/" + mod + "/").pathname}"`);
    html = html.replace(/<a href="([^"]*)"/g, (m, href) => {
      if (/^https?:/.test(href)) return `<a href="${href}" target="_blank" rel="noopener"`;
      const l = href.match(/^(?:\.\.\/)?(?:(shopfront|townhall)\/)?([\w-]+)\.md(?:#([\w-]+))?$/);
      if (!l) return m;
      const to = l[1] || (href.startsWith("../") ? "" : mod), pg = l[2] === "README" ? "index" : l[2];
      if (!to) return `<a href="/"`;
      return `<a href="${guidePath(to, pg)}${l[3] ? "#" + l[3] : ""}"`;
    });
    html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
    return html + guideFooter(mod, page, updated);
  }

  function guideFooter(mod, page, updated) {
    const pages = GUIDES[mod][1], i = pages.findIndex((p) => p[0] === page);
    const prev = pages[i - 1], next = pages[i + 1];
    return `<nav class="pager" aria-label="More pages in this guide">
      ${prev ? `<a class="prev" href="${guidePath(mod, prev[0])}"><small>Previous</small>${esc(prev[1])}</a>` : "<span></span>"}
      ${next ? `<a class="next" href="${guidePath(mod, next[0])}"><small>Next</small>${esc(next[1])}</a>` : "<span></span>"}
    </nav>
    <p class="page-meta">${updated ? `Updated <time datetime="${updated}">${new Date(updated + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>. ` : ""}Something wrong or missing? <a href="${SITE.repo}/edit/main/${guideFile(mod, page)}" target="_blank" rel="noopener">Edit this page on GitHub</a> or tell us on <a href="${SITE.discord}" target="_blank" rel="noopener">Discord</a>.</p>`;
  }

  // the h2 sections of a built guide page, for "On this page"
  const sectionsOf = (html) => [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?) <a class="hlink"/g)].map((m) => [m[1], stripTags(m[2])]);
  function sideHTML(mod, page, toc) {
    const other = mod === "shopfront" ? "townhall" : "shopfront";
    const [title, pages] = GUIDES[mod];
    const sub = toc && toc.length >= 3 ? `<ul class="toc" aria-label="On this page">${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join("")}</ul>` : "";
    return `<h2><a href="/${mod}">${title}</a></h2>
      <button class="side-toggle" type="button" aria-expanded="false" aria-controls="side-list"><span>Pages in this guide</span><b>${esc(pageTitle(mod, page))}</b></button>
      <div class="side-list" id="side-list"><ul>${pages.map(([p, t]) => `<li><a href="${guidePath(mod, p)}"${p === page ? ' aria-current="page"' : ""}>${t}</a>${p === page ? sub : ""}</li>`).join("")}</ul>
      <p class="other">Also see the <a href="/${other}">${GUIDES[other][0]} guide</a>, or <a href="/commands">find a command</a>.</p></div>`;
  }

  const cmdHTML = ([mod, c, w]) => `<li><button class="cmd" data-mod="${mod}" data-c="${esc(c)}"><code>${esc(c)}</code><span class="what">${esc(w)}</span><span class="mod">${mod}</span></button></li>`;
  const shotHTML = (s, i) => `<figure class="shot" data-mod="${s[0]}"><button data-i="${i}" aria-label="Open ${esc(s[2])} full size"><img src="/images/${s[1]}" alt="${esc(s[2])}: ${esc(s[3])}" loading="lazy" width="400" height="250"></button><figcaption><b>${esc(s[2])}</b> ${esc(s[3])}</figcaption></figure>`;

  root.VP = { GUIDES, CMDS, SHOTS, SITE, esc, stripTags, slug, guidePath, guideFile, pageTitle, docTitle, cleanMarkdown, finishGuideHTML, sideHTML, sectionsOf, cmdHTML, shotHTML };
  if (typeof module !== "undefined" && module.exports) module.exports = root.VP;
})(typeof window !== "undefined" ? window : globalThis);
