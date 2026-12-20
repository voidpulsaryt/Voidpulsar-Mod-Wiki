# Voidpulsar Mod Wiki

Guides for **Shopfront** and **Townhall**, two NeoForge 1.21.1 mods for running a Minecraft server with a real economy.

This repo is also the website: `index.html` is an interactive site (a pixel market street, a crate opener, a price calculator, a villager mini-game, a command finder, a config editor and a screenshot gallery) that reads these Markdown pages. It's plain HTML, CSS and JavaScript with no build step, so Vercel can serve it as it is.

[![Join the Discord](https://img.shields.io/badge/Discord-Join%20the%20server-5865F2?logo=discord&logoColor=white)](https://discord.com/invite/tg8KJkvxUn)
[![Donate with PayPal](https://img.shields.io/badge/PayPal-Support%20development-00457C?logo=paypal&logoColor=white)](https://paypal.me/KameronBENNETT672)

## The mods

### [Shopfront](shopfront/README.md)
![Shopfront](https://raw.githubusercontent.com/voidpulsaryt/Shopfront-images/main/header.png)

An add-on for Lightman's Currency that turns it into a whole shopping town: furniture that really trades, a rentable Market dimension, staff, loyalty, billboards, buy orders, village markets, a server Shop Terminal and villager supply requests.

### [Townhall](townhall/README.md)
![Townhall](https://raw.githubusercontent.com/voidpulsaryt/Townhall-images/main/header.png)

Server voting with a built-in Votifier listener, crates with a spinning reward screen, and 80+ everyday server commands (homes, warps, `/tpa`, kits, moderation), all with proper screens and LuckPerms support.

## Using them together

Both mods work on their own. Together they connect:

- Townhall's votes and crates can give **Shopfront free Market rent** and **shop promotions**.
- Both use **Lightman's Currency** bank accounts, so money from votes, crates, shops, the Shop Terminal and villager requests all ends up in one place.
- Both support **Flan** claims.

## Support

- **Discord:** questions, bug reports and ideas: [https://discord.com/invite/tg8KJkvxUn](https://discord.com/invite/tg8KJkvxUn)
- **Donations:** if the mods help your server, you can support development at [paypal.me/KameronBENNETT672](https://paypal.me/KameronBENNETT672). Thank you!

---

**Need help or have an idea?** Join the [Discord](https://discord.com/invite/tg8KJkvxUn). **Like the mods?** You can support development on [PayPal](https://paypal.me/KameronBENNETT672).

[Wiki home](README.md) · [Shopfront](shopfront/README.md) · [Townhall](townhall/README.md)

## Building the site

Every address (like `/townhall/crates`) is a real HTML page, so search engines and Discord link previews can read it. After editing a guide, `scripts/template.html` or `assets/site-data.js`, rebuild the pages and commit the result:

```
node scripts/prerender.mjs
```

That also writes `sitemap.xml`, `robots.txt` and the search index. The site's address is set in `assets/site-data.js` (`SITE.url`); change it there if the Vercel project or domain changes, then rebuild. The pixel icons come from `scripts/icons.py`.

