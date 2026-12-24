"""Shared by props.py, machines.py and people.py: painted materials and the small parts everything is built from."""
import contextlib
import sys

from lib import *  # noqa: F403

K = Kit()
DONE = []
# "--only cabin,tower" previews a few models without exporting anything
ONLY = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else []
_at = [Matrix.Identity(4)]
# colour, roughness, metalness, surface texture (see surfaces.py)
COL = {
    "white": ("e4e1d6", 0.5, 0, "paint"), "red": ("c9332a", 0.45, 0, "paint"), "blue": ("2a5fae", 0.45, 0, "paint"), "yellow": ("e3a81f", 0.45, 0, "paint"), "orange": ("e8622a", 0.6, 0, "none"),
    "cat": ("dd9a1c", 0.45, 0.05, "paint"), "green": ("3f6b48", 0.6, 0, "paint"), "toolred": ("b0281f", 0.3, 0.1, "none"), "black": ("1c1e22", 0.7, 0, "none"), "grime": ("35312c", 0.85, 0.1, "rust"),
    "steel": ("9a9fa5", 0.42, 0.85, "steel"), "chrome": ("c9ced3", 0.16, 1.0, "none"), "dsteel": ("5a5f64", 0.55, 0.55, "steel"), "rust": ("94613f", 0.85, 0.15, "rust"),
    "wood": ("967350", 0.85, 0, "wood"), "dwood": ("6f5239", 0.9, 0, "wood"), "lwood": ("c4a071", 0.85, 0, "wood"), "grey": ("8d8375", 0.9, 0, "wood"), "bark": ("7d6652", 0.95, 0, "bark"), "rings": ("cfa777", 0.9, 0, "rings"),
    "straw": ("b59c68", 0.95, 0, "straw"), "tire": ("26262a", 0.92, 0, "rubber"), "wtire": ("cfcbc0", 0.8, 0, "rubber"), "mat": ("33373d", 0.95, 0, "rubber"), "glass": ("1b2a34", 0.06, 0.25, "none"), "stone": ("96897a", 0.93, 0, "rock"), "gravel": ("a08c74", 0.95, 0, "gravel"),
    "concrete": ("a9a59b", 0.92, 0, "concrete"), "roof": ("4d6156", 0.55, 0.2, "tin"), "tin": ("a0a6a9", 0.45, 0.6, "tin"), "siding": ("4d7fb0", 0.5, 0.05, "tin"), "shingle": ("75655a", 0.92, 0, "shingle"),
    "canvas": ("e9e4d6", 0.85, 0, "cloth"), "cloth": ("3b4654", 0.92, 0, "cloth"), "lamp": ("fff3cf", 0.3, 0, "none"), "vinyl": ("ffffff", 0.45, 0, "none"),
    # coloured per instance in the game
    "shirt": ("ffffff", 0.9, 0, "cloth"), "tint": ("ffffff", 0.45, 0, "paint"), "skin": ("c08a66", 0.62, 0, "none"), "pants": ("35506e", 0.92, 0, "cloth"), "hair": ("2e2119", 0.8, 0, "none"),
}


def M(n):
    c, r, m, s = COL[n]
    # anything tinted per instance shares the shirt's slot
    return material(f"p_{'shirt' if n == 'tint' else n}|{s}", c, r, m, emissive="fff0c8" if n == "lamp" else None)


@contextlib.contextmanager
def place(x=0, y=0, z=0, turn=0.0, tip=0.0, roll=0.0, size=1.0):
    """Build what follows in its own frame."""
    m = Matrix.Translation((x, y, z)) @ Matrix.Rotation(turn, 4, "Z") @ Matrix.Rotation(tip, 4, "X") @ Matrix.Rotation(roll, 4, "Y") @ Matrix.Scale(size, 4)
    _at.append(_at[-1] @ m)
    try:
        yield
    finally:
        _at.pop()


def A(mat, bm, **kw):
    kw.setdefault("sharp", 40)
    kw.setdefault("surf", COL[mat][3])
    if kw.get("grain") is not None:
        kw["grain"] = _at[-1].to_3x3() @ V(kw["grain"])
    bm.transform(_at[-1])
    K.add("w", M(mat), bm, **kw)


