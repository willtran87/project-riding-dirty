"""Motocross rider: one skinned model in a T-pose, facing +Y.

The jersey and trousers are draped by a small cloth solver in the riding pose (rider_cloth.py) and folded back to the
T-pose, so the skeleton opens them out into exactly those folds. Helmet, boots and gloves are sculpted in rider_gear.py.
While working on one part, reuse the others as they were last built: `-- --keep jersey pants helmet peak boots gloves`."""
import os
import pickle
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import numpy as np  # noqa: E402
from mathutils.bvhtree import BVHTree  # noqa: E402

import rider_cloth as cloth  # noqa: E402
import rider_gear as gear  # noqa: E402
from lib import OUT, bake_ao, bpy, export, material, reset  # noqa: E402
from rider_rig import BONES, NAMES, riding, rigid, skin, unskin  # noqa: E402
from sdf import Grid, bisect, decimate, smax, step, to_mesh, vertex_normals  # noqa: E402

START = time.time()


def say(*a):
    print(f"[{time.time() - START:5.1f}s]", *a, flush=True)


os.makedirs(OUT, exist_ok=True)
# the slow parts run side by side, one Blender each; --keep skips the ones named after it
KEEP = sys.argv[sys.argv.index("--keep") + 1:] if "--keep" in sys.argv else []
runs = []
for script, kinds in (("rider_cloth.py", cloth.KIND), ("rider_gear.py", gear.KIND)):
    for kind in kinds:
        if kind not in KEEP:
            runs.append((kind, subprocess.Popen([bpy.app.binary_path, "-b", "--factory-startup", "--python-exit-code", "1", "-P", os.path.join(HERE, script), "--", kind], stdout=subprocess.DEVNULL)))
reset()
RIDE = riding()

# ------------------------------------------------------------------ printed areas
# Where each piece lies on the gear picture, in eighths of its side: x, y, width, height, from the top left.
# src/render/gear.ts paints the same cells.
CELLS = {
    "front": (0, 0, 2.9, 3), "back": (2.9, 0, 2.9, 3), "sleeveR": (5.8, 0, 2.2, 2.85), "sleeveL": (5.8, 2.85, 2.2, 2.85),
    "legR": (0, 3, 2.9, 2.7), "legL": (2.9, 3, 2.9, 2.7), "helmetR": (0, 5.7, 2.3, 2.3), "helmetL": (2.3, 5.7, 2.3, 2.3),
    "strap": (4.6, 5.7, 3.4, 0.5), "peak": (4.6, 6.2, 1.8, 1.8),
}
EDGE = 0.04


def cell(name, u, v):
    """u and v run from 0 to 1 across the cell, v downwards. Blender counts v upwards."""
    x, y, w, h = CELLS[name]
    return np.stack([(x + EDGE + np.clip(u, 0, 1) * (w - 2 * EDGE)) / 8, 1 - (y + EDGE + np.clip(v, 0, 1) * (h - 2 * EDGE)) / 8], 1)


def uv_gear(e, p):
    kind, left = e["uv"], e.get("left")
    q = p - gear.HEAD
    side = "L" if left else "R"
    if kind == "helmet":  # flattened from the ear outwards
        d = q * (-1 if left else 1, 1, 1) / (0.127, 0.17, 0.137)
        d /= np.maximum(1e-9, np.linalg.norm(d, axis=1, keepdims=True))
        a = np.arccos(np.clip(d[:, 0], 0, 1)) / (np.pi / 2) / np.maximum(1e-9, np.hypot(d[:, 1], d[:, 2]))
        return cell("helmet" + side, 0.5 + 0.5 * d[:, 1] * a * (-1 if left else 1), 0.5 - 0.5 * d[:, 2] * a)
    if kind == "strap":
        a = np.arctan2(np.abs(q[:, 0]), q[:, 1]) / np.pi
        return cell("strap", a if left else 1 - a, 0.5 - (q[:, 2] - 0.004 + 0.016 * step(0.03, -0.12, q[:, 1])) / 0.044)
    return cell("peak", 0.5 + q[:, 0] / 0.24, 0.5 - (q[:, 1] - 0.13) / 0.29)


# ------------------------------------------------------------------------- clothes
RAGLAN = np.array((0.857, 0, 0.514))


def sleeve_side(p, s):
    """Positive on the sleeve: the seam runs from the collar to the armpit."""
    return (p * (s, 1, 1) - (0.082, 0, 1.482)) @ RAGLAN


