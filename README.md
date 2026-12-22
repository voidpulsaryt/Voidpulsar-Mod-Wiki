# Voidpulsar Mod Wiki

Guides for **Shopfront**, **Townhall** and **Charter**, three NeoForge 1.21.1 mods for running a Minecraft server with a real economy, towns and nations.

This repo is also the website: `index.html` is the site (the guides, a command finder, a config editor and a screenshot gallery), styled in the voidpulse brand from the stream overlays, and it reads these Markdown pages. It's plain HTML, CSS and JavaScript with no build step, so Vercel can serve it as it is.

[![Join the Discord](https://img.shields.io/badge/Discord-Join%20the%20server-5865F2?logo=discord&logoColor=white)](https://discord.com/invite/tg8KJkvxUn)
[![Donate with PayPal](https://img.shields.io/badge/PayPal-Support%20development-00457C?logo=paypal&logoColor=white)](https://paypal.me/KameronBENNETT672)

## The mods

### [Shopfront](shopfront/README.md)
[Watch the trailer](https://youtu.be/WCR0-hhxZLk)

![Shopfront](https://raw.githubusercontent.com/voidpulsaryt/Shopfront-images/main/header.png)

An add-on for Lightman's Currency that turns it into a whole shopping town: furniture that really trades, a rentable Market dimension, staff, loyalty, billboards, buy orders, village markets, a server Shop Terminal and villager supply requests.

### [Townhall](townhall/README.md)
[Watch the trailer](https://youtu.be/6ERnXGMHoFU)

![Townhall](https://raw.githubusercontent.com/voidpulsaryt/Townhall-images/main/header.png)

Server voting with a built-in Votifier listener, crates with a spinning reward screen, and 80+ everyday server commands (homes, warps, `/tpa`, kits, moderation), all with proper screens and LuckPerms support.

### [Charter](charter/README.md)
[Watch the trailer](https://youtu.be/pphCfeWQfTs)

![Charter](https://voidpulsar-wiki.vercel.app/images/curseforge/charter/banner-hero.png)

Towny-style towns and nations with plots, ranks, outposts and wars, personal claims for everyone else (it replaces Flan), and a postal service with a postman, letters, parcels and courier contracts. Shows on Xaero's maps and JourneyMap.

## Using them together

Each mod works on its own. Together they connect:

- Townhall's votes and crates can give **Shopfront free Market rent** and **shop promotions**.
- Both use **Lightman's Currency** bank accounts, so money from votes, crates, shops, the Shop Terminal and villager requests all ends up in one place.
- All three use **Lightman's Currency**, and Charter's towns keep Shopfront's shops usable by visitors and stay out of the Market.
- Charter keeps Townhall's nicknames and crates working in towns, and stops homes being set in land that keeps you out.
- Shopfront and Townhall support **Flan** claims; Charter replaces Flan and can import its claims.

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

That also writes `sitemap.xml`, `robots.txt` and the search index. The site's address is set in `assets/site-data.js` (`SITE.url`); change it there if the Vercel project or domain changes, then rebuild.

