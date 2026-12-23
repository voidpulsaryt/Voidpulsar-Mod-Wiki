# Crates

![Six crate models](../images/townhall/00-six-crate-models.webp)

## Placing crates

1. Take the **Crate** block from the creative tab and place it.
2. Look at it and run `/crate set <crate>`.

## The Crate Configurator

Use the Configurator item (`/give @s townhall:crate_wand`) on a crate, or `/crate config`. It has three tabs:

- **Models:** Classic, Supply Crate, Iron Strongbox, Royal Coffer, Arcane Reliquary or Ender Vault. Changing the look never touches the prizes or keys.
- **Rewards:** which crate it gives.
- **Settings:** turn opening on or off for maintenance, hide the floating name, write your own name, rotate it, or remove it with a confirm step.

Configuring and removing crates need `townhall.crate.configure` and `townhall.crate.remove` (operators by default).

## Opening

![See every prize first](../images/townhall/02-crate-preview.webp)

- **Previewing:** left-click a crate, or right-click it without a key, to see every prize in its rarity's colour. Hover a prize for its exact chance.
- **Opening:** right-click with a key, or press **Open**. A reel races past the marker, slows down and lands on your prize. Sneak while clicking to skip the spin.
- **Closing early** still gives the prize. The server picks it when the key is used, so it's never lost or given twice.
- **Effects:** at a crate block, each style has its own sound and particles when the key goes in, and a bigger burst when the prize lands. Rarer prizes get chimes, fireworks and, for legendary, a totem burst.
- **Announcements:** rare wins are announced to the whole server.
- **Virtual keys:** keys that didn't fit in your inventory are used automatically. `/keys` lists them.

## The catalogue

![Crate catalogue](../images/townhall/01-crate-catalog.webp)

`/crates` lists every crate with key totals and how many times you've opened each. Pick one to see its prizes.

- **inCatalog:** set `false` to hide a crate.
- **remoteOpen:** set `true` to let players open it from the catalogue instead of visiting the crate.

## Crate files

Each file in `config/townhall/crates/` is one crate, and the file name is its ID.

```json
{
  "name": "&6Vote Crate",
  "keyName": "&6Vote Key",
  "announce": ["epic", "legendary"],
  "prizes": [
    {"name": "&bDiamonds", "rarity": "rare", "weight": 8, "rewards": [{"type": "item", "item": {"id": "minecraft:diamond", "count": 4}}]}
  ],
  "buttons": {"28": "key_info", "29": "vote_link", "30": "browse", "31": "close"},
  "inCatalog": true,
  "remoteOpen": false
}
```

- **weight:** relative. A prize's chance is its weight divided by the total.
- **rarity:** `common`, `uncommon`, `rare`, `epic` or `legendary`.
- **Several rewards:** a prize can bundle several rewards.

## Custom buttons

Files in `config/townhall/buttons/` define buttons you can put in any slot (0 to 31) of a crate screen. A button can have:

- an icon, a name and lore;
- commands, which run as the clicking player with that player's own permissions;
- messages;
- an action: `open`, `refresh`, `catalog` or `close`.

Placeholders: `{player}`, `{crate}`, `{crate_name}`, `{physical_keys}`, `{virtual_keys}`, `{total_keys}`, `{opens}`.

`/townhall reload` applies changes to crates and buttons.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
