"""Write assets/data/townhall-perms.json from Townhall's source (THConfig.java and Perms.java).

Run again after adding a command to Townhall:  python3 tools/perms.py [path to the Townhall project]
"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1] if len(sys.argv) > 1 else "/home/claude/th12") / "src/main/java/dev/voidpulse/townhall"

config = (SRC / "THConfig.java").read_text()
perms = (SRC / "Perms.java").read_text()

def strings(block):
    return re.findall(r'"([^"]+)"', block)

groups_src = re.search(r"COMMAND_GROUPS = \{(.*?)\};", config, re.S).group(1)
groups = [strings(g) for g in re.findall(r"\{([^{}]*)\}", groups_src)]
everyone = set(strings(re.search(r"EVERYONE_BY_DEFAULT = java\.util\.Set\.of\((.*?)\);", config, re.S).group(1)))
extras = strings(re.search(r"EXTRAS = \{(.*?)\};", perms, re.S).group(1))
extra_everyone = set(strings(re.search(r"EVERYONE = Set\.of\((.*?)\)", perms).group(1)))

# What each command does: taken from the site's command list, with the rest written here.
said = {}
for cmd, about in re.findall(r'\["Townhall", "/(\S+)[^"]*", "([^"]+)"\]', (HERE / "src/data.ts").read_text()):
    said.setdefault(cmd, re.sub(r" \(operator\)$", "", about))
said.update({
    "votes": "See how many times you or another player voted", "crate": "Place, set up and give out crates",
    "homes": "List your homes", "warps": "List the server's warps", "delwarp": "Delete a warp",
    "tpahere": "Ask someone to teleport to you", "tpdeny": "Turn down a teleport request",
    "tpacancel": "Cancel a request you sent", "tpall": "Bring every player to you", "tphere": "Bring one player to you",
    "tpoffline": "Go to where an offline player logged out", "god": "Toggle taking no damage", "gm": "Change game mode",
    "gms": "Survival mode", "gma": "Adventure mode", "gmsp": "Spectator mode", "speed": "Change walk or fly speed",
    "repair": "Repair the held item, or everything with /repair all", "clearinventory": "Empty an inventory",
    "kits": "List the kits you can claim", "setlore": "Replace a lore line on the held item",
    "removelore": "Remove a lore line from the held item", "glow": "Make the held item glow",
    "unbreakable": "Make the held item unbreakable", "reply": "Reply to your last whisper (/r)",
    "broadcast": "Send a message to everyone", "motd": "Show the message of the day", "unmute": "Unmute a player",
    "tempmute": "Mute someone for a while", "sudo": "Run a command as another player", "cleanh": "Clear dropped items in loaded chunks",
    "delete": "Delete a player's Townhall data", "night": "Make it night", "sun": "Clear the weather",
    "rain": "Make it rain", "thunder": "Start a thunderstorm", "townhall": "Admin tools: /townhall reload, editor, info, testvote, commands",
    "lobby": "Go to the lobby", "setlobby": "Set where /lobby lands you, or rebuild the lobby",
})
extra_about = {
    "vanish.see": "See vanished staff", "bypass.cooldown": "Skip teleport warm-ups and cooldowns",
    "staff": "Read and write in staff chat", "ec.others": "Open another player's ender chest",
    "nick.color": "Use colour codes in nicknames", "heal.others": "Heal or feed other players",
    "fly.others": "Toggle flying for other players", "invsee.edit": "Change items in /invsee",
    "crate.preview": "See a crate's prizes", "crate.configure": "Change crate models, rotation and settings",
    "crate.remove": "Remove placed crates", "lobby.build": "Build in the lobby and keep your own game mode there",
}

out = {"commands": [], "extras": []}
for g in groups:
    for name in g[1:]:
        out["commands"].append({"group": g[0], "name": name, "node": f"townhall.command.{name}",
                                "everyone": name in everyone, "about": said.get(name, "")})
out["commands"].append({"group": "admin", "name": "townhall", "node": "townhall.command.townhall",
                        "everyone": False, "about": said["townhall"]})
for name in extras:
    if name not in extra_about:
        continue   # registered, but nothing checks it yet
    out["extras"].append({"node": f"townhall.{name}", "everyone": name in extra_everyone, "about": extra_about[name]})

missing = [c["name"] for c in out["commands"] if not c["about"]]
if missing:
    sys.exit("No description for: " + ", ".join(missing))
dest = HERE / "assets/data/townhall-perms.json"
dest.write_text(json.dumps(out, indent=1) + "\n")
print(f"{len(out['commands'])} command nodes, {len(out['extras'])} extra nodes -> {dest.relative_to(HERE)}")
