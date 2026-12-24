"""Draw an icon for each Shopfront block from its block model, for the block catalogue.

    python3 tools/block-icons.py [path to the Shopfront project]

Writes assets/blocks/<id>.png and assets/data/shopfront-blocks.json.

Only Shopfront's own textures are used. Textures from Minecraft and other mods (planks, stone, wool...)
are never copied: each is replaced by a plain pattern drawn here in a colour picked from its name.
"""
import hashlib, json, random, re, sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent.parent
MOD = Path(sys.argv[1] if len(sys.argv) > 1 else "/home/claude/work") / "src/main/resources/assets/lcshopfront"
OUT = HERE / "assets/blocks"
OUT.mkdir(parents=True, exist_ok=True)
S = 4                      # screen pixels per model unit (a block is 16 units)
SIZE = 120

COLOURS = {   # stand-in colours for textures this site doesn't copy
    "dark_oak": (66, 43, 21), "spruce": (114, 84, 48), "birch": (196, 176, 118), "jungle": (160, 115, 80), "acacia": (168, 90, 50),
    "mangrove": (117, 54, 48), "cherry": (226, 178, 172), "bamboo": (194, 173, 80), "crimson": (101, 48, 70), "warped": (43, 104, 99),
    "oak": (162, 130, 78), "fir": (168, 140, 110), "pine": (150, 112, 74), "maple": (196, 120, 72), "redwood": (160, 82, 58),
    "mahogany": (150, 80, 90), "jacaranda": (200, 170, 190), "palm": (190, 120, 70), "willow": (110, 120, 70), "dead": (110, 100, 90),
    "magic": (70, 90, 170), "umbran": (100, 90, 120), "hellbark": (90, 80, 70), "empyreal": (190, 200, 220),
    "gold": (246, 208, 61), "iron": (220, 220, 220), "white_wool": (234, 236, 236), "red_wool": (160, 39, 34), "wool": (234, 236, 236),
    "smooth_stone": (158, 158, 158), "andesite": (136, 136, 137), "diorite": (200, 200, 200), "granite": (154, 106, 89),
    "blackstone": (54, 49, 57), "deepslate": (80, 80, 82), "tuff": (108, 109, 102), "red_sandstone": (186, 99, 29),
    "sandstone": (216, 203, 155), "brick": (150, 97, 83), "cobblestone": (122, 122, 122), "stone": (125, 125, 125),
    "ochrum": (200, 160, 90), "asurine": (80, 120, 180), "scorchia": (70, 60, 55), "scoria": (100, 70, 60), "crimsite": (150, 60, 60),
    "limestone": (190, 185, 170), "veridium": (70, 120, 100), "glass": (200, 230, 240), "water": (60, 100, 200),
    "lantern": (90, 90, 100), "chain": (70, 70, 80), "barrel": (120, 90, 50), "hay": (200, 170, 60), "leaves": (70, 130, 50),
    "dirt": (120, 85, 58), "grass": (110, 160, 70), "flower": (220, 90, 120), "terracotta": (152, 94, 67), "copper": (192, 107, 79),
    "black": (30, 30, 34), "white": (230, 230, 230), "red": (170, 40, 40), "blue": (50, 70, 170), "green": (80, 110, 40),
    "yellow": (240, 200, 50), "orange": (230, 120, 30), "brown": (110, 70, 40), "gray": (70, 74, 78), "light_gray": (150, 150, 145),
    "cyan": (30, 140, 150), "purple": (120, 50, 170), "magenta": (190, 70, 180), "pink": (230, 140, 170), "lime": (110, 190, 30),
    "light_blue": (60, 170, 220),
}

