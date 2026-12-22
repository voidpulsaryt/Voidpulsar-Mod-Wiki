# Commands

`/market help` in game lists every command, grouped. Commands for operators need permission level 2.

## Travel and plots

| Command | What it does |
|---|---|
| `/market` | Go to the Market Square |
| `/market leave` | Go back to where you came from |
| `/market plots` | Your plots |
| `/market rent` | Rent the plot you stand on |
| `/market extend` | Pay rent ahead |
| `/market autorenew on\|off` | Renew rent automatically |
| `/market info` | About the plot you stand on |
| `/market home [number]` | Go to your plot (or your second, third...) |
| `/market trust <player>` / `untrust <player>` | Let someone build on your plot |
| `/market name <name>` / `greeting <text>` | Shop name and the greeting visitors see |
| `/market merge <direction>` / `unmerge <direction>` | Merge plots into one shop, or split them |
| `/market transfer <player>` then `confirm` | Hand a plot over |
| `/market abandon` | Give a plot up |
| `/market directory` | Open the Market Directory |

## Running a shop

| Command | What it does |
|---|---|
| `/market dashboard` | Open the Merchant Dashboard |
| `/market employee <player> <role>` / `employees` / `fire <player>` | Staff |
| `/market salary <name> <amount>` | Set an employee's pay |
| `/market stock` / `stock threshold <n>` | Stock levels and the low-stock alert |
| `/market ship [count]` / `shipments` | Send goods to your Delivery Crate |
| `/market loyalty` / `loyalty card` | Loyalty tiers |
| `/market discount <tier> <percent>` / `discounts on\|off` | Loyalty discounts for your customers |
| `/market history` / `report` | Sales history and a money summary |
| `/market open` / `close` | Open or close your shop |
| `/market festival <percent>` | Your sale during a festival |
| `/market promote` | Promote your shop in the Directory |
| `/market review <stars> [comment]` / `reviews` | Reviews |
| `/market shopoftheweek` | This week's winner |

## Trading

| Command | What it does |
|---|---|
| `/market wanted` | Open the Wanted board |
| `/market wanted list` / `search <item>` | Buy orders in chat |
| `/market wanted post <count> <price each>` | Post a buy order for the held item |
| `/market wanted sell <id> [count]` / `cancel <id>` | Sell to an order, or cancel yours |
| `/market pickup` | Collect items bought for you |
| `/market prices` | Price check for the held item |

## Shop Terminal

| Command | What it does |
|---|---|
| `/shop` | Open the catalogue (needs `shopCommand` on, or operator) |
| `/shop value` | What the held item is worth |
| `/shop admin price <item> <price>` | Set an item's price (operator) |
| `/shop admin reset <item>` | Back to the worked-out price |
| `/shop admin remove <item>` | Take an item out of the shop |
| `/shop admin restock` | Refill all stock now |
| `/shop admin revalue` | Work every item value out again |

## Operators

| Command | What it does |
|---|---|
| `/market event start <type> <minutes> [name]` / `event stop` | Run a festival, rent sale or grand opening |
| `/market admin evict` | Remove the renter of the plot you stand on |
| `/market admin reset` | Free and clear the plot you stand on |
| `/market admin extend <periods>` | Extend the plot you stand on for free |
| `/market admin plots <player>` | List someone's plots |
| `/market admin rebuild streets` / `rebuild plots` / `rebuild stop` | Rebuild the Market |
| `/market admin wipe` / `wipe cancel` | A fresh Market at the next restart (backed up first) |
| `/shopfront editor [server\|commerce\|common]` | Open a config file in the website's editor with your server's settings |
| `/shopfront applyedits <code>` | Apply changes made in the editor, no restart needed |
| `/shopfront reload` | Re-read the config files after editing them by hand |
| `/shopfront place town [timber\|stone\|sandstone]` | Build a walled market town where you stand, in the style you name (timber if you name none) |
| `/shopfront version` | Show the installed version |

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
