"""Makes assets/data/configs.json for the config editor out of the .toml files the mods write.

Start a test world with the mods once so the files exist, then:

    python3 tools/config-schema.py RUN_DIR [VERSION]

RUN_DIR is the game folder (the one with config/ in it). The serverconfig files are read from
RUN_DIR/saves/*/serverconfig or RUN_DIR/world/serverconfig, whichever exists.
"""
import json, re, sys

def parse(path):
    cur = {"name": "", "about": "", "raw": [], "keys": []}
    sections, comments, head = [cur], [], []
    for raw in open(path, encoding="utf-8"):
        line = raw.strip()
        if not line:
            continue
        if line.startswith("#"):
            comments.append(line.lstrip("#").strip()); continue
        m = re.match(r"^\[(.+)\]$", line)
        if m:
            cur = {"name": m.group(1), "about": " ".join(c for c in comments if not c.startswith(("Default:", "Range:", "Allowed Values:"))), "raw": comments, "keys": []}
            sections.append(cur); comments = []; continue
        m = re.match(r'^([A-Za-z0-9_"\.]+)\s*=\s*(.+)$', line)
        if m:
            key, val = m.group(1).strip('"'), m.group(2).strip()
            entry = {"key": key, "about": [], "default": None, "raw": comments}
            if comments and comments[0].startswith("Each command:"):
                cur["about"] = " ".join(comments[:2]); comments = comments[2:]
            for c in comments:
                if c.startswith("Default:"): entry["defaultText"] = c[8:].strip()
                elif c.startswith("Range:"):
                    r = c[6:].strip()
                    if "~" in r:
                        lo, hi = [x.strip() for x in r.split("~")]
                        entry["min"], entry["max"] = (float(lo) if lo not in ("", "-") else None), (float(hi) if hi not in ("", "-") else None)
                    elif r.startswith(">"): entry["min"] = float(r.lstrip("> ="))
                elif c.startswith("Allowed Values:"): entry["choices"] = [x.strip() for x in c[15:].split(",")]
                else: entry["about"].append(c)
            entry["about"] = " ".join(entry["about"])
            if val.startswith("["):
                entry["type"] = "list"; entry["value"] = json.loads(val.replace("'", '"'))
            elif val in ("true", "false"):
                entry["type"] = "bool"; entry["value"] = val == "true"
            elif val.startswith('"'):
                entry["type"] = "choice" if "choices" in entry else "string"; entry["value"] = json.loads(val)
            elif re.match(r"^-?\d+$", val):
                entry["type"] = "int"; entry["value"] = int(val)
            else:
                entry["type"] = "float"; entry["value"] = float(val)
            entry["default"] = entry["value"]
            cur["keys"].append(entry); comments = []
    sections = [s for s in sections if s["keys"]]
    return {"sections": sections}

FILES = {
    "townhall-common": ("Townhall", "config/townhall-common.toml",
        "The main Townhall settings: the vote listener, which commands are on, teleports, chat and Flan/Lightman's Currency options."),
    "lcshopfront-server": ("Shopfront", "serverconfig/lcshopfront-server.toml",
        "The Market, renting, staff, loyalty, stock alerts, deliveries, events and Flan. It lives in each world's serverconfig folder; put a copy in defaultconfigs to use it for new worlds."),
    "lcshopfront-commerce": ("Shopfront", "serverconfig/lcshopfront-commerce.toml",
        "Item values, the Shop Terminal and villager supply requests. Also per world, like the server config."),
    "charter-common": ("Charter", "config/charter-common.toml",
        "Everything in Charter: towns, nations, personal claims, protection, jail, mail and money without Lightman's Currency."),
    "lcshopfront-common": ("Shopfront", "config/lcshopfront-common.toml",
        "Village markets, their merchants' stock, and the Cobblemon options."),
}


def find(run, where):
    import glob, os
    if not where.startswith("serverconfig/"):
        return os.path.join(run, where)
    hits = glob.glob(os.path.join(run, "world", where)) + glob.glob(os.path.join(run, "saves", "*", where))
    if not hits:
        sys.exit(f"Can't find {where} under {run}. Open a world first.")
    return hits[0]


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    import os
    run = sys.argv[1]
    version = sys.argv[2] if len(sys.argv) > 2 else ""
    out = {}
    for key, (mod, where, about) in FILES.items():
        path = find(run, where)
        if not os.path.exists(path):
            print("skipping", key, "(no", path + ")")
            continue
        d = parse(path)
        d.update({"mod": mod, "file": where, "about": about, "version": version})
        out[key] = d
        print(key, sum(len(s["keys"]) for s in d["sections"]), "settings")
    target = os.path.join(os.path.dirname(__file__), "..", "assets", "data", "configs.json")
    old = json.load(open(target)) if os.path.exists(target) else {}
    old.update(out)  # files from mods that weren't installed keep their old entry
    json.dump(old, open(target, "w"), indent=1)