def stand_in(name: str) -> Image.Image:
    """A 16x16 pattern for a texture from Minecraft or another mod."""
    key = name.split("/")[-1]
    colour = next((c for k, c in sorted(COLOURS.items(), key=lambda kv: -len(kv[0])) if k in key), (140, 130, 120))
    rnd = random.Random(hashlib.md5(name.encode()).hexdigest())
    img = Image.new("RGBA", (16, 16))
    wood = any(w in key for w in ("planks", "log", "stem", "bamboo_block"))
    bricks = "brick" in key
    glass = "glass" in key
    for y in range(16):
        for x in range(16):
            f = 1 + rnd.uniform(-0.07, 0.07)
            if wood and "planks" in key and y % 4 == 3: f -= 0.22
            if wood and "log" in key and x % 5 == 0: f -= 0.12
            if bricks and (y % 4 == 3 or (x + (8 if (y // 4) % 2 else 0)) % 8 == 7): f -= 0.25
            a = 255
            if glass:
                edge = x in (0, 15) or y in (0, 15)
                a, f = (230, 0.85) if edge else (70, 1.05)
            img.putpixel((x, y), tuple(max(0, min(255, int(c * f))) for c in colour) + (a,))
    return img

TEX = {}
def texture(ref: str) -> Image.Image:
    if ref in TEX: return TEX[ref]
    ns, _, path = ref.partition(":") if ":" in ref else ("minecraft", "", ref)
    if ns == "lcshopfront" and (MOD / "textures" / f"{path}.png").exists():
        img = Image.open(MOD / "textures" / f"{path}.png").convert("RGBA")
        if img.height > img.width: img = img.crop((0, 0, img.width, img.width))   # animated: first frame
    else:
        img = stand_in(ref)
    TEX[ref] = img
    return img

def full_cube(textures_for):   # the vanilla parents that are just one cube
    return [{"from": [0, 0, 0], "to": [16, 16, 16], "faces": {f: {"texture": t} for f, t in textures_for.items()}}]

VANILLA = {
    "minecraft:block/cube_all": lambda: full_cube({f: "#all" for f in ("up", "north", "west")}),
    "minecraft:block/cube_column": lambda: full_cube({"up": "#end", "north": "#side", "west": "#side"}),
    "minecraft:block/cube_bottom_top": lambda: full_cube({"up": "#top", "north": "#side", "west": "#side"}),
    "minecraft:block/cube": lambda: full_cube({"up": "#up", "north": "#north", "west": "#west"}),
    "minecraft:block/orientable": lambda: full_cube({"up": "#top", "north": "#front", "west": "#side"}),
}

def load_model(ref: str):
    """Elements and textures, following parents."""
    ref = ref if ":" in ref else "minecraft:" + ref
    if ref in VANILLA: return VANILLA[ref](), {}
    ns, path = ref.split(":")
    if ns != "lcshopfront": return None, {}
    f = MOD / "models" / f"{path}.json"
    if not f.exists(): return None, {}
    m = json.loads(f.read_text())
    elements, textures = None, {}
    if "parent" in m: elements, textures = load_model(m["parent"])
    textures = {**textures, **m.get("textures", {})}
    if "elements" in m: elements = m["elements"]
    if m.get("parent", "").endswith("item/generated") or (elements is None and "layer0" in textures):
        return "flat", textures
    return elements, textures

def resolve(t, textures, depth=0):
    while t.startswith("#") and depth < 10:
        t = textures.get(t[1:], "missing"); depth += 1
    return t

VIEW = {"s": S, "cx": 0.0, "cy": 0.0}

def raw(x, y, z):
    # seen from the north-west and above (models are turned round first, so this shows their south and east)
    X, Z = 16 - x, 16 - z
    return ((X - Z) * 0.866, -y + (X + Z) * 0.5)

def project(x, y, z):
    rx, ry = raw(x, y, z)
    return (SIZE / 2 + (rx - VIEW["cx"]) * VIEW["s"], SIZE / 2 + (ry - VIEW["cy"]) * VIEW["s"])

def fit(elements):
    pts = [raw(x, y, z) for e in elements for x in (e["from"][0], e["to"][0]) for y in (e["from"][1], e["to"][1]) for z in (e["from"][2], e["to"][2])]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    w, h = max(xs) - min(xs), max(ys) - min(ys)
    VIEW["s"] = min(S, (SIZE - 8) / max(w, h, 1))
    VIEW["cx"], VIEW["cy"] = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2

def turned(elements):
    """The model turned half round, so its south and east sides face the viewer."""
    swap = {"north": "south", "south": "north", "east": "west", "west": "east"}
    out = []
    for e in elements:
        (x1, y1, z1), (x2, y2, z2) = e["from"], e["to"]
        faces = {swap.get(k, k): v for k, v in e.get("faces", {}).items()}
        for k in ("up", "down"):   # the top turns with it
            if k in faces: faces[k] = {**faces[k], "rotation": (faces[k].get("rotation", 0) + 180) % 360}
        out.append({**e, "from": [16 - x2, y1, 16 - z2], "to": [16 - x1, y2, 16 - z1], "faces": faces})
    return out

def draw_face(canvas, img, tl, tr, bl, shade):
    w, h = img.size
    ax, ay = (tr[0] - tl[0]) / w, (tr[1] - tl[1]) / w
    bx, by = (bl[0] - tl[0]) / h, (bl[1] - tl[1]) / h
    det = ax * by - ay * bx
    if abs(det) < 1e-6: return
    ia, ib, id_, ie = by / det, -bx / det, -ay / det, ax / det
    coeffs = (ia, ib, -(ia * tl[0] + ib * tl[1]), id_, ie, -(id_ * tl[0] + ie * tl[1]))
    px = img.copy()
    if shade < 1:
        r, g, b, a = px.split()
        r, g, b = (ch.point(lambda v: int(v * shade)) for ch in (r, g, b))
        px = Image.merge("RGBA", (r, g, b, a))
    layer = px.transform(canvas.size, Image.AFFINE, coeffs, resample=Image.NEAREST)
    canvas.alpha_composite(layer)

def crop(tex, uv, rotation):
    k = tex.width / 16
    u1, v1, u2, v2 = uv
    box = [min(u1, u2) * k, min(v1, v2) * k, max(u1, u2) * k, max(v1, v2) * k]
    box = [int(round(b)) for b in box]
    if box[2] <= box[0]: box[2] = box[0] + 1
    if box[3] <= box[1]: box[3] = box[1] + 1
    img = tex.crop(box)
    if u1 > u2: img = img.transpose(Image.FLIP_LEFT_RIGHT)
    if v1 > v2: img = img.transpose(Image.FLIP_TOP_BOTTOM)
    if rotation: img = img.rotate(-rotation, expand=True)
    return img

def render(elements, textures, turn=False):
    if turn: elements = turned(elements)
    fit(elements)
    canvas = Image.new("RGBA", (SIZE, SIZE))
    faces = []
    for e in elements:
        (x1, y1, z1), (x2, y2, z2) = e["from"], e["to"]
        for name, f in e.get("faces", {}).items():
            if name == "up":
                corners = ((x1, y2, z1), (x2, y2, z1), (x1, y2, z2)); uv = [x1, z1, x2, z2]; shade = 1.0
                depth = (16 - (x1 + x2) / 2) + (16 - (z1 + z2) / 2) + y2 * 2
            elif name == "north":
                corners = ((x2, y2, z1), (x1, y2, z1), (x2, y1, z1)); uv = [16 - x2, 16 - y2, 16 - x1, 16 - y1]; shade = 0.86
                depth = (16 - (x1 + x2) / 2) + (16 - z1) + (y1 + y2)
            elif name == "west":
                corners = ((x1, y2, z1), (x1, y2, z2), (x1, y1, z1)); uv = [z1, 16 - y2, z2, 16 - y1]; shade = 0.7
                depth = (16 - x1) + (16 - (z1 + z2) / 2) + (y1 + y2)
            else:
                continue
            faces.append((depth, corners, f.get("uv", uv), f.get("rotation", 0), resolve(f.get("texture", ""), textures), shade))
    for depth, corners, uv, rot, ref, shade in sorted(faces, key=lambda t: t[0]):
        if ref.startswith("#") or ref == "missing": continue
        draw_face(canvas, crop(texture(ref), uv, rot), *(project(*c) for c in corners), shade)
    return canvas

def flat(textures):
    canvas = Image.new("RGBA", (SIZE, SIZE))
    img = texture(textures["layer0"]).resize((96, 96), Image.NEAREST)
    canvas.alpha_composite(img, ((SIZE - 96) // 2, (SIZE - 96) // 2))
    return canvas

def trim(img):
    box = img.getbbox()
    return img if not box else img

# ---- which blocks become entries, and how they're grouped ----

lang = json.loads((MOD / "lang/en_us.json").read_text())
ids = [k[len("block.lcshopfront."):] for k in lang if k.startswith("block.lcshopfront.")]
COLOURS16 = "white orange magenta light_blue yellow lime pink gray light_gray cyan purple blue brown green red black".split()
FURNITURE = ["shop_counter", "display_counter", "merchant_shelf", "storage_rack", "chalkboard", "stall_frame", "market_bench", "flower_planter"]
MATERIALS = sorted({i[: -len(b) - 1] for i in ids for b in FURNITURE if i.endswith("_" + b)}, key=len, reverse=True)
COBBLEMON = re.compile(r"(apricorn|cheri|chesto|oran|pecha|rawst|sitrus)")   # crates for another game's items: listed by name only

def piece(i):
    t = i[:-7] if i.endswith("_trader") else i
    for c in sorted(COLOURS16, key=len, reverse=True):
        if t.endswith("_" + c): return t[: -len(c) - 1]
        if t.startswith(c + "_") and t[len(c) + 1:] in ("awning", "parasol"): return t[len(c) + 1:]
    for m in MATERIALS:
        if t.startswith(m + "_") and t[len(m) + 1:] in FURNITURE: return t[len(m) + 1:]
    if t.endswith("_crate") and t != "delivery_crate": return "produce_crate"
    return t

ABOUT = {
    "shop_counter": ("Trades", "A counter that joins into long rows. Add a Trading Core and it sells 2 trades."),
    "display_counter": ("Trades", "A glass-topped counter. With a Trading Core it sells 4 trades and shows the goods under the glass."),
    "merchant_shelf": ("Trades", "Open shelves. With a Trading Core it sells 6 trades, with the goods on the shelves."),
    "market_basket": ("Trades", "A basket for a single item. With a Trading Core it sells 1 trade."),
    "storage_rack": ("Furniture", "Shelving for the back room. Joins with the racks next to it."),
    "chalkboard": ("Signs", "A standing chalkboard for prices and specials."),
    "stall_frame": ("Stalls", "The wooden frame of a market stall. Put a stall canopy on top."),
    "stall_canopy": ("Stalls", "Striped cloth for the top of a stall frame, in 16 colours."),
    "market_bench": ("Decoration", "A bench for the square. Benches side by side join up."),
    "flower_planter": ("Decoration", "A long planter. Planters side by side join up."),
    "awning": ("Decoration", "A striped awning over a shop front, in 16 colours. Awnings in a row join up."),
    "parasol": ("Decoration", "A market umbrella."),
    "produce_crate": ("Decoration", "A crate of apples, carrots, potatoes, melons, beetroot, sweet berries or fish. With Cobblemon there are berry and apricorn crates too."),
    "cash_register": ("Shop tools", "A till for the counter."),
    "open_sign": ("Signs", "Tells customers you're open."),
    "shop_bell": ("Shop tools", "A bell for the counter."),
    "safe": ("Shop tools", "A heavy safe."),
    "rope_post": ("Decoration", "Posts and rope for a queue."),
    "street_lamp": ("Decoration", "A lamp for the street outside."),
    "plot_sign": ("Market", "Shows whether a Market plot is free or rented."),
    "plot_office": ("Market", "Lists the free Market plots and rents them out."),
    "billboard": ("Advertising", "A standing billboard that shows a shop's advert."),
    "wall_billboard": ("Advertising", "A billboard for a wall."),
    "market_directory": ("Market", "A map of the Market with every shop on it."),
    "donation_box": ("Shop tools", "Takes donations from visitors."),
    "coin_fountain": ("Decoration", "A fountain for the square. Throw a coin in."),
    "coin_pile": ("Decoration", "A pile of coins."),
    "money_bag": ("Decoration", "A bag of money."),
    "hanging_shop_sign": ("Signs", "A sign that hangs over the door."),
    "delivery_crate": ("Shop tools", "Where deliveries for your shop arrive."),
    "sandwich_board": ("Signs", "A folding board for the pavement."),
    "weighing_scale": ("Shop tools", "Scales for the counter."),
    "market_bunting": ("Decoration", "Flags strung between buildings. Bunting side by side joins up."),
    "display_pedestal": ("Furniture", "Shows off one item on a stand."),
    "village_merchant": ("Village commerce", "A merchant stall for villages."),
    "shop_terminal": ("Village commerce", "The server shop: buy and sell at prices that follow supply and demand."),
}

groups = {}
for i in ids:
    p = piece(i)
    groups.setdefault(p, []).append(i)

entries, missing = [], []
for p, members in groups.items():
    if p not in ABOUT: missing.append(p); continue
    shown = next((m for m in ["oak_" + p, "red_" + p, p + "_red", p, "white_" + p] + members if m in members and not COBBLEMON.search(m) and not m.endswith("_trader")), None)
    if shown is None: continue
    item = MOD / "models/item" / f"{shown}.json"
    m = json.loads(item.read_text()) if item.exists() else {"parent": f"lcshopfront:block/{shown}"}
    elements, textures = load_model(m.get("parent", f"lcshopfront:block/{shown}"))
    textures = {**textures, **m.get("textures", {})}
    img = None
    if elements == "flat" or (elements is None and "layer0" in textures): img = flat(textures)
    elif elements: img = render(elements, textures, True)
    if img: img.save(OUT / f"{p}.png")   # no model: drawn in game by code, so it has no picture here
    kind, about = ABOUT[p]
    traders = sum(1 for m in members if m.endswith("_trader"))
    looks = len([m for m in members if not m.endswith("_trader") and not COBBLEMON.search(m)])
    entries.append({"id": p, "name": lang[f"block.lcshopfront.{shown}"].replace("Oak ", "").replace("Red ", "").replace("White ", ""),
                    "kind": kind, "about": about, "looks": looks, "trader": traders > 0, "pic": img is not None})

if missing: sys.exit("Write a description for: " + ", ".join(missing))
order = ["Trades", "Furniture", "Stalls", "Signs", "Shop tools", "Market", "Advertising", "Village commerce", "Decoration"]
entries.sort(key=lambda e: (order.index(e["kind"]), e["name"]))
(HERE / "assets/data/shopfront-blocks.json").write_text(json.dumps(entries, indent=1) + "\n")
print(f"{len(entries)} pieces from {len(ids)} blocks")