def end(name, light=0.3):
    """Finish a model. `light` is the share of triangles kept in the version drawn far away (0 for none)."""
    ob = K.join("w", name)
    if ONLY and name not in ONLY:
        bpy.data.objects.remove(ob)
        return
    ob["light"] = light
    DONE.append(ob)


def ship(name, samples=16, distance=1.4, lo=0.34, crease=50):
    print("MODELS", len(DONE))
    bake_ao(DONE, samples=samples, distance=distance, lo=lo, ground=True)
    lods = []
    for o in DONE:
        if o["light"] and tri_count([o]) > 500:
            lods.append(light_copy(o, o["light"], crease=crease))
            # printed panels are drawn from the full model at any distance
            me = lods[-1].data
            print_ = {i for i, m in enumerate(me.materials) if m.name.startswith("p_vinyl")}
            b = bmesh.new()
            b.from_mesh(me)
            bmesh.ops.delete(b, geom=[f for f in b.faces if f.material_index in print_], context="FACES")
            b.to_mesh(me)
            b.free()
    crisp_normals(DONE + lods)
    for o in DONE + lods:
        print("TRIS", o.name, tri_count([o]))
    if not ONLY:
        export(name, DONE + lods)
    return lods


# ------------------------------------------------------------------- parts
def bar(p0, p1, r=0.03, mat="steel", seg=6):
    A(mat, cyl(p0, p1, r, seg=seg))


def beam(p0, p1, w, h, mat="dwood", bevel=0.012, up=(0, 0, 1)):
    """Squared timber or box section between two points."""
    p0, p1 = V(p0), V(p1)
    d = (p1 - p0).normalized()
    a = d.cross(V(up))
    a = (a if a.length > 0.05 else d.cross(V((0, 1, 0)))).normalized()
    b = a.cross(d).normalized()
    A(mat, box((p0 + p1) / 2, (w, (p1 - p0).length, h), Matrix((a, d, b)).transposed()), bevel=bevel, bevel_seg=1, grain=d)


def ibeam(p0, p1, w=0.24, h=0.28, t=0.035, mat="dsteel"):
    p0, p1 = V(p0), V(p1)
    d = (p1 - p0).normalized()
    a, b = frame_from(d)
    for s in (-1, 1):
        beam(p0 + b * s * (h - t) / 2, p1 + b * s * (h - t) / 2, w, t, mat, 0, up=b)
    beam(p0, p1, t, h - t, mat, 0, up=b)


def truss(p0, p1, w=0.35, r=0.03, bays=None, mat="steel"):
    """Box truss with zig-zag bracing."""
    p0, p1 = V(p0), V(p1)
    d = (p1 - p0).normalized()
    a, b = frame_from(d)
    n = bays or max(2, round((p1 - p0).length / (w * 1.4)))
    cs = [a * w / 2 + b * w / 2, a * w / 2 - b * w / 2, -a * w / 2 - b * w / 2, -a * w / 2 + b * w / 2]
    for c in cs:
        bar(p0 + c, p1 + c, r, mat, 6)
    for i in range(n):
        q0, q1 = p0.lerp(p1, i / n), p0.lerp(p1, (i + 1) / n)
        for k in range(4):
            c0, c1 = cs[k], cs[(k + 1) % 4]
            bar(q0 + (c0 if i % 2 else c1), q1 + (c1 if i % 2 else c0), r * 0.55, mat, 4)


def sheet(rows, uv, mat="vinyl", solid=0.02):
    A(mat, grid(rows), solid=solid, uv=uv)


