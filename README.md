# Voidpulsar Mod Wiki

The guides for my NeoForge 1.21.1 mods, **Shopfront**, **Townhall**, **Charter** and **Void Sovereign**. You can read them here on GitHub, but they're nicer at **[www.voidpulsemods.dev](https://www.voidpulsemods.dev)**, which also has a command finder, a config editor and a screenshot gallery.

[![Join the Discord](https://img.shields.io/badge/Discord-Join%20the%20server-5865F2?logo=discord&logoColor=white)](https://discord.com/invite/tg8KJkvxUn)
[![Donate with PayPal](https://img.shields.io/badge/PayPal-Support%20development-00457C?logo=paypal&logoColor=white)](https://paypal.me/KameronBENNETT672)

## The mods

### [Shopfront](shopfront/README.md)

![Shopfront](https://raw.githubusercontent.com/voidpulsaryt/Shopfront-images/main/header.png)

An add-on for Lightman's Currency where shops are things you build: counters, shelves and stalls that really trade. Players rent plots in a Market dimension, hire staff and advertise, and villages get market halls with merchants. [Watch the trailer](https://youtu.be/WCR0-hhxZLk).

### [Townhall](townhall/README.md)

![Townhall](https://raw.githubusercontent.com/voidpulsaryt/Townhall-images/main/header.png)

Voting with a built-in Votifier listener, crates with a spinning reel, and over 80 everyday commands like homes, warps, `/tpa`, kits and moderation, all with proper screens and LuckPerms nodes. [Watch the trailer](https://youtu.be/6ERnXGMHoFU).

### [Charter](charter/README.md)

![Charter](https://www.voidpulsemods.dev/images/curseforge/charter/banner-hero.png)

Towny-style towns and nations, claims for players who don't want a town (so you can drop Flan), and a post office with a postman who brings your mail. Towns show on Xaero's maps and JourneyMap. [Watch the trailer](https://youtu.be/pphCfeWQfTs).

### [Void Sovereign](voidsovereign/README.md)

![Void Sovereign](https://www.voidpulsemods.dev/images/curseforge/voidsovereign/banner-hero.png)

An add-on for Tensura: Reincarnated with one new race that only one player per server can hold: four evolutions, a domain expansion, a dimension with a throne, 3D weapons and armor, and a colossus that guards them.

## Using them together

Each one works alone (Void Sovereign needs Tensura: Reincarnated). With Lightman's Currency installed, Shopfront, Townhall and Charter share the same bank accounts, so money from votes, crates, shops and town taxes ends up in one place. Townhall's votes and crates can pay a Shopfront plot's rent or promote a shop. Charter keeps Shopfront's shops open to visitors inside towns, leaves the Market dimension alone, and stops Townhall homes being set on land you're not allowed into.

Shopfront and Townhall support Flan. Charter replaces it, and can import your Flan claims.

## Help and support

Questions, bug reports and ideas go on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server and you'd like to say thanks, there's [PayPal](https://paypal.me/KameronBENNETT672).

## How the site is put together

It's plain HTML and CSS, with the scripts written in TypeScript and compiled to plain JavaScript. Vercel serves it straight from this repo. There's no framework.

```
charter/, shopfront/, townhall/, voidsovereign/   the guides, as Markdown, plus the HTML pages built from them
assets/css/site.css               all the styling
src/types.d.ts                    the shapes the scripts share: guides, commands, releases, listings
src/data.ts                       guide page lists, every command, the screenshots, servers and modpacks, links and versions
src/guide.ts                      turns a guide's Markdown into a page (shared by the browser and the build)
src/app.ts                        page switching, search, the command finder, the gallery and the server list
src/config-editor.ts              the /config page
src/calculator.ts                 the Charter cost calculator on /charter/costs
src/rewards.ts                    the /rewards page: Townhall's votes.json, daily.json and crate files
src/tools.ts                      /setup, /permissions, /blocks, "What's new since my version" and download counts
src/flair.ts                      the splash line, hero particles, reading bar, tooltips and picture zoom
assets/js/                        the compiled scripts the pages load (built from src/, don't edit)
assets/data/                      configs.json for the editor, search.json, releases.json and notes.json (built),
                                  townhall-files.json, townhall-perms.json and shopfront-blocks.json
assets/blocks/                    Shopfront block pictures for /blocks (drawn by tools/block-icons.py)
es/                               the Spanish pages, as Markdown, plus the HTML built from them
api/downloads.js                  a Vercel function with the CurseForge download counts (needs CF_API_KEY)
.github/workflows/                posts each new version to Discord (needs the DISCORD_WEBHOOK secret)
images/                           screenshots; images/curseforge/ is used by the CurseForge pages, so don't move it
tools/page.html                   the page every address starts from
tools/build.mjs                   compiles src/, builds the HTML pages, search index and sitemap
tools/config-schema.py            makes configs.json from the mods' .toml files
tools/og-images.py                draws the link-preview images and icons
tools/og-pages.py                 draws a link-preview card for every guide page
tools/build-es.mjs                builds the Spanish pages (run by build.mjs)
tools/perms.py                    makes townhall-perms.json from Townhall's source; run it after adding a command
tools/block-icons.py              draws the /blocks pictures from Shopfront's models and its own textures only
tools/discord-release.mjs         the Discord post, run by the workflow
updates.xml                       RSS feed of every release (built)
update/<modid>.json               NeoForge update-checker files (built)
```

The first time, install TypeScript:

```
npm install
```

After changing a guide, `tools/page.html` or anything in `src/`, rebuild and commit the result:

```
npm run site
```

That compiles the TypeScript and builds every page. Every address, like `/townhall/crates`, gets a real HTML file, so search engines and Discord previews can read it without running any JavaScript. The site's address is `SITE.url` in `src/data.ts`.

## Discord posts and download counts

Both are off until they're given a key:

- **Discord posts:** in Discord, Server Settings > Integrations > Webhooks > New Webhook, pick the channel and copy its URL. In this repo on GitHub, Settings > Secrets and variables > Actions > New repository secret, named `DISCORD_WEBHOOK`. From then on, each new version added to a `changelog.md` is posted when it's pushed.
- **Download counts:** get an API key at [console.curseforge.com](https://console.curseforge.com/). In Vercel, the project's Settings > Environment Variables, add `CF_API_KEY`, then redeploy. The front page then shows each mod's downloads, refreshed about once an hour.

## Adding a server or modpack

`LISTINGS` in `src/data.ts` is the list on [/servers](https://www.voidpulsemods.dev/servers). Copy an entry, fill it in (the fields are explained in `src/types.d.ts`), then run `npm run site`. Servers with an address show whether they're online, using the free [mcsrvstat.us](https://mcsrvstat.us) service.

## Releasing a new version

The changelogs drive everything version-related. Add the new version at the top of the mod's `changelog.md`:

```
## Charter 1.0.1: Optional title

Released 3 January 2027.

A sentence or two about the release. This shows on the Updates page and in the feed.

### Things that changed
- ...
```

Then run `node tools/build.mjs`. That updates the version shown across the site, the home page's latest releases, the Updates page, the RSS feed, and `update/<modid>.json`. Each mod's `neoforge.mods.toml` points its `updateJSONURL` at that file, so players see an update mark in the game's Mods list once you push. Leave out the `Released` line and the release still shows, just without a date.

The Discord and PayPal icons come from [Simple Icons](https://simpleicons.org) (CC0). The logos belong to Discord and PayPal.