def cavity(x, t, n):
    """Lighter on folds, darker between them."""
    e = np.unique(np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1), axis=0)
    count = np.bincount(e.ravel(), minlength=len(x))
    out = np.zeros(len(x))
    for a, b in ((0, 1), (1, 0)):
        d = x[e[:, b]] - x[e[:, a]]
        np.add.at(out, e[:, a], np.einsum("ij,ij->i", d, n[e[:, a]]) / np.maximum(1e-6, np.linalg.norm(d, axis=1)))
    out /= count
    for _ in range(3):
        s = np.zeros(len(x))
        np.add.at(s, e[:, 0], out[e[:, 1]])
        np.add.at(s, e[:, 1], out[e[:, 0]])
        out = out * 0.4 + 0.6 * s / count
    return np.clip(1 - out * 2.6, 0.55, 1.12)


def parts_of(kind, m):
    if kind == "jersey":
        r, l = sleeve_side(m, 1) > 0, sleeve_side(m, -1) > 0
        body = ~(r | l)
        return [("front", body & (m[:, 1] > 0)), ("back", body & (m[:, 1] <= 0)), ("sleeveR", r), ("sleeveL", l)]
    return [("legR", m[:, 0] > 0), ("legL", m[:, 0] <= 0)]


def pattern(name, q, mid):
    """Place on the cell, 0 to 1 each way. mid: middle of the triangle, which decides the side of the seam."""
    x, y, z = q.T
    if name in ("front", "back"):
        f = 1 if name == "front" else -1
        a = np.arctan2(x / 0.187, np.maximum(0, (y + 0.004) * f) / 0.142) / (np.pi / 2)
        return 0.5 - 0.5 * a * f, (1.5 - z) / 0.55
    s = 1 if name[-1] == "R" else -1
    sleeve = name.startswith("sleeve")
    # around the limb: 0 on top of the arm or outside the leg, 1 at the seam on the far side
    a = (np.arctan2(y, z - 1.4) if sleeve else np.arctan2(y, x * s - 0.103)) / np.pi
    a = np.where((np.abs(a) > 0.98) & (a * mid[:, 1] < 0), -a, a)
    return a * 0.5 * s + 0.5, (x * s - 0.07) / 0.645 if sleeve else (1.015 - z) / 0.675


def dress(kind, hi, lo):
    """Lighter meshes of a draped garment, cut along its seams and laid out for printing."""
    z = np.load(os.path.join(OUT, f"cloth_{kind}.npz"))
    P, T, X = z["p"].astype(float), z["t"].astype(np.int64), z["r"].astype(float)
    a, b, c = P[T[:, 0]] - P.mean(0), P[T[:, 1]] - P.mean(0), P[T[:, 2]] - P.mean(0)
    if np.einsum("ij,ij->i", a, np.cross(b, c)).sum() < 0:
        T = T[:, ::-1]
    N = vertex_normals(X, T)
    C = cavity(X, T, N)
    flat = BVHTree.FromPolygons([tuple(v) for v in P], [tuple(int(i) for i in f) for f in T])
    out = []
    for want in (hi, lo):
        _, t, p = decimate(X, T, want, carry=P)  # p: the same points on the flat pattern
        if kind == "jersey":
            cuts = [((0.082 * s, 0, 1.482), RAGLAN * (s, 1, 1), s) for s in (1, -1)] + [((0, 0, 0), (0, 1, 0), 0)]
        else:
            cuts = [((0, 0, 0), (1, 0, 0), 0), ((0, 0, 0), (0, 1, 0), 0)]
        for co, no, s in cuts:
            p, t = bisect(p, t, co, no, p[:, 0] * s > -1e-3 if s else None)
        # back onto the draped surface
        idx, bary = np.empty(len(p), int), np.empty((len(p), 3))
        for i, v in enumerate(p):
            at, _, f, _ = flat.find_nearest(v)
            a, b, c = P[T[f]]
            v0, v1, v2 = b - a, c - a, np.array(at) - a
            d00, d01, d11, d20, d21 = v0 @ v0, v0 @ v1, v1 @ v1, v2 @ v0, v2 @ v1
            k = max(1e-18, d00 * d11 - d01 * d01)
            y, w = (d11 * d20 - d01 * d21) / k, (d00 * d21 - d01 * d20) / k
            idx[i], bary[i] = f, (1 - y - w, y, w)
        x = np.einsum("ij,ijk->ik", bary, X[T[idx]])
        n = np.einsum("ij,ijk->ik", bary, N[T[idx]])
        n /= np.maximum(1e-9, np.linalg.norm(n, axis=1, keepdims=True))
        shade = np.einsum("ij,ij->i", bary, C[T[idx]])
        pieces = []
        centre = p[t].mean(1)
        for name, take in parts_of(kind, centre):
            # points on the seam under an arm or between the legs belong to two places on the picture
            f, back = t[take], centre[take][:, 1] < 0
            key = f * 2 + back[:, None]
            used, f2 = np.unique(key, return_inverse=True)
            i = used // 2
            side = np.zeros((len(i), 3))
            side[:, 1] = np.where(used % 2, -1, 1)
            u, v = pattern(name, p[i], side)
            pieces.append(dict(p=p[i], x=x[i], n=n[i], t=f2.reshape(-1, 3), uv=cell(name, u, v), shade=shade[i]))
        out.append(pieces)
    return dict(slot=kind, bones=cloth.KIND[kind][2], lods=out)