def tire(r, w, axis="x", c=(0, 0, 0), seg=28, lug=0.05, inner=0.56, mat="tire"):
    """Knobbly tyre: every other slice of the tread stands proud."""
    prof = [(r * inner, -w * 0.4), (r * 0.72, -w * 0.5), (r * 0.9, -w * 0.5), (r * 0.985, -w * 0.4), (r * 0.985, -w * 0.06), (r * 0.985, w * 0.06), (r * 0.985, w * 0.4), (r * 0.9, w * 0.5), (r * 0.72, w * 0.5), (r * inner, w * 0.4)]
    b = lathe(prof, (0, 0, 0), seg * 2, axis)
    i = "xyz".index(axis)
    j, k = [q for q in range(3) if q != i]
    for v in b.verts:
        rad = math.hypot(v.co[j], v.co[k])
        if rad > r * 0.95:
            q = round(math.atan2(v.co[k], v.co[j]) / math.tau * seg * 2 + (0.0 if v.co[i] > 0 else 2.0)) % 4
            f = 1 - lug * (q in (0, 1))
            v.co[j] *= f
            v.co[k] *= f
    b.transform(Matrix.Translation(c))
    A(mat, b, sharp=22)


def wheel(c, r, w, hub="dsteel", bolts=6, seg=22, lug=0.05, out=1):
    """Tyre and rim turning on x; `out` is the side the dish faces."""
    tire(r, w, "x", c, seg, lug)
    A(hub, lathe([(0, w * 0.1 * out), (r * 0.2, w * 0.12 * out), (r * 0.24, w * 0.02 * out), (r * 0.46, -w * 0.04 * out), (r * 0.5, w * 0.36 * out), (r * 0.59, w * 0.42 * out)], c, 20, "x"), solid=0.012 * r)
    A(hub, lathe([(0, -w * 0.3 * out), (r * 0.57, -w * 0.34 * out), (r * 0.59, -w * 0.42 * out)], c, 16, "x"), solid=0.012 * r)
    for k in range(bolts):
        a = math.tau * k / bolts
        q = V(c) + V((0, math.cos(a), math.sin(a))) * r * 0.32
        bar(q + V((w * 0.0 * out, 0, 0)), q + V((w * 0.09 * out, 0, 0)), r * 0.035, "steel", 6)


def window(w, h, nx=1, ny=1, frame="white", t=0.07, depth=0.06, sill=True, glass="glass"):
    """Framed window centred on the origin, facing -y."""
    A(glass, box((0, 0.012, 0), (w, 0.02, h)))
    for s in (-1, 1):
        A(frame, box((s * (w + t) / 2, 0, 0), (t, depth, h + t * 2)), bevel=0.008, bevel_seg=1)
        A(frame, box((0, 0, s * (h + t) / 2), (w, depth, t)), bevel=0.008, bevel_seg=1)
    for i in range(1, nx):
        A(frame, box((-w / 2 + w * i / nx, -0.008, 0), (t * 0.45, depth * 0.6, h)))
    for i in range(1, ny):
        A(frame, box((0, -0.008, -h / 2 + h * i / ny), (w, depth * 0.6, t * 0.45)))
    if sill:
        A(frame, box((0, -depth * 0.7, -h / 2 - t * 1.1), (w + t * 3.2, depth * 2.2, t * 0.5)), bevel=0.006, bevel_seg=1)


def ladder(p0, p1, w=0.42, mat="steel", cage=False, step=0.3):
    p0, p1 = V(p0), V(p1)
    d = (p1 - p0).normalized()
    a = d.cross(V((0, 1, 0)))
    a = (a if a.length > 0.2 else V((1, 0, 0))).normalized()
    for s in (-1, 1):
        bar(p0 + a * s * w / 2, p1 + a * s * w / 2, 0.022, mat, 5)
    n = int((p1 - p0).length / step)
    for i in range(1, n):
        q = p0 + d * i * step
        bar(q - a * w / 2, q + a * w / 2, 0.014, mat, 5)
    if cage:
        o = a.cross(d).normalized()
        o = o if o.y < 0 else -o
        for i in range(int(2.2 / step), n, 3):
            q = p0 + d * i * step
            A(mat, tube([q + a * w * 0.55, q + a * w * 0.7 + o * 0.35, q + o * 0.68, q - a * w * 0.7 + o * 0.35, q - a * w * 0.55], 0.012, 4, 2))
        for k in (-0.6, 0, 0.6):
            bar(p0 + d * 2.2 + o * (0.66 - abs(k) * 0.45) + a * k * w, p1 + o * (0.66 - abs(k) * 0.45) + a * k * w, 0.012, mat, 4)


