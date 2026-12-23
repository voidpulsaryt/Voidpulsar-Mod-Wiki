# Running a shop

![Merchant Dashboard](../images/shopfront/dashboard.webp)

## Merchant Dashboard

`/market dashboard`, or the button in the Plot Office, opens one screen for all your shops, with five tabs:

- **Overview:** rent, auto-renew and pay ahead.
- **Sales:** takings and best sellers.
- **Stock:** what's running low.
- **Staff:** hiring, roles and pay.
- **Loyalty:** customer tiers and discounts.

## Employees

![Staff](../images/shopfront/staff.webp)

Hire anyone who has played on the server with `/market employee <player> <role>`, or from the Dashboard:

- **Manager:** storage, trades, rules, names, settings, coins and logs.
- **Stockkeeper:** storage and logs.
- **Cashier:** collect and deposit coins, and logs.

Roles give the right LC permissions on every trader on your plot automatically, but never ownership. `/market fire <player>` removes someone.

**Salaries:** `/market salary <name> <amount>` pays an employee from your bank every salary period (default 24 hours). Missed payments are counted, and pay pauses after 3 misses in a row.

## Loyalty

![Customer discount](../images/shopfront/customer-discount.webp)

- **Tiers:** customers become Bronze, Silver and Gold as they buy from you (3, 10 and 25 purchases by default).
- **Discounts:** give each tier an automatic discount (default 2, 5 and 10%; the server caps it at 25%). The discounted price is what LC charges, logs and taxes, and LC's trade screen shows it.
- **Customers** check their tier with `/market loyalty` and `/market loyalty card`.

## Stock alerts

- **When:** you're told once when a trade runs low or sells out, and get a summary when you log in. Managers and stockkeepers can be told too.
- **Threshold:** set it with `/market stock threshold <n>`.

## Deliveries

- **Delivery Crate:** restocks the traders on its plot with the goods they sell, emptiest first.
- **Shipping:** `/market ship [count]` sends the stack in your hand to your crate from anywhere, for a small fee after a short delay. `/market shipments` lists what's on the way.
- **Farms:** hoppers and pipes can fill a Delivery Crate (never empty it), so a farm can restock your shop.

## Open, closed and reviews

- **Open and closed:** `/market close` and `/market open` (or the Open/Closed Sign). A closed shop turns customers away, but you and your staff can still use it.
- **Reviews:** after their first purchase, each customer gets one chat message with five clickable stars to rate your shop. They can also leave a 1 to 5 star review with `/market review <stars> [comment]`. `/market reviews` shows them, and the Market Directory can sort shops by best rated. Operators can turn the chat prompt off with `askForReviews`.
- **Shop of the Week:** every Monday the shop with the most sales in the past week wins. It's announced to everyone and gets the top spot in the Directory.
- **History:** `/market history` lists recent sales, and `/market report` sums up takings, salaries and taxes.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