def trim(field, bones, slot, hi, lo, a, b, h=0.0022):
    """Collar, cuffs, belt and neck: they follow the garment where it is held in place."""
    g = Grid(a, b, h)
    f = g.full(field(g))
    p, t = g.mesh(f)
    lods = []
    for want in (hi, lo):
        q, u = decimate(p, t, want) if want else (None, None)
        lods.append([dict(p=q, x=None, n=g.normals(f, q), t=u, uv=np.zeros((len(q), 2)), shade=np.ones(len(q)))] if want else [])
    return dict(slot=slot, bones=bones, lods=lods)


def collar(g):
    c = g.lin((0, 0.36, 0.93), (0, 0, 1.482))
    return smax(np.abs(cloth.jersey_shape(g) - 0.0015) - 0.0042, np.abs(c) - 0.012, 0.003)


def lining(g):
    """Seen when looking down the collar."""
    return smax(np.abs(g.lin((0, 0.36, 0.93), (0, 0, 1.472))) - 0.004, cloth.jersey_shape(g) + 0.003, 0.001)


def cuff(s):
    return lambda g: smax(np.abs(cloth.jersey_shape(g) - 0.0005) - 0.0026, np.abs(g.X * s - 0.693) - 0.0135, 0.0015)


def belt(g):
    z = g.Z - 0.986
    return smax(np.abs(cloth.pants_shape(g) - 0.001) - 0.0032 + 0.0012 * step(0.004, 0.002, np.abs(np.abs(z) - 0.009)), np.abs(z) - 0.0165, 0.002)


def buckle(g):
    s = np.abs(cloth.pants_shape(g) - 0.004) - 0.0042 - 0.002 * step(0.012, 0.008, np.abs(g.X))
    return smax(smax(s, gear.rbox(g.X, g.Z - 0.986, 0.03, 0.014, 0.005), 0.002), -g.Y, 0.001)


def neck(g):
    return smax(g.tower(2, [(1.4, 0, -0.01, 0.1, 0.1), (1.445, 0, -0.01, 0.092, 0.092), (1.475, 0, -0.01, 0.076, 0.078), (1.52, 0, 0.0, 0.062, 0.066), (1.62, 0, 0.012, 0.062, 0.068)], 2.1), 1.41 - g.Z, 0.002)


NECK = ("chest", "head")
soft = [
    trim(collar, cloth.TORSO_BONES, "jersey2", 480, 110, (-0.13, -0.13, 1.41), (0.13, 0.13, 1.54)),
    trim(lining, cloth.TORSO_BONES, "goggle", 90, 40, (-0.13, -0.13, 1.41), (0.13, 0.13, 1.54), 0.004),
    trim(cuff(1), cloth.TORSO_BONES, "jersey2", 170, 40, (0.66, -0.07, 1.35), (0.72, 0.07, 1.49)),
    trim(cuff(-1), cloth.TORSO_BONES, "jersey2", 170, 40, (-0.72, -0.07, 1.35), (-0.66, 0.07, 1.49)),
    trim(belt, cloth.LEG_BONES, "goggle", 460, 110, (-0.2, -0.17, 0.96), (0.2, 0.17, 1.03)),
    trim(buckle, cloth.LEG_BONES, "helmet2", 140, 0, (-0.05, 0.05, 0.96), (0.05, 0.17, 1.03), 0.0015),
    trim(neck, NECK, "goggle", 300, 110, (-0.12, -0.13, 1.38), (0.12, 0.12, 1.64), 0.005),
]
for kind, r in runs:
    if r.wait():
        raise SystemExit(f"{kind} failed")
