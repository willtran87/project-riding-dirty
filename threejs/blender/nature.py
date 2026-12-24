"""Vegetation, rocks and sandstone landmarks.

Foliage cards are photographed from real modelled needles/leaves into an atlas,
then trees are assembled from those cards with sphere-ish normals.
Atlas (3x2 cells): pine | fern | sage  /  grass | drygrass | leaves
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np  # noqa: E402

from lib import *  # noqa: E402,F403

TEX = os.path.normpath(os.path.join(HERE, "..", "public", "textures"))
os.makedirs(TEX, exist_ok=True)
os.makedirs(SHOTS, exist_ok=True)
CELL = 512
CELLS = {"pine": (0, 1), "fern": (1, 1), "sage": (2, 1), "grass": (0, 0), "drygrass": (1, 0), "leaves": (2, 0)}


# --------------------------------------------------------------- card photos
def blade_mesh(blades):
    """blades: (root, dir, side, length, width, bend, colour)"""
    verts, faces, cols = [], [], []
    for root, d, side, ln, wd, bend, col in blades:
        i = len(verts)
        steps = 4
        for k in range(steps + 1):
            t = k / steps
            c = root + d * (ln * t) + bend * (t * t)
            w = wd * (1 - t ** 1.7) * 0.5 + 0.0006
            verts += [c - side * w, c + side * w]
            shade = 0.72 + 0.38 * t
            cols += [[x * shade for x in col]] * 2
        for k in range(steps):
            a = i + k * 2
            faces.append((a, a + 1, a + 3, a + 2))
    me = bpy.data.meshes.new("b")
    me.from_pydata(verts, [], faces)
    ca = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    ca.data.foreach_set("color", np.array([c + [1.0] for c in cols], dtype=np.float32).ravel())
    return me


def photo(name, blades, stems=()):
    reset()
    sc = bpy.context.scene
    me = blade_mesh(blades)
    m = bpy.data.materials.new("vc")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    at = nt.nodes.new("ShaderNodeVertexColor")
    at.layer_name = "Color"
    nt.links.new(at.outputs[0], em.inputs[0])
    nt.links.new(em.outputs[0], out.inputs[0])
    me.materials.append(m)
    sc.collection.objects.link(bpy.data.objects.new("b", me))
    for pts, r, col in stems:
        b = tube(pts, r, 6, 4)
        sm = bpy.data.meshes.new("s")
        b.to_mesh(sm)
        b.free()
        mm = bpy.data.materials.new("stem")
        mm.use_nodes = True
        nt = mm.node_tree
        nt.nodes.clear()
        o2 = nt.nodes.new("ShaderNodeOutputMaterial")
        e2 = nt.nodes.new("ShaderNodeEmission")
        e2.inputs[0].default_value = (*col, 1)
        nt.links.new(e2.outputs[0], o2.inputs[0])
        sm.materials.append(mm)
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
    px = np.array(im.pixels[:], dtype=np.float32).reshape(CELL, CELL, 4)
    return px


def lin(h):
    return srgb(h)


def vary(R, c, amt=0.25):
    k = 1 + R.uniform(-amt, amt)
    return [min(1, c[0] * k * R.uniform(0.92, 1.12)), min(1, c[1] * k), min(1, c[2] * k * R.uniform(0.85, 1.1))]


def cards():
    R = rng(7)
    out = {}
    Z = V((0, 0, 1))
    # spruce bough: a spine with side twigs, each bristling with needles
    blades, stems = [], []
    bark = lin("5a4330")
    cols = [lin("2f5232"), lin("3b6238"), lin("4b7340"), lin("274a34")]

    def twig(a, b, r, ln):
        stems.append(([a, (a + b) / 2, b], r, bark))
        d = (b - a).normalized()
        n = int((b - a).length * 210)
        for i in range(n):
            t = i / n
            p = a.lerp(b, t)
            for s in (-1, 1):
                ang = s * R.uniform(0.45, 1.05)
                dd = V((d.x * math.cos(ang) - d.y * math.sin(ang), d.x * math.sin(ang) + d.y * math.cos(ang), 0))
                l = ln * R.uniform(0.7, 1.15) * (1 - 0.35 * t)
                p2 = p + Z * R.uniform(0, 0.03)
                blades.append((p2, dd, V((-dd.y, dd.x, 0)), l, 0.0065, d * l * 0.25, vary(R, R.choice(cols))))

    root, tip = V((0, 0.0, 0)), V((0, 0.93, 0))
    twig(root, tip, 0.008, 0.055)
    for i in range(12):
        t = 0.06 + i * 0.074
        for s in (-1, 1):
            a = root.lerp(tip, t + R.uniform(-0.01, 0.02))
            ln = 0.43 * math.sin(math.pi * (0.2 + 0.76 * (1 - t))) ** 0.8 * R.uniform(0.82, 1.08)
            ang = math.radians(R.uniform(38, 55)) * s
            b = a + V((math.sin(ang), math.cos(ang), 0)) * ln
            twig(a, b, 0.004, 0.05)
            for q in (0.38, 0.62):
                c = a.lerp(b, q)
                for s2 in (-1, 1):
                    an2 = ang + s2 * 0.75
                    twig(c, c + V((math.sin(an2), math.cos(an2), 0)) * ln * 0.34 * (1.15 - q), 0.0025, 0.042)
    out["pine"] = photo("pine", blades, stems)

    blades, stems = [], []
    cols = [lin("4d7a35"), lin("5d8c3b"), lin("3e6a34")]
    stems.append(([V((0, 0, 0)), V((0.02, 0.5, 0)), V((0, 0.96, 0))], 0.006, lin("5b6b33")))
    for i in range(27):
        t = 0.09 + i * 0.033
        a = V((0.02 * math.sin(t * 3), 0.96 * t, 0))
        ln = 0.42 * math.sin(math.pi * min(1, 0.16 + 0.84 * (1 - t))) ** 0.7
        for s in (-1, 1):
            d = V((s * math.cos(0.5), math.sin(0.5), 0))
            stems.append(([a, a + d * ln], 0.002, lin("5b6b33")))
            m = int(ln * 62)
            for k in range(m):
                q = (k + 0.5) / m
                p = a + d * (ln * q)
                for s2 in (-1, 1):
                    dd = (d * 0.35 + V((-d.y * s2, d.x * s2, 0))).normalized()
                    blades.append((p + Z * R.uniform(0, 0.02), dd, V((-dd.y, dd.x, 0)), 0.052 * (1 - 0.7 * q), 0.017 * (1 - 0.4 * q), d * 0.01, vary(R, R.choice(cols))))
    out["fern"] = photo("fern", blades, stems)

    blades, stems = [], []
    cols = [lin("8a9270"), lin("9aa07c"), lin("79835f"), lin("a7a67f")]
    for i in range(46):
        ang = R.gauss(0, 0.62)
        ln = R.uniform(0.5, 0.92) * (1 - 0.28 * abs(ang))
        d = V((math.sin(ang), math.cos(ang), 0))
        b = d * ln
        stems.append(([V((R.uniform(-0.03, 0.03), 0, 0)), b * 0.5 + V((R.uniform(-0.03, 0.03), 0, 0)), b], 0.0035, lin("6b5a46")))
        for k in range(34):
            t = R.uniform(0.28, 1)
            an = ang + R.uniform(-1.2, 1.2)
            dd = V((math.sin(an), math.cos(an), 0))
            blades.append((b * t + Z * R.uniform(0, 0.1), dd, V((-dd.y, dd.x, 0)), R.uniform(0.035, 0.07), 0.017, V((0, 0.008, 0)), vary(R, R.choice(cols))))
    out["sage"] = photo("sage", blades, stems)

    for nm, cs, n, spread in (("grass", ("5f8a38", "759c42", "4a7431", "8aa64f"), 210, 0.34), ("drygrass", ("b79a5c", "c9ad6c", "a08349", "d6bf83"), 170, 0.42)):
        cols = [lin(c) for c in cs]
        blades = []
        for i in range(n):
            x = R.uniform(-0.3, 0.3)
            ang = R.gauss(x * 1.0, spread)
            d = V((math.sin(ang), math.cos(ang), 0))
            ln = R.uniform(0.42, 0.93) * (1 - abs(x) * 0.7)
            blades.append((V((x, 0, R.uniform(0, 0.3))), d, V((-d.y, d.x, 0)), ln, R.uniform(0.012, 0.021), V((math.copysign(ln * 0.24, ang + x), -ln * 0.1, 0)) * R.uniform(0.2, 1.1), vary(R, R.choice(cols))))
        if nm == "drygrass":
            for i in range(16):
                x = R.uniform(-0.22, 0.22)
                a = R.gauss(x, 0.25)
                tip = V((x + math.sin(a) * 0.85, math.cos(a) * 0.9, 0.31))
                for k in range(24):
                    an = a + R.uniform(-0.5, 0.5)
                    dd = V((math.sin(an), math.cos(an), 0))
                    blades.append((tip - V((math.sin(a), math.cos(a), 0)) * (k * 0.0065), dd, V((-dd.y, dd.x, 0)), 0.035, 0.007, V((0, 0, 0)), vary(R, lin("cdb57c"))))
        out[nm] = photo(nm, blades)

    blades, stems = [], []
    cols = [lin("7f9a3a"), lin("98a83f"), lin("6c8a37"), lin("b9ac45")]
    for i in range(24):
        ang = R.uniform(-1.05, 1.05)
        ln = R.uniform(0.4, 0.9)
        d = V((math.sin(ang), math.cos(ang), 0))
        a = V((0, 0.02 + 0.25 * R.random(), 0))
        b = a + d * ln * 0.75
        stems.append(([a, a.lerp(b, 0.5) + V((0.02, 0, 0)), b], 0.004, lin("8d8370")))
        for k in range(22):
            t = R.uniform(0.2, 1.05)
            an = ang + R.uniform(-1.6, 1.6)
            dd = V((math.sin(an), math.cos(an), 0))
            p = a.lerp(b, t) + V((R.uniform(-0.03, 0.03), R.uniform(-0.03, 0.03), R.uniform(0, 0.12)))
            blades.append((p, dd, V((-dd.y, dd.x, 0)), R.uniform(0.05, 0.085), 0.058, V((0, 0, 0)), vary(R, R.choice(cols))))
    out["leaves"] = photo("leaves", blades, stems)

    atlas_px = np.zeros((CELL * 2, CELL * 3, 4), dtype=np.float32)
    for nm, (cx, cy) in CELLS.items():
        px = out[nm]
        a = px[..., 3:4]
        rgb = px[..., :3].copy()
        # bleed colour outwards so mip levels never pull in black fringes
        w = (a > 0.35).astype(np.float32)
        acc, ww = rgb * w, w
        fill = rgb * w
        have = w.copy()
        for _ in range(40):
            s = sum(np.roll(acc, sh, ax) for sh, ax in ((1, 0), (-1, 0), (1, 1), (-1, 1))) + acc
            k = sum(np.roll(ww, sh, ax) for sh, ax in ((1, 0), (-1, 0), (1, 1), (-1, 1))) + ww
            avg = s / np.maximum(k, 1e-4)
            new = (have < 0.5) & (k > 0)
            fill = np.where(new, avg, fill)
            have = np.where(new, 1.0, have)
            acc, ww = fill * have, have
        mean = (rgb * w).sum((0, 1)) / max(1, w.sum())
        fill = np.where(have > 0.5, fill, mean)
        a[:3], a[-3:], a[:, :3], a[:, -3:] = 0, 0, 0, 0
        atlas_px[cy * CELL : (cy + 1) * CELL, cx * CELL : (cx + 1) * CELL] = np.concatenate([fill, a], -1)
    img = bpy.data.images.new("foliage", CELL * 3, CELL * 2, alpha=True)
    img.alpha_mode = "STRAIGHT"
    img.pixels.foreach_set(atlas_px.ravel())
    img.filepath_raw = os.path.join(TEX, "foliage.png")
    img.file_format = "PNG"
    img.save()
    print("EXPORTED foliage atlas")


# --------------------------------------------------------------------- trees
class Cards:
    """Textured strips with authored normals; exported with a `foliage` material."""

    def __init__(self):
        self.v, self.f, self.n, self.uv, self.c = [], [], [], [], []

    def strip(self, cell, pts, widths, side, nrm, ao0=0.55, ao1=1.0):
        cx, cy = CELLS[cell]
        n = len(pts)
        i0 = len(self.v)
        for k, (p, w) in enumerate(zip(pts, widths)):
            t = k / (n - 1)
            for s, u in ((-1, 0.03), (1, 0.97)):
                self.v.append(p + side * (w * 0.5 * s))
                q = nrm(p + side * (w * 0.5 * s))
                self.n.append(q)
                self.uv.append(((cx + u) / 3, (cy + 0.012 + t * 0.976) / 2))
                a = ao0 + (ao1 - ao0) * t
                self.c.append((a, a, a, 1))
        for k in range(n - 1):
            a = i0 + k * 2
            self.f.append((a, a + 1, a + 3, a + 2))

    def build(self, name, extra=()):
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


def trunk(name, pts, r, mat="bark", seg=8, per=2):
    b = tube(pts, r, seg, per)
    me = bpy.data.meshes.new(name)
    for f in b.faces:
        f.smooth = True
    b.to_mesh(me)
    b.free()
    ca = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    top = max(v.co.z for v in me.vertices)
    for v, d in zip(me.vertices, ca.data):
        a = 0.5 + 0.4 * v.co.z / top
        d.color = (a, a, a, 1)
    me.color_attributes.active_color = ca
    me.uv_layers.new(name="UVMap")
    me.materials.append(material(mat, "5c4636" if mat == "bark" else "cfcabb", 0.95, 0))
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
    R = rng(seed)
    C = Cards()

    def nrm(p):
        q = V((p.x, p.y, 0))
        return (q.normalized() * 0.85 + V((0, 0, 0.55))).normalized() if q.length > 0.02 else V((0, 0, 1))

    for i in range(whorls):
        t = i / (whorls - 1)
        z = H * (bare + (0.965 - bare) * t ** 0.92)
        L = base * (1 - t) ** 0.82 * R.uniform(0.86, 1.1) + 0.34
        if t < 0.12:
            L *= 0.72 + 2.3 * t
        n = max(5, round(per * (1 - 0.2 * t)))
        for k in range(n):
            a = math.tau * (k + 0.5 * (i % 2)) / n + R.uniform(-0.22, 0.22)
            d = V((math.cos(a), math.sin(a), 0))
            side = V((-d.y, d.x, 0))
            l = L * R.uniform(0.8, 1.14)
            rise = 0.3 * t - 0.12
            droop = -(0.34 - 0.18 * t) * l
            p0 = V((0, 0, z))
            seg = 2 if lod else 3
            pts = [p0 + d * (l * q) + V((0, 0, rise * l * q + droop * q * q + 0.1 * l * max(0, q - 0.72))) for q in (j / seg for j in range(seg + 1))]
            tw = R.choice((-1, 1)) * R.uniform(0.3, 1.05)
            sd = (side * math.cos(tw) + V((0, 0, math.sin(tw)))).normalized()
            w = l * spread * R.uniform(0.85, 1.1)
            C.strip("pine", pts, [w * (0.8 if j == 0 else 1.0) for j in range(seg + 1)], sd, nrm, 0.34 + 0.12 * t, 0.86 + 0.14 * t)
    # leader
    for k in range(2):
        a = math.pi * k / 2 + 0.3
        C.strip("pine", [V((0, 0, H * 0.9)), V((0, 0, H * 1.03))], [H * 0.055, H * 0.045], V((math.cos(a), math.sin(a), 0)), nrm, 0.85, 1)
    leaf = C.build(name + "_f")
    r = 0.017 * H + 0.03
    tr = trunk(name + "_t", [V((0, 0, -0.6)), V((0, 0, 0.25)), V((0.04, 0.02, H * 0.4)), V((0, 0, H * 0.97))], [r * 1.5, r * 1.05, r * 0.7, 0.02], seg=5 if lod else 8, per=1)
    return join([leaf, tr], name)


def broadleaf(name, H, seed, clumps, lod=0):
    R = rng(seed)
    C = Cards()
    ctr = V((0, 0, H * 0.66))
    rad = V((H * 0.24, H * 0.24, H * 0.34))
    parts = []
    limbs = []
    for i in range(clumps):
        u, th = R.uniform(-0.85, 0.95), R.uniform(0, math.tau)
        s = math.sqrt(1 - u * u)
        q = R.uniform(0.55, 1.0)
        c = ctr + V((math.cos(th) * s * rad.x, math.sin(th) * s * rad.y, u * rad.z)) * q
        limbs.append(c)
        for k in range(2 if lod else 3):
            a = R.uniform(0, math.tau)
            up = (V((R.uniform(-0.5, 0.5), R.uniform(-0.5, 0.5), 1)) + (c - ctr).normalized() * 0.6).normalized()
            sd = up.cross(V((math.cos(a), math.sin(a), 0.1))).normalized()
            sz = H * R.uniform(0.17, 0.24)
            C.strip("leaves", [c - up * sz * 0.5, c + up * sz * 0.5], [sz, sz], sd, lambda p: ((p - ctr).normalized() + V((0, 0, 0.35))).normalized(), 0.6 + 0.3 * q, 0.75 + 0.25 * q)
    parts.append(C.build(name + "_f"))
    r = 0.012 * H + 0.03
    parts.append(trunk(name + "_t", [V((0, 0, -0.5)), V((0.03, 0, H * 0.3)), V((-0.04, 0.05, H * 0.6)), V((0.02, 0, H * 0.92))], [r * 1.3, r, r * 0.7, 0.015], "birch", 6 if lod else 8))
    if not lod:
        for c in limbs[:7]:
            z0 = max(H * 0.28, c.z - H * 0.22)
            parts.append(trunk(name + "_l", [V((0, 0, z0)), c * 0.55 + V((0, 0, z0 * 0.45)), c], [r * 0.4, r * 0.28, 0.01], "birch", 5))
    return join(parts, name)


def tuft(name, cell, n, size, seed, lean=0.35):
    R = rng(seed)
    C = Cards()
    for k in range(n):
        a = math.pi * k / n + R.uniform(-0.2, 0.2)
        sd = V((math.cos(a), math.sin(a), 0))
        out = V((-sd.y, sd.x, 0)) * R.uniform(-lean, lean)
        h = size * R.uniform(0.85, 1.15)
        up = (V((0, 0, 1)) + out).normalized()
        b = V((R.uniform(-0.1, 0.1), R.uniform(-0.1, 0.1), -0.04)) * size
        C.strip(cell, [b, b + up * h], [h, h], sd, lambda p: V((p.x * 0.4 / size, p.y * 0.4 / size, 1)).normalized(), 0.45, 1.0)
    return C.build(name)


def fern(name, n, size, seed):
    R = rng(seed)
    C = Cards()
    for k in range(n):
        a = math.tau * k / n + R.uniform(-0.25, 0.25)
        d = V((math.cos(a), math.sin(a), 0))
        l = size * R.uniform(0.8, 1.15)
        lift = R.uniform(0.6, 0.95)
        pts = [d * (l * q * 0.92) + V((0, 0, l * (lift * q - 0.78 * q * q) - 0.03)) for q in (0, 0.33, 0.66, 1)]
        C.strip("fern", pts, [l * 0.55] * 4, V((-d.y, d.x, 0)), lambda p: V((p.x * 0.5, p.y * 0.5, 1)).normalized(), 0.45, 1.0)
    return C.build(name)


# --------------------------------------------------------------------- rocks
def paint(me, fn):
    ca = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    for v, d in zip(me.vertices, ca.data):
        a = fn(v)
        d.color = (a, a, a, 1)
    me.color_attributes.active_color = ca


def rock(name, seed, scale, sub=4, cuts=13, rough=0.09):
    R = rng(seed)
    b = ico((0, 0, 0), 1, sub)
    planes = []
    for _ in range(cuts):
        n = V((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0.1, 0.8))).normalized()
        planes.append((n, R.uniform(0.62, 0.95)))
    off = V((seed * 3.1, seed * 1.7, seed * 0.9))
    for v in b.verts:
        d = v.co.normalized()
        r = 1.0
        for n, h in planes:
            k = d.dot(n)
            if k > 0.05:
                r = min(r, h / k)
        r += rough * noise.fractal(d * 2.2 + off, 1, 2.1, 5) + 0.03 * noise.fractal(d * 7 + off, 1, 2, 3)
        v.co = V((d.x * r * scale[0], d.y * r * scale[1], (d.z * r + 0.32) * scale[2]))
    lim = math.radians(34)
    for e in b.edges:
        e.smooth = e.calc_face_angle(0) < lim
    for f in b.faces:
        f.smooth = True
    me = bpy.data.meshes.new(name)
    b.to_mesh(me)
    b.free()
    paint(me, lambda v: 0.5 + 0.5 * min(1, max(0, (v.co.z / scale[2] + 0.1) * 0.8)))
    me.uv_layers.new(name="UVMap")
    me.materials.append(material("rock", "8d8478", 0.93, 0))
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


def saguaro(name, h, arms, seed):
    R = rng(seed)
    K = Kit()

    def rib(pts, r):
        path = smooth_path(pts, 6)
        n = len(path)
        secs = []
        for i, p in enumerate(path):
            d = (path[min(i + 1, n - 1)] - path[max(i - 1, 0)]).normalized()
            a, b = frame_from(d)
            t = i / (n - 1)
            rr = r * (1.0 if t < 0.86 else math.sqrt(max(0.02, 1 - ((t - 0.86) / 0.145) ** 2))) * (0.82 + 0.18 * min(1, t * 4))
            secs.append([p + (a * math.cos(q) + b * math.sin(q)) * rr * (1 + 0.12 * math.cos(q * 11)) for q in (math.tau * k / 33 for k in range(33))])
        K.add("c", material("cactus", "5e7747", 0.85, 0), loft(secs), sharp=60)

    rib([V((0, 0, -0.3)), V((0.03, 0, h * 0.5)), V((0, 0.02, h))], h * 0.047)
    for i in range(arms):
        a = R.uniform(0, math.tau)
        z = h * R.uniform(0.32, 0.52)
        d = V((math.cos(a), math.sin(a), 0))
        o = h * R.uniform(0.13, 0.18)
        rib([V((0, 0, z)) + d * h * 0.03, V((0, 0, z - 0.02)) + d * o * 0.8, V((0, 0, z + h * 0.08)) + d * o, V((0, 0, z + h * R.uniform(0.26, 0.4))) + d * o], h * 0.033)
    return K.join("c", name)


def joshua(name, h, seed):
    R = rng(seed)
    C = Cards()
    parts = []

    def branch(p, d, l, r, depth):
        q = p + d * l
        parts.append(trunk("j", [p, (p + q) / 2 + V((R.uniform(-0.1, 0.1), R.uniform(-0.1, 0.1), 0.05)) * l, q], [r, r * 0.9, r * 0.8], "bark", 6, 1))
        if depth == 0:
            for k in range(6):
                a = math.tau * k / 6
                sd = V((math.cos(a), math.sin(a), 0))
                dr = (d + V((-sd.y, sd.x, 0)) * 0.9 * (1 if k % 2 else 0.35)).normalized()
                C.strip("drygrass" if k == 0 else "sage", [q - d * 0.25, q + dr * h * 0.17], [h * 0.17, h * 0.17], sd, lambda x, q=q: ((x - q).normalized() + V((0, 0, 0.5))).normalized(), 0.6, 1)
            return
        for _ in range(2 if depth < 2 else 3):
            nd = (d + V((R.uniform(-0.9, 0.9), R.uniform(-0.9, 0.9), R.uniform(-0.1, 0.5)))).normalized()
            branch(q, nd, l * 0.62, r * 0.78, depth - 1)

    branch(V((0, 0, -0.2)), V((0.05, 0, 1)), h * 0.42, h * 0.035, 2)
    return join([C.build("jf")] + parts, name)


def geometry():
    reset()
    trees = [
        conifer("pine_a", 17, 3.5, 3, 21, 8, 0.86),
        conifer("pine_b", 13, 3.1, 11, 17, 7, 0.9, 0.06),
        conifer("pine_c", 21, 3.7, 23, 24, 8, 0.82, 0.2),
        conifer("pine_a_lod", 17, 3.6, 3, 10, 6, 1.25, lod=1),
        conifer("pine_b_lod", 13, 3.2, 11, 9, 5, 1.3, 0.06, lod=1),
        conifer("pine_c_lod", 21, 3.8, 23, 11, 6, 1.2, 0.2, lod=1),
        broadleaf("aspen", 11, 5, 40),
        broadleaf("aspen_lod", 11, 5, 22, lod=1),
        fern("fern", 9, 0.95, 4),
        tuft("grass", "grass", 4, 0.62, 2),
        tuft("drygrass", "drygrass", 4, 0.66, 3),
        tuft("sage", "sage", 5, 0.95, 5, 0.5),
        joshua("joshua", 4.6, 9),
    ]
    cactus = [saguaro("cactus_a", 5.2, 3, 4), saguaro("cactus_b", 3.6, 1, 8)]
    rocks = [
        rock("rock_a", 1, (1.2, 0.95, 0.85)),
        rock("rock_b", 2, (0.9, 1.35, 1.1)),
        rock("rock_c", 5, (1.5, 1.1, 0.6)),
        rock("rock_d", 8, (1.0, 0.9, 1.7), cuts=9),
        rock("rock_a_lod", 1, (1.2, 0.95, 0.85), sub=2),
        rock("rock_b_lod", 2, (0.9, 1.35, 1.1), sub=2),
        rock("rock_c_lod", 5, (1.5, 1.1, 0.6), sub=2),
        rock("rock_d_lod", 8, (1.0, 0.9, 1.7), sub=2, cuts=9),
    ]
    buttes = [butte("butte_a", 3, 60, 46, 74), butte("butte_b", 7, 34, 30, 92, 0.24), butte("butte_c", 12, 105, 62, 60)]
    bake_ao(cactus, samples=12, distance=1.0, lo=0.4)
    bake_ao(buttes, samples=20, distance=26, lo=0.32, ground=True)
    for o in trees + cactus + rocks + buttes:
        print("TRIS", o.name, tri_count([o]))
    export("nature", trees + cactus + rocks + buttes)
    if preview_wanted():
        img = bpy.data.images.load(os.path.join(TEX, "foliage.png"))
        m = bpy.data.materials["foliage"]
        nt = m.node_tree
        t = nt.nodes.new("ShaderNodeTexImage")
        t.image = img
        bs = nt.nodes["Principled BSDF"]
        nt.links.new(t.outputs[0], bs.inputs["Base Color"])
        nt.links.new(t.outputs[1], bs.inputs["Alpha"])
        x = 0
        for o in trees + cactus + rocks:
            o.location = (x, 0, 0)
            x += max(2.2, o.dimensions.x * 0.8 + 1.4)
        for i, o in enumerate(buttes):
            o.location = (-60 + i * 190, 420, 0)
        render("nature_a", (18, -44, 9), (18, 0, 8), 40, (1500, 700), samples=32)
        render("nature_b", (x - 24, -13, 3.2), (x - 24, 0, 1.4), 32, (1500, 520), samples=32)


if "--geometry" not in sys.argv:
    cards()
geometry()