def rail(pts, h=1.0, posts=1.6, mat="yellow", r=0.024, mid=True):
    """Handrail along a path of floor points."""
    pts = [V(p) for p in pts]
    up = V((0, 0, 1))
    for p, q in zip(pts, pts[1:]):
        for z in (h, h * 0.52) if mid else (h,):
            bar(p + up * z, q + up * z, r, mat, 6)
        n = max(1, round((q - p).length / posts))
        for i in range(n + 1):
            b = p.lerp(q, i / n)
            bar(b, b + up * h, r, mat, 6)


def stairs(p0, p1, w=0.8, mat="dsteel", rails=True, rail_mat="yellow"):
    """Open flight from the foot p0 up to p1."""
    p0, p1 = V(p0), V(p1)
    f = V((p1.x - p0.x, p1.y - p0.y, 0))
    a = V((f.y, -f.x, 0)).normalized() * w / 2
    n = max(2, round((p1.z - p0.z) / 0.21))
    for s in (-1, 1):
        beam(p0 + a * s, p1 + a * s, 0.05, 0.2, mat, 0)
    for i in range(1, n + 1):
        c = p0.lerp(p1, (i - 0.5) / n)
        beam(c - a, c + a, 0.24, 0.035, mat, 0)
    if rails:
        for s in (-1, 1):
            rail([p0 + a * s, p1 + a * s], 0.95, 1.5, rail_mat, 0.02)


def logs(p0, p1, r, mat="bark", seg=11, wob=0.05, seed=0, taper=0.9):
    """A round log with sawn ends."""
    R = rng(seed)
    p0, p1 = V(p0), V(p1)
    d = p1 - p0
    a, b = frame_from(d)
    pts = [p0.lerp(p1, t) + (a * R.uniform(-1, 1) + b * R.uniform(-1, 1)) * r * wob * (0 < t < 1) for t in (0, 0.33, 0.66, 1)]
    rad = [r * (1 + (taper - 1) * t) for t in (0, 0.33, 0.66, 1)]
    A(mat, tube(pts, rad, seg, 1, caps=False))
    for p, q, s in ((pts[0], rad[0], -1), (pts[-1], rad[-1], 1)):
        n = d.normalized() * s
        x, y = frame_from(n)
        c = bmesh.new()
        c.faces.new([c.verts.new(p + n * 0.002 + (x * math.cos(t) + y * math.sin(t)) * q) for t in (math.tau * k / seg for k in range(seg))])
        c.normal_update()
        if c.faces[:][0].normal.dot(n) < 0:
            bmesh.ops.reverse_faces(c, faces=c.faces[:])
        w = _at[-1]
        A("rings", c, uv=lambda v, w=w, p=p, x=x, y=y, q=q: (lambda e: (0.5 + e.dot(x) / q * 0.485, 0.5 + e.dot(y) / q * 0.485))(w.inverted() @ v - p))


def heap(c, rx, ry, h, mat="gravel", seed=1, n=15):
    """Loose pile: a rounded cone with slumps."""
    rows = []
    for j in range(n + 1):
        t = j / n
        row = []
        for i in range(n * 2 + 1):
            a = math.tau * (i % (n * 2)) / (n * 2)
            d = V((math.cos(a), math.sin(a), 0))
            k = t * (1 + 0.16 * noise.noise(d * 1.6 + V((seed, 0, 0))))
            z = h * (1 - t) ** 1.15 + 0.07 * h * noise.noise(V((d.x * t * 4, d.y * t * 4, seed))) * (1 - t * 0.4) - (0.12 * h if j == n else 0)
            row.append(V(c) + V((d.x * k * rx, d.y * k * ry, z)))
        rows.append(row)
    b = grid(rows)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-4)
    bmesh.ops.recalc_face_normals(b, faces=b.faces)
    if sum(f.normal.z for f in b.faces) < 0:
        bmesh.ops.reverse_faces(b, faces=b.faces[:])
    A(mat, b, sharp=80, grain=(1, 0, 0))