say("parts ready")
sculpted = []
for kind in gear.KIND:
    with open(os.path.join(OUT, f"gear_{kind}.pickle"), "rb") as f:
        sculpted += pickle.load(f)
soft += [dress("jersey", 5200, 950), dress("pants", 3900, 750)]

# ------------------------------------------------------------------------ assembly
SLOTS = []


def gather(level):
    """All pieces of one level as arrays: rest points, posed points, rest normals, triangles, uv, shade, weights, slots."""
    rows = []
    base = 0

    def push(x, n, t, uv, shade, w, slot):
        nonlocal base
        if slot not in SLOTS:
            SLOTS.append(slot)
        rest, rn = unskin(x, w, RIDE, n)
        rows.append((rest, x, rn, t + base, uv, shade, w, np.full(len(t), SLOTS.index(slot))))
        base += len(x)

    def turn(n, w):
        m = np.einsum("bij,vb,vj->vi", RIDE[:, :, :3], w, n, optimize=True)
        return m / np.maximum(1e-9, np.linalg.norm(m, axis=1, keepdims=True))

    for e in sculpted:
        if e["lods"][level]:
            p, t, n = e["lods"][level]
            w = rigid(len(p), e["bone"])
            kind = e.get("uv")
            push(skin(p, w, RIDE), turn(n, w), t, uv_gear(e, p) if kind else np.zeros((len(p), 2)), np.ones(len(p)), w, kind or e["slot"])
    for e in soft:
        for a in e["lods"][level]:
            p = a["p"]
            if e["bones"] is NECK:
                w = np.zeros((len(p), len(NAMES)))
                k = step(1.46, 1.58, p[:, 2])
                w[:, NAMES.index("chest")], w[:, NAMES.index("head")] = 1 - k, k
            else:
                w = cloth.hang(p, e["bones"])
            trimmed = a["x"] is None
            push(skin(p, w, RIDE) if trimmed else a["x"], turn(a["n"], w) if trimmed else a["n"], a["t"], a["uv"], a["shade"], w, e["slot"])
    return [np.concatenate(a) for a in zip(*rows)]


def build(name, level):
    P, X, N, T, U, S, W, M = gather(level)
    me = to_mesh(name, X, T)
    for s in SLOTS:
        me.materials.append(material(s, "2a2d33", 0.7, 0) if s in ("strap", "peak") else material(s))
    me.polygons.foreach_set("material_index", M.astype(np.int32))
    me.polygons.foreach_set("use_smooth", np.ones(len(T), bool))
    me.uv_layers.new(name="UVMap").data.foreach_set("uv", U[T.ravel()].astype(np.float32).ravel())
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    # shading is baked in the riding pose, where the folds and limbs really cast it
    bake_ao([ob], samples=48 if level == 0 else 32, distance=0.16, lo=0.3)
    data = me.color_attributes[0].data
    c = np.empty(len(X) * 4, np.float32)
    data.foreach_get("color", c)
    c = c.reshape(-1, 4)
    c[:, :3] = np.clip(c[:, :3] * S[:, None], 0, 1)
    data.foreach_set("color", c.ravel())
    me.vertices.foreach_set("co", P.astype(np.float32).ravel())
    me.normals_split_custom_set_from_vertices([tuple(n) for n in N])
    me.update()
    for j, n in enumerate(NAMES):
        vg = ob.vertex_groups.new(name=n)
        for i in np.flatnonzero(W[:, j] > 0.004):
            vg.add([int(i)], float(W[i, j]), "REPLACE")
    return ob


arm = bpy.data.armatures.new("rig")
rig = bpy.data.objects.new("rig", arm)
bpy.context.scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="EDIT")
for bone, (a, b) in BONES.items():
    e = arm.edit_bones.new(bone)
    e.head, e.tail = a, b
bpy.ops.object.mode_set(mode="OBJECT")
for level, name in enumerate(("rider", "rider_lod")):
    ob = build(name, level)
    ob.parent = rig
    ob.modifiers.new("arm", "ARMATURE").object = rig
    say(name, len(ob.data.polygons), "triangles", len(ob.data.vertices), "points")
    export(name, [rig, ob], skins=True)
