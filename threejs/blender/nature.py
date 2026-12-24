"""Vegetation, rocks and sandstone landmarks.

Foliage cards are photographed from real modelled needles/leaves into an atlas,
then trees are assembled from those cards with sphere-ish normals.
Atlas (4x2 cells): pine | leaves | twig | spike  /  grass | drygrass | fern | sage
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np  # noqa: E402

from lib import *  # noqa: E402,F403

TEX = os.path.normpath(os.path.join(HERE, "..", "public", "textures"))
os.makedirs(TEX, exist_ok=True)
os.makedirs(SHOTS, exist_ok=True)
CELL = 768
CELLS = {"pine": (0, 1), "leaves": (1, 1), "twig": (2, 1), "spike": (3, 1), "grass": (0, 0), "drygrass": (1, 0), "fern": (2, 0), "sage": (3, 0)}
COLS, ROWS = 4, 2
UP = V((0, 0, 1))


def surf(name, kind, color, rough):
    return material(f"{name}|{kind}", color, rough, 0)


# --------------------------------------------------------------- card photos
def blade_mesh(blades):
    """blades: (root, dir, side, length, width, bend, colour, leaf). `leaf` blades are widest in the middle."""
    verts, faces, cols = [], [], []
    for root, d, side, ln, wd, bend, col, leaf in blades:
        i = len(verts)
        steps = 5 if leaf else 4
        for k in range(steps + 1):
            t = k / steps
            c = root + d * (ln * t) + bend * (t * t)
            w = wd * ((math.sin(math.pi * min(1, 0.06 + 0.94 * t) ** 0.8)) if leaf else (1 - t ** 1.7)) * 0.5 + 0.0005
            verts += [c - side * w, c + side * w]
            shade = 0.72 + 0.38 * t
            # one half of a leaf always faces the light more
            cols += [[x * shade * (0.86 if leaf else 1) for x in col], [x * shade * (1.1 if leaf else 1) for x in col]]
        for k in range(steps):
            a = i + k * 2
            faces.append((a, a + 1, a + 3, a + 2))
    me = bpy.data.meshes.new("b")
    me.from_pydata(verts, [], faces)
    ca = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    ca.data.foreach_set("color", np.array([c + [1.0] for c in cols], dtype=np.float32).ravel())
    return me


def emission(name, color=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out, em = nt.nodes.new("ShaderNodeOutputMaterial"), nt.nodes.new("ShaderNodeEmission")
    if color:
        em.inputs[0].default_value = (*color, 1)
    else:
        at = nt.nodes.new("ShaderNodeVertexColor")
        at.layer_name = "Color"
        nt.links.new(at.outputs[0], em.inputs[0])
    nt.links.new(em.outputs[0], out.inputs[0])
    return m


def photo(name, blades, stems=()):
    reset()
    sc = bpy.context.scene
    # needles further back sit in the shade of those in front
    lo, hi = min(b[0].z for b in blades), max(b[0].z for b in blades) + 1e-4
    shaded = []
    for b in blades:
        k = 0.52 + 0.58 * (b[0].z - lo) / (hi - lo)
        shaded.append((*b[:6], [min(1, x * k) for x in b[6]], b[7] if len(b) > 7 else False))
    me = blade_mesh(shaded)
    me.materials.append(emission("vc"))
    sc.collection.objects.link(bpy.data.objects.new("b", me))
    for pts, r, col in stems:
        b = tube(pts, r, 6, 4)
        sm = bpy.data.meshes.new("s")
        b.to_mesh(sm)
        b.free()
        sm.materials.append(emission("stem", col))
        sc.collection.objects.link(bpy.data.objects.new("s", sm))
    cd = bpy.data.cameras.new("c")
    cd.type = "ORTHO"
    cd.ortho_scale = 1.0
    cam = bpy.data.objects.new("c", cd)
    cam.location = (0, 0.5, 5)
    sc.collection.objects.link(cam)
    sc.camera = cam
    use_gpu()
    sc.cycles.samples = 32
    sc.cycles.use_denoising = False
    sc.render.film_transparent = True
    sc.view_settings.view_transform = "Standard"
    sc.render.resolution_x = sc.render.resolution_y = CELL
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    path = os.path.join(SHOTS, f"card_{name}.png")
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(path)
    im.alpha_mode = "STRAIGHT"
    return np.array(im.pixels[:], dtype=np.float32).reshape(CELL, CELL, 4)


def lin(h):
    return srgb(h)


def vary(R, c, amt=0.25):
    k = 1 + R.uniform(-amt, amt)
    return [min(1, c[0] * k * R.uniform(0.92, 1.12)), min(1, c[1] * k), min(1, c[2] * k * R.uniform(0.85, 1.1))]


def lerp3(a, b, t):
    return [x + (y - x) * t for x, y in zip(a, b)]


def flat_dir(ang):
    """Direction in the picture plane, clockwise from up."""
    return V((math.sin(ang), math.cos(ang), 0))


def across(d):
    return V((-d.y, d.x, 0))


def card_pine(R):
    """Spruce bough from above: a spine, alternating side shoots, their own short shoots, pale growing tips."""
    blades, stems = [], []
    bark, old, new = lin("5b4634"), [lin("30492b"), lin("3a5733"), lin("273f2a"), lin("466339")], [lin("6d8a4a"), lin("7f9a55")]

    def shoot(a, b, r, ln, z):
        d = (b - a).normalized()
        n = max(6, int((b - a).length * 230))
        stems.append(([a + UP * z, (a + b) / 2 + UP * z, b + UP * z], r, bark))
        for i in range(n):
            t = i / n
            p = a.lerp(b, t)
            tip = max(0, 1 - (1 - t) * (b - a).length / 0.045)
            for s in (-1, 1, 0):
                an = math.atan2(d.x, d.y) + (s * R.uniform(0.5, 1.0) if s else R.uniform(-0.45, 0.45))
                dd = flat_dir(an)
                l = ln * R.uniform(0.75, 1.15) * (1 - 0.3 * tip)
                blades.append((p + UP * (z + R.uniform(-0.01, 0.02)), dd, across(dd), l, 0.0052, d * l * 0.3, vary(R, lerp3(R.choice(old), R.choice(new), tip * R.uniform(0.6, 1)), 0.2)))

    root, tip = V((0, 0, 0)), V((0, 0.955, 0))
    shoot(root + V((0, 0.05, 0)), tip, 0.008, 0.03, 0.06)
    for i in range(11):
        t = 0.05 + i * 0.081
        for s in (-1, 1):
            a = root.lerp(tip, t + (0.02 if s > 0 else -0.015) + R.uniform(-0.008, 0.008))
            ln = 0.45 * math.sin(math.pi * (0.27 + 0.69 * t)) ** 0.95 * R.uniform(0.82, 1.06)
            an = math.radians(R.uniform(44, 56)) * s
            b = a + flat_dir(an) * ln
            z = R.uniform(0, 0.05)
            shoot(a, b, 0.004, 0.026, z)
            k = 1
            q = 0.24
            while q < 0.86:
                c = a.lerp(b, q)
                l2 = ln * 0.36 * (1.12 - q) + 0.02
                shoot(c, c + flat_dir(an + k * R.uniform(0.6, 0.85)) * l2, 0.0024, 0.022, z - 0.02)
                k, q = -k, q + 0.055 / max(ln, 0.12)
    return blades, stems


def card_leaves(R):
    """Aspen spray: forking twigs with small round leaves on their outer ends."""
    blades, stems = [], []
    cols = [lin("7d9440"), lin("93a444"), lin("66803a"), lin("b5a845"), lin("c9b04a"), lin("5a7336")]
    for i in range(13):
        ang = -1.15 + 2.3 * (i + R.uniform(0.1, 0.9)) / 13
        ln = R.uniform(0.52, 0.9) * (1 - 0.3 * abs(ang))
        a = V((0, 0.02, 0))
        b = a + flat_dir(ang) * ln
        b.x = max(-0.42, min(0.42, b.x))
        z = R.uniform(0, 0.12)
        mid = a.lerp(b, 0.5) + V((R.uniform(-0.04, 0.04), 0.03, 0))
        stems.append(([a + UP * z, mid + UP * z, b + UP * z], 0.0042, lin("857a66")))
        for k in range(30):
            t = 1.02 - 0.72 * R.random() ** 1.5
            p = (a.lerp(mid, t * 2) if t < 0.5 else mid.lerp(b, t * 2 - 1)) + V((R.gauss(0, 0.045), R.gauss(0, 0.045), z + R.uniform(-0.05, 0.08)))
            if abs(p.x) > 0.455 or not 0.03 < p.y < 0.94:
                continue
            dd = flat_dir(ang + R.uniform(-1.9, 1.9))
            sz = R.uniform(0.032, 0.05)
            blades.append((p, dd, across(dd) * R.uniform(0.55, 1), sz, sz * 1.02, V((0, 0, 0)), vary(R, R.choice(cols), 0.22), True))
    return blades, stems


def card_twig(R):
    """Dead branch, all fine forks."""
    blades, stems = [], []

    def fork(p, an, ln, r, depth):
        q = p + flat_dir(an) * ln
        q.x, q.y = max(-0.46, min(0.46, q.x)), min(0.96, q.y)
        g = lerp3(lin("6d5d4c"), lin("a2937f"), R.random())
        stems.append(([p, p.lerp(q, 0.5) + across(flat_dir(an)) * ln * R.uniform(-0.02, 0.02), q], r, g))
        if not depth:
            return
        for k in range(4 if depth > 1 else 5):
            t = R.uniform(0.25, 1)
            fork(p.lerp(q, t), an + R.choice((-1, 1)) * R.uniform(0.35, 0.95), ln * R.uniform(0.32, 0.55), r * 0.58, depth - 1)

    fork(V((0, 0, 0)), 0.04, 0.72, 0.011, 3)
    blades.append((V((0, 0.1, 0)), V((0, 1, 0)), V((1, 0, 0)), 0.02, 0.002, V((0, 0, 0)), lin("6d5d4c")))
    return blades, stems


def card_spike(R):
    """Joshua rosette from the side: stiff swords, dead ones hanging below."""
    blades = []
    c = V((0, 0.42, 0))
    for i in range(210):
        an = R.gauss(0, 0.95)
        if abs(an) > 2.7:
            continue
        dead = abs(an) > 1.75
        ln = R.uniform(0.36, 0.5) * (1 - 0.16 * abs(an) / 2.7)
        d = flat_dir(an)
        col = lin(R.choice(["a08a5e", "8b754e"])) if dead else lin(R.choice(["6f8455", "7f9560", "5e7449", "95a56e"]))
        blades.append((c + d * 0.02 + UP * (0.25 - abs(an) * 0.08 + R.uniform(-0.05, 0.05)), d, across(d), ln, 0.021, V((0, -0.05 if dead else 0.01, 0)), vary(R, col, 0.2)))
    return blades, [([V((0, 0.36, 0)), V((0, 0.4, 0)), V((0, 0.44, 0))], 0.03, lin("6a5a45"))]


def card_grass(R, dry):
    cols = [lin(c) for c in (("b79a5c", "c9ad6c", "a08349", "d6bf83") if dry else ("6b8f45", "7f9e4e", "567a39", "93a75b", "a5a463"))]
    root = lin("5d4a2c" if dry else "34461f")
    blades = []
    for i in range(125 if dry else 150):
        x = R.gauss(0, 0.105)
        an = R.gauss(x * 2.2, 0.26)
        ln = R.uniform(0.35, 0.9) * max(0.3, 1 - 1.15 * abs(x) - 0.3 * abs(an))
        d = flat_dir(an)
        bow = math.copysign(ln * R.uniform(0.03, 0.34), an + x)
        end = x + d.x * ln + bow
        if abs(end) > 0.46:
            continue
        c = vary(R, R.choice(cols), 0.22)
        blades.append((V((x, 0, R.uniform(0, 0.3))), d, across(d), ln, R.uniform(0.009, 0.017), V((bow, -abs(bow) * 0.5, 0)), lerp3(root, c, 0.75 + 0.25 * R.random())))
        if R.random() < (0.3 if dry else 0.1):  # seed head
            tip = V((end, d.y * ln - abs(bow) * 0.5, 0.31))
            back = (V((x, 0, 0)) - tip).normalized()
            for k in range(20):
                dd = flat_dir(math.atan2(-back.x, -back.y) + R.uniform(-0.5, 0.5))
                q = tip + V((back.x, back.y, 0)) * (k * 0.006)
                if abs(q.x) < 0.45 and q.y < 0.93:
                    blades.append((q, dd, across(dd), 0.03, 0.006, V((0, 0, 0)), vary(R, lin("cdb57c"))))
    return blades, []


def card_fern(R):
    """A single frond: separate leaflets, each toothed, with daylight between them."""
    blades, stems = [], []
    cols, g = [lin("55803a"), lin("668f42"), lin("44703a"), lin("7a9a4a")], lin("6b7038")
    stems.append(([V((0, 0, 0.05)), V((0.02, 0.5, 0.05)), V((0, 0.95, 0.05))], 0.006, g))
    n = 21
    for i in range(n):
        t = 0.1 + 0.86 * i / n
        for s in (-1, 1):
            a = V((0.02 * math.sin(t * 3), 0.96 * t + (0.012 if s > 0 else 0), 0))
            ln = 0.42 * math.sin(math.pi * (0.24 + 0.74 * t)) ** 0.85 * R.uniform(0.92, 1.05)
            d = flat_dir(s * R.uniform(1.12, 1.25))
            z = R.uniform(0, 0.03)
            stems.append(([a + UP * z, a + d * ln + UP * z], 0.0018, g))
            m = max(4, int(ln * 46))
            for k in range(m):
                q = (k + 0.6) / m
                p = a + d * (ln * q) + UP * z
                for s2 in (-1, 1):
                    dd = (d * 0.55 + across(d) * s2).normalized()
                    blades.append((p, dd, across(dd), 0.026 * (1.05 - 0.75 * q) + 0.004, 0.017 * (1.05 - 0.5 * q), d * 0.006, vary(R, R.choice(cols), 0.18), True))
    return blades, stems


def card_sage(R):
    """Sagebrush: woody base, many upright twigs, small grey leaves clumped at their ends."""
    blades, stems = [], []
    cols = [lin("8f9a7c"), lin("a3ab8a"), lin("7a866a"), lin("b0b08c"), lin("6d7a5e")]
    for i in range(44):
        ang = R.gauss(0, 0.6)
        if abs(ang) > 1.35:
            continue
        ln = R.uniform(0.42, 0.9) * (1 - 0.32 * abs(ang))
        b = flat_dir(ang) * ln
        b.x = max(-0.42, min(0.42, b.x))
        z = R.uniform(0, 0.15)
        mid = b * 0.5 + V((R.uniform(-0.04, 0.04), 0, 0))
        stems.append(([V((R.uniform(-0.03, 0.03), 0, z)), mid + UP * z, b + UP * z], 0.0038, lin("65543f")))
        for k in range(24):
            t = 1 - 0.55 * R.random() ** 1.4
            p = mid.lerp(b, t * 2 - 1) + V((R.gauss(0, 0.012), R.gauss(0, 0.012), z + R.uniform(0, 0.06)))
            dd = flat_dir(ang + R.uniform(-1.1, 1.1))
            blades.append((p, dd, across(dd), R.uniform(0.022, 0.042), 0.012, V((0, 0.006, 0)), vary(R, R.choice(cols), 0.2), True))
    return blades, stems


def cards():
    R = rng(7)
    out = {
        "pine": photo("pine", *card_pine(R)), "leaves": photo("leaves", *card_leaves(R)), "twig": photo("twig", *card_twig(R)), "spike": photo("spike", *card_spike(R)),
        "grass": photo("grass", *card_grass(R, False)), "drygrass": photo("drygrass", *card_grass(R, True)), "fern": photo("fern", *card_fern(R)), "sage": photo("sage", *card_sage(R)),
    }
    sheet = np.zeros((CELL * ROWS, CELL * COLS, 4), dtype=np.float32)
    for nm, (cx, cy) in CELLS.items():
        px = out[nm]
        a = px[..., 3:4].copy()
        a[:3], a[-3:], a[:, :3], a[:, -3:] = 0, 0, 0, 0
        w = (a > 0.4).astype(np.float32)
        rgb = px[..., :3] * w
        # bleed colour outwards, coarse to fine, so smaller mip levels never pull in black fringes
        fill, have = rgb.copy(), w.copy()
        for r in (2, 4, 8, 16, 32, 64, 128):
            def blur(x):
                for ax in (0, 1):
                    c = np.cumsum(np.concatenate([np.repeat(x.take([0], ax), r, ax), x, np.repeat(x.take([-1], ax), r + 1, ax)], ax), ax, dtype=np.float64)
                    n = x.shape[ax]
                    x = ((c.take(range(2 * r, 2 * r + n), ax) - c.take(range(0, n), ax)) / (2 * r)).astype(np.float32)
                return x
            s, k = blur(rgb), blur(w)
            new = (have < 0.5) & (k > 0.004)
            fill = np.where(new, s / np.maximum(k, 1e-4), fill)
            have = np.where(new, 1.0, have)
        mean = rgb.sum((0, 1)) / max(1, w.sum())
        fill = np.where(have > 0.5, fill, mean)
        sheet[cy * CELL : (cy + 1) * CELL, cx * CELL : (cx + 1) * CELL] = np.concatenate([np.clip(fill, 0, 1), a], -1)
        print("CARD", nm, "cover", round(float(w.mean()), 2))
    img = bpy.data.images.new("foliage", CELL * COLS, CELL * ROWS, alpha=True)
    img.alpha_mode = "STRAIGHT"
    img.pixels.foreach_set(sheet.ravel())
    img.filepath_raw = os.path.join(TEX, "foliage.webp")
    img.file_format = "WEBP"
    img.save(quality=88)
    print("EXPORTED foliage atlas", round(os.path.getsize(img.filepath_raw) / 1024), "KB")


# --------------------------------------------------------------------- trees
class Cards:
    """Textured strips with authored normals; exported with a `foliage` material."""

    def __init__(self):
        self.v, self.f, self.n, self.uv, self.c = [], [], [], [], []

    def strip(self, cell, pts, widths, side, nrm, ao0=0.55, ao1=1.0, u=(0.02, 0.98), v=(0.0, 1.0), flip=False):
        cx, cy = CELLS[cell]
        n = len(pts)
        i0 = len(self.v)
        for k, (p, w) in enumerate(zip(pts, widths)):
            t = k / (n - 1)
            sd = side[k] if isinstance(side, list) else side
            for s, q in ((-1, u[0]), (1, u[1])):
                pos = p + sd * (w * (q - 0.5))
                self.v.append(pos)
                self.n.append(nrm(pos))
                x = 1 - q if flip else q
                self.uv.append(((cx + x) / COLS, (cy + 0.008 + (v[0] + (v[1] - v[0]) * t) * 0.984) / ROWS))
                a = ao0 + (ao1 - ao0) * t
                self.c.append((a, a, a, 1))
        for k in range(n - 1):
            a = i0 + k * 2
            self.f.append((a, a + 1, a + 3, a + 2))

    def build(self, name):
        me = bpy.data.meshes.new(name)
        me.from_pydata(self.v, [], self.f)
        uvl = me.uv_layers.new(name="UVMap")
        for l in me.loops:
            uvl.data[l.index].uv = self.uv[l.vertex_index]
        ca = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
        ca.data.foreach_set("color", np.array(self.c, dtype=np.float32).ravel())
        me.color_attributes.active_color = ca
        me.materials.append(material("foliage", "4b7340", 0.85, 0, double=True))
        for p in me.polygons:
            p.use_smooth = True
        me.normals_split_custom_set_from_vertices([tuple(n) for n in self.n])
        ob = bpy.data.objects.new(name, me)
        bpy.context.scene.collection.objects.link(ob)
        return ob


def trunk(name, pts, r, mat="bark", seg=8, per=2, flare=0.0, shade=None, color=None):
    """A bark-covered limb. `flare` swells the foot into roots."""
    b = tube(pts, r, seg, per)
    if flare:
        for v in b.verts:
            z = max(0, v.co.z + 0.15)
            a = math.atan2(v.co.y, v.co.x)
            k = 1 + flare * math.exp(-z * 2.6) * (0.75 + 0.5 * math.cos(a * 5 + 1) + 0.3 * math.cos(a * 3))
            v.co.x *= k
            v.co.y *= k
    uvl = b.loops.layers.uv.new("UVMap")
    b.normal_update()
    surface_uv(b, uvl, mat, seed=len(bpy.data.meshes))
    for e in ("along", "around"):
        b.loops.layers.uv.remove(b.loops.layers.uv[e])
    me = bpy.data.meshes.new(name)
    for f in b.faces:
        f.smooth = True
    b.to_mesh(me)
    b.free()
    ca = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    top = max(v.co.z for v in me.vertices)
    for v, d in zip(me.vertices, ca.data):
        a = shade(v.co) if shade else 0.55 + 0.4 * min(1, max(0, v.co.z / top) * 1.4)
        d.color = (a, a, a, 1)
    me.color_attributes.active_color = ca
    me.materials.append(surf("p_" + mat, mat, color or ("7a6450" if mat == "bark" else "d8d3c4"), 0.95))
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def join(obs, name):
    bpy.ops.object.select_all(action="DESELECT")
    for o in obs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.name = o.data.name = name
    return o


def conifer(name, H, base, seed, whorls, per, spread, bare=0.12, lod=0):
    """Each bough is a card folded along its spine, so it has a ridge and two hanging sides."""
    R = rng(seed)
    C = Cards()

    def nrm(p):
        q = V((p.x, p.y, 0))
        return (q.normalized() * 0.8 + V((0, 0, 0.6))).normalized() if q.length > 0.02 else V((0, 0, 1))

    lean = R.uniform(0, math.tau)  # one side of the tree always grows fuller
    total = whorls * per
    for i in range(total):
        # loose whorls, thickening toward the top, each bough at its own height
        t = i / (total - 1)
        t = t + 0.42 / whorls * math.sin(math.tau * t * whorls * 0.72) * (1 - t)
        z = H * (bare + (0.965 - bare) * t ** 1.06)
        L = base * (1 - t) ** 0.84 * R.uniform(0.8, 1.14) + 0.26
        if t < 0.14:
            L *= 0.62 + 2.7 * t
        for k in range(1):
            if not lod and 0.05 < t < 0.85 and R.random() < 0.05:
                continue
            a = i * 2.39996 + R.uniform(-0.35, 0.35)
            d = V((math.cos(a), math.sin(a), 0))
            side = V((-d.y, d.x, 0))
            l = L * R.uniform(0.76, 1.14) * (1 + 0.1 * math.cos(a - lean))
            z0 = z
            rise, droop = 0.85 * t ** 2 - 0.1, (0.4 - 0.26 * t) * l * R.uniform(0.8, 1.2)
            seg = 2 if lod else 3
            pts = [V((0, 0, z0)) + d * (l * q) + UP * (rise * l * q - droop * q * q + 0.16 * l * max(0, q - 0.62)) for q in (j / seg for j in range(seg + 1))]
            w = l * spread * R.uniform(0.85, 1.12)
            ao0, ao1, flip = 0.24 + 0.2 * t, 0.84 + 0.16 * t, R.random() < 0.5
            if lod:
                tw = R.choice((-1, 1)) * R.uniform(0.35, 1.0)
                C.strip("pine", pts, [w] * (seg + 1), side * math.cos(tw) + UP * math.sin(tw), nrm, ao0, ao1, flip=flip)
                continue
            roll, fold = R.uniform(-0.25, 0.25), R.uniform(0.3, 0.72)
            for s in (-1, 1):
                an = roll - s * fold
                sd = side * math.cos(an) + UP * math.sin(an)
                C.strip("pine", pts, [w] * (seg + 1), sd, nrm, ao0 * (0.92 if s < 0 else 1), ao1, u=(0.02, 0.5) if s < 0 else (0.5, 0.98), flip=flip)
    # leader
    for k in range(3):
        a = math.pi * k / 3 + 0.3
        C.strip("pine", [V((0, 0, H * 0.9)), V((0, 0, H * 1.03))], [H * 0.03, H * 0.022], V((math.cos(a), math.sin(a), 0)), nrm, 0.85, 1, v=(0.45, 1.0))
    # dead lower limbs
    if not lod:
        for k in range(9):
            a, z = R.uniform(0, math.tau), H * bare * R.uniform(0.45, 1.25)
            d = V((math.cos(a), math.sin(a), 0))
            l = base * R.uniform(0.3, 0.55)
            C.strip("twig", [V((0, 0, z)), V((0, 0, z - 0.14 * l)) + d * l], [l * 0.9] * 2, (V((-d.y, d.x, 0)) + UP * R.uniform(-0.7, 0.7)).normalized(), nrm, 0.5, 0.8)
    leaf = C.build(name + "_f")
    r = 0.0165 * H + 0.03
    tr = trunk(name + "_t", [V((0, 0, -0.7)), V((0, 0, 0.0)), V((0.02, 0, 0.7)), V((0.05, 0.03, H * 0.4)), V((0, 0, H * 0.97))], [r * 1.25, r * 1.12, r, r * 0.66, 0.02], seg=5 if lod else 11, per=1 if lod else 2, flare=0 if lod else 0.42)
    return join([leaf, tr], name)


def broadleaf(name, H, seed, clumps, lod=0):
    """Aspen: a pale stem that forks into limbs, with leaf sprays clustered round the limb ends."""
    R = rng(seed)
    C = Cards()
    ctr, rad = V((0, 0, H * 0.67)), V((H * 0.2, H * 0.2, H * 0.31))
    stem = [V((0, 0, -0.5)), V((0, 0, 0.1)), V((0.06, 0.02, H * 0.3)), V((-0.07, 0.08, H * 0.62)), V((0.03, 0, H * 0.93))]
    r = 0.0115 * H + 0.03
    parts, ends = [], []
    limbs = 9
    for i in range(limbs):
        t = 0.36 + 0.54 * i / limbs
        a = i * 2.4 + R.uniform(-0.4, 0.4)
        z0 = H * t
        d = V((math.cos(a), math.sin(a), 0))
        ln = H * 0.23 * math.sin(math.pi * min(1, 0.3 + 0.75 * (1 - t))) * R.uniform(0.85, 1.15)
        p0 = V((0, 0.04, z0))
        p2 = p0 + d * ln + UP * ln * R.uniform(0.55, 0.95)
        p1 = p0.lerp(p2, 0.5) + d * ln * 0.09
        ends += [(p2, 1.0), (p1, 0.72)]
        if not lod:
            parts.append(trunk(name + "_l", [p0, p1, p2], [r * 0.5 * (1.2 - t), r * 0.3, 0.012], "birch", 5, shade=lambda c: 0.7))
    ends += [(V((0.03, 0, H * 0.9)), 1.0), (V((0, 0, H * 0.8)), 0.8)]
    for i in range(clumps):
        e, q = ends[i % len(ends)]
        c = e + V((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 0.8))) * H * 0.034
        k = min(1, sum(((c - ctr)[j] / rad[j]) ** 2 for j in range(3)) ** 0.5)
        for _ in range(2):
            a = R.uniform(0, math.tau)
            up = (V((R.uniform(-0.7, 0.7), R.uniform(-0.7, 0.7), 0.7)) + (c - ctr).normalized() * 0.8).normalized()
            sd = up.cross(V((math.cos(a), math.sin(a), 0.1))).normalized()
            sz = H * (R.uniform(0.15, 0.2) if not lod else R.uniform(0.2, 0.27))
            C.strip("leaves", [c - up * sz * 0.55, c + up * sz * 0.45], [sz, sz], sd, lambda p: ((p - ctr).normalized() + V((0, 0, 0.35))).normalized(), 0.42 + 0.34 * k, 0.6 + 0.4 * k, flip=R.random() < 0.5)
    parts.append(trunk(name + "_t", stem, [r * 1.3, r * 1.15, r, r * 0.7, 0.015], "birch", 6 if lod else 10, 1 if lod else 2, flare=0 if lod else 0.3))
    return join([C.build(name + "_f")] + parts, name)


def tuft(name, cell, n, size, seed, lean=0.35, wide=1.0):
    R = rng(seed)
    C = Cards()
    for k in range(n):
        a = math.pi * k / n + R.uniform(-0.2, 0.2)
        sd = V((math.cos(a), math.sin(a), 0))
        out = V((-sd.y, sd.x, 0)) * R.uniform(-lean, lean)
        h = size * R.uniform(0.82, 1.18)
        up = (V((0, 0, 1)) + out).normalized()
        b = V((R.uniform(-0.14, 0.14), R.uniform(-0.14, 0.14), -0.04)) * size
        C.strip(cell, [b, b + up * h], [h * wide, h * wide], sd, lambda p: V((p.x * 0.4 / size, p.y * 0.4 / size, 1)).normalized(), 0.45, 1.0, flip=R.random() < 0.5)
    return C.build(name)


def fern(name, n, size, seed):
    R = rng(seed)
    C = Cards()
    for k in range(n):
        inner = k % 3 == 2
        a = math.tau * k / n + R.uniform(-0.25, 0.25)
        d = V((math.cos(a), math.sin(a), 0))
        l = size * R.uniform(0.8, 1.15) * (0.75 if inner else 1)
        lift = R.uniform(1.25, 1.5) if inner else R.uniform(0.75, 1.05)
        pts = [d * (l * q * (0.7 if inner else 0.92)) + V((0, 0, l * (lift * q - 0.8 * q * q) - 0.03)) for q in (0, 0.33, 0.66, 1)]
        tw = R.uniform(-0.3, 0.3)
        sd = V((-d.y, d.x, 0)) * math.cos(tw) + UP * math.sin(tw)
        C.strip("fern", pts, [l * 0.62] * 4, sd, lambda p: V((p.x * 0.5, p.y * 0.5, 1)).normalized(), 0.4, 1.0)
    return C.build(name)


# --------------------------------------------------------------------- rocks
def rock(name, seed, scale, cuts=9, chip=0.16, beds=0.0, sub=6):
    """Boulder: cut by a few large planes, spalled into tipped flakes, split along joints, worn at the edges."""
    R = rng(seed)
    b = ico((0, 0, 0), 1, sub)
    planes = []
    for _ in range(cuts):
        n = V((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0.05, 0.7))).normalized()
        planes.append((n, R.uniform(0.6, 0.9)))
    off = V((seed * 3.1, seed * 1.7, seed * 0.9))
    tilt = Matrix.Rotation(R.uniform(-0.3, 0.3), 3, "X") @ Matrix.Rotation(R.uniform(-0.3, 0.3), 3, "Y")

    def flakes(p, k):
        """Every cell is a plane tipped its own way; returns relief and how close the joint is."""
        dist, pts = noise.voronoi(p)
        c = pts[0]
        g = noise.noise_vector(c * 3.7 + V((9, 4, 2)))
        return (p - c).dot(g) * k, dist[1] - dist[0]

    for v in b.verts:
        d = v.co.normalized()
        r = 1.05 + 0.1 * noise.fractal(d * 1.1 + off, 1, 2, 2)
        for n, h in planes:
            k = d.dot(n)
            if k > 0.05:
                # edges between the cuts have worn round
                h2 = max(0.09 - abs(r - h / k), 0) / 0.09
                r = min(r, h / k) - h2 * h2 * 0.0225
        p = d * r
        a, j1 = flakes(p * 1.7 + off, 1.0)
        c, j2 = flakes(p * 3.6 + off * 1.3, 0.55)
        r += chip * 0.8 * a + chip * 0.32 * c
        r -= 0.05 * math.exp(-((j1 / 0.05) ** 2)) + 0.018 * math.exp(-((j2 / 0.06) ** 2))
        r += 0.05 * noise.fractal(d * 3.2 + off, 1, 2, 5)
        if beds:  # ledges, where softer beds have weathered back
            z = (tilt @ (d * r)).z * 5.5 + 0.5 * noise.noise(d * 1.6 + off)
            f = z - math.floor(z)
            r += beds * ((noise.noise(V((math.floor(z) * 1.7, seed, 0))) * 0.9) - 0.55 * math.exp(-((min(f, 1 - f) / 0.12) ** 2))) * (1 - 0.6 * abs(d.z))
        v.co = V((d.x * r * scale[0], d.y * r * scale[1], (d.z * r + 0.24) * scale[2]))
    me = bpy.data.meshes.new(name)
    for f in b.faces:
        f.smooth = True
    b.to_mesh(me)
    b.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return slim(ob, 0.13, 38)


def slim(ob, ratio, sharp):
    m = ob.modifiers.new("dec", "DECIMATE")
    m.ratio = ratio
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), depsgraph=dg)
    ob.modifiers.clear()
    ob.data = me
    me.name = ob.name
    b = bmesh.new()
    b.from_mesh(me)
    for e in b.edges:
        e.smooth = e.calc_face_angle(0) < math.radians(sharp)
    for f in b.faces:
        f.smooth = True
    if not b.loops.layers.uv:
        b.loops.layers.uv.new("UVMap")
    b.to_mesh(me)
    b.free()
    me.materials.clear()
    me.materials.append(surf("rock", "rock", "8d8478", 0.93))
    return ob


def pebbles(name, seed, n=11):
    """A scatter of small broken stones for the ground."""
    R = rng(seed)
    b = bmesh.new()
    for i in range(n):
        s = 0.035 + 0.09 * R.random() ** 2.5
        q = ico((0, 0, 0), 1, 1)
        c = V((R.gauss(0, 0.26), R.gauss(0, 0.26), s * 0.12))
        rot = Matrix.Rotation(R.uniform(0, 6), 3, "Z")
        e = V((R.uniform(0.8, 1.4), R.uniform(0.7, 1.1), R.uniform(0.5, 0.8)))
        for v in q.verts:
            v.co = c + rot @ V((v.co.x * e.x, v.co.y * e.y, v.co.z * e.z)) * s * R.uniform(0.78, 1.15)
        me = bpy.data.meshes.new("t")
        q.to_mesh(me)
        q.free()
        b.from_mesh(me)
    for f in b.faces:
        f.smooth = False
    me = bpy.data.meshes.new(name)
    b.to_mesh(me)
    b.free()
    me.uv_layers.new(name="UVMap")
    ca = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    for v, d in zip(me.vertices, ca.data):
        a = min(1, 0.55 + v.co.z * 7)
        d.color = (a, a, a, 1)
    me.color_attributes.active_color = ca
    me.materials.append(surf("rock", "rock", "8d8478", 0.93))
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def butte(name, seed, rx, ry, h, spire=0.0, seg=150, lay=54):
    """Stratified sandstone: hard caps overhang soft slopes, gullies cut the walls."""
    off = V((seed * 5.3, seed * 2.9, 0))
    R = rng(seed)
    bands = []
    z = 0.0
    while z < 1:
        t = R.uniform(0.05, 0.13)
        bands.append((z, z + t, R.uniform(-0.035, 0.05)))
        z += t
    b = bmesh.new()
    rings = []
    for j in range(lay + 1):
        t = j / lay
        talus = max(0, 1 - t / 0.42)
        prof = 0.74 - 0.08 * t + 0.72 * talus ** 1.7
        prof *= 1 - spire * t
        for a0, a1, k in bands:
            if a0 <= t < a1:
                u = (t - a0) / (a1 - a0)
                prof += k * (1 - talus) * (1 if u > 0.18 else u / 0.18)
        ring = []
        for i in range(seg):
            a = math.tau * i / seg
            d = V((math.cos(a), math.sin(a), 0))
            lobe = 0.26 * noise.fractal(d * 1.3 + off, 1, 2, 3)
            gully = abs(noise.noise(d * 6.5 + off + V((0, 0, t * 0.35))))
            gully2 = abs(noise.noise(d * 17 + off + V((0, 0, t * 0.8))))
            r = prof + lobe * (1 + talus * 0.4) - (0.11 * (1 - gully) ** 3 + 0.03 * (1 - gully2) ** 2) * (1 - 0.3 * talus)
            r += 0.02 * noise.fractal(V((d.x * 9, d.y * 9, t * 12)) + off, 1, 2, 3)
            zz = t + 0.012 * noise.noise(V((d.x * 3, d.y * 3, t * 5)) + off)
            ring.append(b.verts.new((d.x * r * rx, d.y * r * ry, zz * h - 0.04 * h)))
        rings.append(ring)
    for j in range(lay):
        for i in range(seg):
            k = (i + 1) % seg
            b.faces.new((rings[j][i], rings[j][k], rings[j + 1][k], rings[j + 1][i]))
    c = b.verts.new((0, 0, h * 0.985))
    for i in range(seg):
        b.faces.new((rings[-1][i], rings[-1][(i + 1) % seg], c))
    bmesh.ops.recalc_face_normals(b, faces=b.faces)
    for e in b.edges:
        e.smooth = e.calc_face_angle(0) < math.radians(40)
    for f in b.faces:
        f.smooth = True
    me = bpy.data.meshes.new(name)
    b.to_mesh(me)
    b.free()
    me.uv_layers.new(name="UVMap")
    me.materials.append(material("rock", "8d8478", 0.93, 0))
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob

def cactus_skin(K, pts, r, ribs, rings, dome=0.84):
    path = smooth_path(pts, rings)
    n, m = len(path), ribs * 2
    secs = []
    for i, p in enumerate(path):
        d = (path[min(i + 1, n - 1)] - path[max(i - 1, 0)]).normalized()
        a, b = frame_from(d) if abs(d.z) < 0.92 else (V((1, 0, 0)), V((0, 1, 0)))
        t = i / (n - 1)
        rr = r * (1.0 if t < dome else math.sqrt(max(0.015, 1 - ((t - dome) / (1.002 - dome)) ** 2))) * (0.8 + 0.2 * min(1, t * 5)) * (1 + 0.05 * math.sin(t * 9 + r * 40))
        secs.append([p + (a * math.cos(q) + b * math.sin(q)) * rr * (1.05 if k % 2 else 0.9) for k, q in enumerate(math.tau * k / m for k in range(m))])
    b = loft(secs)
    around = b.loops.layers.uv["around"]
    for f in b.faces:
        for l in f.loops:
            if l[around].uv.x > 0:  # one painted rib for each real one, crest on crest
                l[around].uv.x = SURF["cactus"] * ribs / 4
                l[b.loops.layers.uv["along"]].uv.y += 0.5 / ribs + 0.5 / ribs
    K.add("c", surf("p_cactus", "cactus", "76865a", 0.8), b, sharp=85, surf="cactus")


def saguaro(name, h, arms, seed):
    R = rng(seed)
    K = Kit()
    cactus_skin(K, [V((0, 0, -0.4)), V((0.05, 0, h * 0.5)), V((0, 0.03, h))], h * 0.05, 16, 5, dome=0.88)
    for i in range(arms):
        a = math.tau * (i + R.uniform(-0.25, 0.25)) / arms + seed
        z = h * R.uniform(0.34, 0.54)
        d = V((math.cos(a), math.sin(a), 0))
        o = h * R.uniform(0.12, 0.17)
        top = h * R.uniform(0.2, 0.4)
        cactus_skin(K, [V((0, 0, z)) + d * h * 0.02, V((0, 0, z + 0.01)) + d * o * 0.75, V((0, 0, z + h * 0.07)) + d * o * 1.02, V((0, 0, z + top)) + d * o * 1.05], h * R.uniform(0.031, 0.037), 12, 5, dome=0.86)
    return K.join("c", name)


def joshua(name, h, seed, lod=0):
    """Forking limbs in a shag of dead leaves, each ending in a ball of swords."""
    R, D = rng(seed), rng(seed + 1)
    C = Cards()
    parts = []

    def ball(q, d, s):
        n = 3 if lod else 5
        for k in range(n):
            a = math.pi * k / n + D.uniform(-0.2, 0.2)
            x, y = frame_from(d)
            sd = x * math.cos(a) + y * math.sin(a)
            C.strip("spike", [q - d * s * 0.42, q + d * s * 0.58], [s, s], sd, lambda p, q=q: ((p - q).normalized() + V((0, 0, 0.45))).normalized(), 0.5, 1.0, flip=k % 2 == 0)
        x, y = frame_from(d)  # one more across, seen from above
        C.strip("spike", [q - x * s * 0.5 + d * s * 0.05, q + x * s * 0.5 + d * s * 0.05], [s, s], y, lambda p: d, 0.8, 0.95, v=(0.0, 0.92))

    def branch(p, d, l, r, depth):
        q = p + d * l
        mid = (p + q) / 2 + V((R.uniform(-0.12, 0.12), R.uniform(-0.12, 0.12), 0.05)) * l
        parts.append(trunk("j", [p, mid, q], [r, r * 0.92, r * 0.85], "bark", 5 if lod else 8, 1 if lod else 2, flare=0.3 if depth == 3 else 0, color="8a7458"))
        if depth < 3 and not lod:  # dead leaves lie back along the limb
            for k in range(3):
                a = math.tau * k / 3 + D.random()
                x, y = frame_from(d)
                o = x * math.cos(a) + y * math.sin(a)
                C.strip("drygrass", [q + o * r * 0.5, p + d * l * 0.35 + o * r * 2.6], [l * 0.55] * 2, d.cross(o).normalized(), lambda w, o=o: (o + UP * 0.3).normalized(), 0.55, 0.8)
        if depth == 0:
            ball(q + d * 0.05 * h, d, h * R.uniform(0.2, 0.25))
            return
        n = 2 if depth != 2 else 3
        turn = R.uniform(0, math.tau)
        for k in range(n):
            a = turn + math.tau * k / n + R.uniform(-0.4, 0.4)
            nd = (d * 0.75 + V((math.cos(a), math.sin(a), 0)) * R.uniform(0.55, 0.95) + UP * 0.3).normalized()
            branch(q, nd, l * R.uniform(0.5, 0.72) if depth < 3 else l * 0.55, r * 0.74, depth - 1)

    branch(V((0, 0, -0.2)), V((0.06, 0, 1)).normalized(), h * 0.4, h * 0.04, 3)
    return join([C.build("jf")] + parts, name)


def geometry():
    reset()
    trees = [
        conifer("pine_a", 17, 3.3, 3, 19, 8, 0.74),
        conifer("pine_b", 13, 2.9, 11, 15, 7, 0.78, 0.06),
        conifer("pine_c", 21, 3.4, 23, 22, 8, 0.72, 0.2),
        conifer("pine_a_lod", 17, 3.4, 3, 11, 6, 1.05, lod=1),
        conifer("pine_b_lod", 13, 3.0, 11, 9, 6, 1.05, 0.06, lod=1),
        conifer("pine_c_lod", 21, 3.5, 23, 12, 6, 1.05, 0.2, lod=1),
        broadleaf("aspen", 11, 5, 92),
        broadleaf("aspen_lod", 11, 5, 40, lod=1),
        fern("fern", 11, 0.95, 4),
        tuft("grass", "grass", 4, 0.62, 2),
        tuft("drygrass", "drygrass", 4, 0.66, 3),
        tuft("sage", "sage", 5, 0.95, 5, 0.5),
        tuft("deadbush", "twig", 5, 0.8, 9, 0.8),
        joshua("joshua", 4.6, 9),
        joshua("joshua_lod", 4.6, 9, lod=1),
    ]
    cactus = [saguaro("cactus_a", 5.2, 3, 4), saguaro("cactus_b", 3.6, 1, 8)]
    rocks = [
        rock("rock_a", 1, (1.2, 0.95, 0.85)),
        rock("rock_b", 2, (0.95, 1.3, 1.05), cuts=12, chip=0.2),
        rock("rock_c", 5, (1.5, 1.1, 0.62), beds=0.07),
        rock("rock_d", 8, (1.0, 0.92, 1.6), cuts=8, beds=0.055),
    ]
    buttes = [butte("butte_a", 3, 60, 46, 74), butte("butte_b", 7, 34, 30, 92, 0.24), butte("butte_c", 12, 105, 62, 60)]
    bake_ao(cactus, samples=16, distance=0.6, lo=0.3)
    bake_ao(rocks, samples=24, distance=0.8, lo=0.3, ground=True)
    bake_ao(buttes, samples=20, distance=26, lo=0.32, ground=True)
    lods = [light_copy(o, 0.11) for o in rocks] + [light_copy(o, 0.14) for o in cactus]
    stones = pebbles("pebbles", 4)
    everything = trees + cactus + rocks + lods + buttes + [stones]
    for o in everything:
        print("TRIS", o.name, tri_count([o]))
    export("nature", everything)
    if preview_wanted():
        img = bpy.data.images.load(os.path.join(TEX, "foliage.webp"))
        nt = bpy.data.materials["foliage"].node_tree
        t = nt.nodes.new("ShaderNodeTexImage")
        t.image = img
        bs = nt.nodes["Principled BSDF"]
        nt.links.new(t.outputs[0], bs.inputs["Base Color"])
        nt.links.new(t.outputs[1], bs.inputs["Alpha"])
        x = 0
        for o in trees + cactus + rocks + [stones]:
            o.location = (x, 0, 0)
            x += max(2.2, o.dimensions.x * 0.8 + 1.4)
        for o in lods:
            o.location = (-90, 0, 0)
        for i, o in enumerate(buttes):
            o.location = (-60 + i * 190, 420, 0)
        render("nature_a", (20, -44, 9), (20, 0, 8), 40, (1500, 700), samples=32)
        render("nature_b", (x - 24, -13, 3.2), (x - 24, 0, 1.4), 32, (1500, 520), samples=32)


if "--geometry" not in sys.argv:
    cards()
if "--cards" not in sys.argv:
    geometry()
