"""Trackside furniture and the pit. Printed sides face -y, toward the track."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *  # noqa: E402,F403

from mathutils.bvhtree import BVHTree  # noqa: E402

reset()

# ------------------------------------------------------------------ trackside
# straw bale: bulging between its twine, corners worn, loose stalks sticking out
b = box((0, 0, 0.24), (1.12, 0.5, 0.46))
bmesh.ops.subdivide_edges(b, edges=b.edges, cuts=9, use_grid_fill=True)
for v in b.verts:
    x, y, z = v.co.x / 0.56, v.co.y / 0.25, (v.co.z - 0.24) / 0.23
    k = 1 - 0.07 * (abs(x) ** 6 * abs(y) ** 6 + abs(y) ** 6 * abs(z) ** 6 + abs(x) ** 6 * abs(z) ** 6)
    pinch = 1 - 0.09 * sum(math.exp(-(((v.co.x - t) / 0.045) ** 2)) for t in (-0.27, 0.27))
    v.co = V((v.co.x * k, v.co.y * k * pinch, 0.24 + (v.co.z - 0.24) * k * pinch))
    v.co += V((noise.noise(v.co * 6), noise.noise(v.co * 6 + V((4, 0, 0))), noise.noise(v.co * 6 + V((0, 7, 0))))) * 0.016 + V((noise.noise(v.co * 19), noise.noise(v.co * 19 + V((4, 0, 0))), noise.noise(v.co * 19 + V((0, 7, 0))))) * 0.01
hull = BVHTree.FromBMesh(b)
A("straw", b, sharp=50)
for x in (-0.27, 0.27):  # twine pulled tight round the bale
    loop = []
    for k in range(28):
        a = math.tau * k / 28
        d = V((0, math.cos(a), math.sin(a)))
        hit = hull.ray_cast(V((x, 0, 0.24)) + d, -d)[0] or V((x, 0, 0.24)) + d * 0.2
        loop.append(hit + d * 0.004)
    A("orange", tube(loop, 0.0065, 4, closed=True))
R = rng(4)
for i in range(46):
    f = R.choice((0, 0, 1, 2, 2))
    p = V((R.uniform(-0.54, 0.54), R.choice((-0.245, 0.245)), R.uniform(0.04, 0.44))) if f == 0 else V((R.choice((-0.55, 0.55)), R.uniform(-0.22, 0.22), R.uniform(0.04, 0.44))) if f == 1 else V((R.uniform(-0.52, 0.52), R.uniform(-0.22, 0.22), 0.462))
    n = V(((0, p.y, 0), (p.x, 0, 0), (0, 0, 1))[f]).normalized()
    d = (n * R.uniform(0.25, 0.9) + V((R.gauss(0, 1), R.gauss(0, 1), R.gauss(-0.1, 0.6)))).normalized()
    A("straw", cyl(p - n * 0.02, p + d * R.uniform(0.05, 0.13), 0.0035, 0.002, 3), sharp=180)
end("haybale", 0.2)

for i in range(4):
    tire(0.32, 0.185, "z", (0.018 * math.sin(i * 9), 0.018 * math.cos(i * 5), 0.093 + i * 0.184), 16, 0.045, 0.54, "tire" if i != 2 else "wtire")
for a in (0.4, 2.5, 4.6):
    bar((0.15 * math.cos(a), 0.15 * math.sin(a), 0.0), (0.15 * math.cos(a), 0.15 * math.sin(a), 0.74), 0.01, "yellow", 4)
end("tires", 0.16)

# foam block in a printed cover, with a seam and a carry strap
A("vinyl", loft([[V((x, y, z)) for x, y in ((-0.62 * k, -0.3 * k), (0.62 * k, -0.3 * k), (0.62 * k, 0.3 * k), (-0.62 * k, 0.3 * k))] for z, k in ((0, 0.985), (0.06, 1.0), (0.34, 0.87), (0.48, 0.68), (0.5, 0.64))]), bevel=0.045, bevel_seg=3,
  uv=lambda p: (0.5 + p.x / 1.3 * (1 if p.y < 0 else -1), p.z / 0.52))
A("black", tube([(-0.624, -0.304, 0.055), (0.624, -0.304, 0.055), (0.624, 0.304, 0.055), (-0.624, 0.304, 0.055)], 0.008, 5, closed=True))
for s in (-1, 1):
    A("black", tube([(s * 0.585, -0.09, 0.2), (s * 0.615, -0.05, 0.215), (s * 0.615, 0.05, 0.215), (s * 0.585, 0.09, 0.2)], 0.011, 5, 3))
end("tuffblock", 0)

A("white", cyl((0, 0, -0.1), (0, 0, 1.0), 0.02, 0.016, 7))
A("orange", box((0, 0.0, 0.84), (0.012, 0.2, 0.17), taper=0.9, taper_axis=1))
A("orange", cyl((0, 0, 0.99), (0, 0, 1.03), 0.022, 0.012, 7))
end("stake", 0)

# printed banner laced to a pipe frame
for x in (-1.5, 1.5):
    bar((x, 0, -0.2), (x, 0, 1.08), 0.026, "steel", 8)
    A("black", cyl((x, 0, 1.08), (x, 0, 1.1), 0.03, seg=8))
    bar((x, 0.0, 0.7), (x, 0.52, -0.05), 0.016, "steel", 6)
for z in (0.09, 1.03):
    bar((-1.5, 0, z), (1.5, 0, z), 0.015, "steel", 6)
sheet([[V((-1.44 + 0.24 * i, -0.012 + 0.03 * math.sin(i * 1.05) * math.sin(math.pi * j / 4) - 0.014 * math.sin(i * 2.3 + j), 0.15 + 0.205 * j)) for j in range(5)] for i in range(13)], lambda p: ((p.x + 1.44) / 2.88, (p.z - 0.15) / 0.82))
for i in range(7):
    for z0, z1 in ((0.15, 0.09), (0.97, 1.03)):
        bar((-1.41 + i * 0.47, -0.016, z0), (-1.41 + i * 0.47, 0, z1), 0.005, "white", 4)
end("banner", 0)

bar((0, 0, -0.1), (0, 0, 3.55), 0.02, "dsteel", 8)
A("dsteel", tube([(0, 0, 3.5), (0.05, 0, 3.68), (0.2, 0, 3.72), (0.36, 0, 3.6)], 0.013, 6, 3))
A("black", cyl((0, 0, -0.05), (0, 0, 0.16), 0.042, seg=8))
rows = []
for i in range(13):
    t = i / 12
    w = 0.72 * (0.55 + 0.45 * math.sin(math.pi * (0.18 + 0.75 * t)))
    rows.append([V((0.02 + w * u, 0.035 * math.sin(t * 9 + u * 3) * u, 0.75 + 2.8 * t - 0.12 * u * (1 - t))) for u in (0, 0.25, 0.5, 0.75, 1)])
sheet(rows, lambda p: (min(1, p.x / 0.75), (p.z - 0.7) / 2.9), solid=0)
end("flag", 0)

# start gate: drop bars on a common pan, 1 m per lane
A("dsteel", box((0, 0.25, 0.03), (14.6, 0.7, 0.06)), bevel=0.01)
for i in range(15):
    A("yellow", box((-7.2 + i * 1.03, 0.25, 0.066), (0.06, 0.66, 0.012)))
bar((-7.3, 0.52, 0.09), (7.3, 0.52, 0.09), 0.02, "steel", 6)
end("gate_base", 0)
A("steel", box((0, 0, 0.28), (0.92, 0.035, 0.05)), bevel=0.01)
A("steel", box((0, 0, 0.04), (0.92, 0.03, 0.03)), bevel=0.006)
for x in (-0.44, -0.33, 0.33, 0.44):
    A("steel", box((x, 0, 0.15), (0.03, 0.03, 0.3)), bevel=0.005)
A("vinyl", box((0, -0.022, 0.17), (0.56, 0.01, 0.2)), uv=lambda p: ((p.x + 0.28) / 0.56, (p.z - 0.07) / 0.2))
end("gate_bar", 0)

# pop-up canopy: sagging top, printed valance, scissor frame, camp chairs outside
for x in (-1.45, 1.45):
    for y in (-1.45, 1.45):
        A("white", box((x, y, 1.0), (0.045, 0.045, 2.0)), bevel=0.006, bevel_seg=1)
        A("dsteel", box((x, y, 0.02), (0.14, 0.14, 0.03)), bevel=0.01)
        A("mat", lathe([(0, 0), (0.13, 0), (0.14, 0.06), (0.13, 0.12), (0, 0.13)], (x * 1.07, y * 1.07, 0.03), 12, "z"))
for a in range(4):
    r = Matrix.Rotation(a * math.pi / 2, 3, "Z")
    for k in range(3):
        x0, x1 = -1.45 + k * 0.967, -0.483 + k * 0.967
        bar(r @ V((x0, -1.45, 1.62)), r @ V((x1, -1.45, 1.88)), 0.013, "white", 5)
        bar(r @ V((x0, -1.45, 1.88)), r @ V((x1, -1.45, 1.62)), 0.013, "white", 5)

    def val(p, r=r):
        q = r.inverted() @ p
        return 0.5 + q.x / 3.2, (p.z - 1.9) / 1.1

    sheet([[r @ V((-1.55 + 3.1 * i / 12, -1.56 - 0.012 * math.sin(i * 1.7), z if j else 1.9 + 0.022 * abs(math.sin(i * math.pi / 2)))) for j, z in ((0, 0), (1, 2.16))] for i in range(13)], val, solid=0.008)
    top = []
    for j in range(7):
        t = j / 6
        w = 1.56 * (1 - t) + 0.02
        z = 2.16 + 0.62 * t ** 0.9 - 0.05 * math.sin(math.pi * t)
        top.append([r @ V((w * u, -w - 0.0, z - 0.045 * (1 - u * u) * math.sin(math.pi * min(1, t + 0.12)))) for u in (-1, -0.6, -0.2, 0.2, 0.6, 1)])
    sheet(top, lambda p: (0.5 + p.x / 3.4, 0.45 + (p.z - 2.16) / 1.4), solid=0.01)
bar((0, 0, 1.95), (0, 0, 2.75), 0.02, "white", 6)
for x, y, turn in ((1.95, -0.75, 0.5), (2.05, 0.35, 0.15)):  # folding chairs
    with place(x, y, 0, turn):
        for s in (-1, 1):
            bar((s * 0.25, -0.22, 0), (s * 0.25, 0.22, 0.42), 0.011, "dsteel", 5)
            bar((s * 0.25, 0.22, 0), (s * 0.25, -0.22, 0.42), 0.011, "dsteel", 5)
            bar((s * 0.25, 0.2, 0.4), (s * 0.25, 0.34, 0.95), 0.011, "dsteel", 5)
            A("black", box((s * 0.27, 0.0, 0.64), (0.07, 0.42, 0.02)), bevel=0.006)
        A("cloth", grid([[V((x2, y2, 0.42 - 0.05 * (1 - (x2 / 0.25) ** 2))) for x2 in (-0.25, -0.1, 0.1, 0.25)] for y2 in (-0.22, 0.0, 0.22)]), solid=0.012, sharp=80)
        A("cloth", grid([[V((x2, 0.23 + 0.13 * t + 0.05 * (1 - (x2 / 0.25) ** 2), 0.5 + 0.44 * t)) for x2 in (-0.25, -0.1, 0.1, 0.25)] for t in (0, 0.5, 1)]), solid=0.012, sharp=80)
A("blue", box((1.9, -1.55, 0.18), (0.55, 0.36, 0.32)), bevel=0.03)
A("white", box((1.9, -1.55, 0.37), (0.57, 0.38, 0.07)), bevel=0.02)
end("canopy", 0.3)

# hoarding on posts, braced from behind
for x in (-1.8, 1.8):
    beam((x, 0, -0.6), (x, 0, 3.62), 0.16, 0.16, "dwood", 0.015)
    beam((x, 0.02, 2.5), (x, 1.5, -0.3), 0.1, 0.1, "dwood", 0.01)
for z in (1.75, 2.5, 3.25):
    beam((-2.4, -0.02, z), (2.4, -0.02, z), 0.06, 0.11, "dwood", 0.008)
sheet([[V((-2.4 + 1.2 * i, -0.1, 1.5 + 1.0 * j)) for j in range(3)] for i in range(5)], lambda p: ((p.x + 2.4) / 4.8, (p.z - 1.5) / 2), solid=0.05)
for z in (1.48, 3.52):
    beam((-2.47, -0.11, z), (2.47, -0.11, z), 0.09, 0.07, "lwood", 0.01)
for x in (-2.44, 2.44):
    beam((x, -0.11, 1.45), (x, -0.11, 3.55), 0.09, 0.07, "lwood", 0.01)
end("board", 0)

# corner arrows: a stiff panel on two posts, braced behind
for x in (-0.72, 0.72):
    bar((x, 0.03, -2.0), (x, 0.03, 1.36), 0.03, "white", 8)  # deep enough to stand behind a bank
    A("black", cyl((x, 0.03, 1.36), (x, 0.03, 1.385), 0.034, seg=8))
    bar((x, 0.03, 0.95), (x, 0.8, -2.0), 0.018, "steel", 6)
A("black", box((0, -0.004, 0.94), (2.06, 0.02, 0.8)), bevel=0.012)
sheet([[V((-1.0 + 0.5 * i, -0.018, 0.565 + 0.25 * j)) for j in range(4)] for i in range(5)], lambda p: ((p.x + 1.0) / 2.0, (p.z - 0.565) / 0.75), solid=0)
for x in (-0.72, 0.72):
    for z in (0.62, 1.26):
        A("steel", cyl((x, -0.03, z), (x, -0.015, z), 0.018, seg=8))
end("arrow", 0)

A("orange", box((0, 0, 0.018), (0.38, 0.38, 0.036)), bevel=0.012)
A("orange", lathe([(0.15, 0.03), (0.135, 0.05), (0.03, 0.55), (0.024, 0.565), (0.0, 0.565)], (0, 0, 0), 18, "z"))
for z0, z1 in ((0.2, 0.33), (0.4, 0.47)):
    A("canvas", lathe([(0.1375 - (z0 - 0.05) * 0.21, z0), (0.1375 - (z1 - 0.05) * 0.21, z1)], (0, 0, 0), 18, "z"), solid=0.003)
end("cone", 0)

# steel drum: rolled hoops, a dent, bungs in the lid
b = lathe([(0, 0.02), (0.27, 0.02), (0.292, 0.0), (0.297, 0.02), (0.288, 0.04), (0.288, 0.27), (0.299, 0.285), (0.299, 0.3), (0.288, 0.315), (0.288, 0.56), (0.299, 0.575), (0.299, 0.59), (0.288, 0.605), (0.288, 0.85), (0.297, 0.87), (0.292, 0.89), (0.272, 0.875), (0, 0.872)], (0, 0, 0), 28, "z")
for v in b.verts:
    d = v.co - V((0.27, 0.08, 0.44))
    v.co -= V((0.27, 0.08, 0)).normalized() * 0.045 * math.exp(-(d.length / 0.13) ** 2)
A("tint", b)
for x, y, r in ((0.17, 0.0, 0.035), (-0.18, 0.05, 0.022)):
    A("steel", cyl((x, y, 0.868), (x, y, 0.888), r, seg=10))
end("barrel", 0)

# ------------------------------------------------------------------------ pit
A("dsteel", box((0, 0, 0.012), (0.62, 0.5, 0.024)), bevel=0.005)
for s in (-1, 1):
    A("red", tube([(s * 0.24, -0.2, 0.02), (s * 0.13, 0, 0.225), (s * 0.24, 0.2, 0.02)], 0.018, 8))
    A("red", tube([(s * 0.24, -0.2, 0.02), (s * 0.26, 0, 0.02), (s * 0.24, 0.2, 0.02)], 0.014, 8))
A("red", box((0, 0, 0.225), (0.34, 0.3, 0.02)), bevel=0.005)
A("mat", box((0, 0, 0.24), (0.3, 0.26, 0.014)), bevel=0.004)
end("bike_stand", 0)
A("toolred", box((0, 0, 0.62), (1.5, 0.55, 1.05)), bevel=0.02)
A("steel", box((0, 0, 1.17), (1.56, 0.6, 0.04)), bevel=0.01)
for r in range(5):
    for c in (-1, 1):
        A("toolred", box((c * 0.365, -0.285, 0.24 + r * 0.19), (0.7, 0.02, 0.17)), bevel=0.008)
        A("steel", box((c * 0.365, -0.305, 0.295 + r * 0.19), (0.62, 0.02, 0.018)))
for x in (-0.6, 0.6):
    for y in (-0.2, 0.2):
        A("tire", cyl((x - 0.02, y, 0.05), (x + 0.02, y, 0.05), 0.05, seg=10))
A("yellow", box((-0.45, 0, 1.28), (0.34, 0.2, 0.17)), bevel=0.02)
A("black", cyl((0.1, 0.05, 1.19), (0.1, 0.05, 1.42), 0.045, seg=12))
A("blue", cyl((0.26, 0.0, 1.19), (0.26, 0.0, 1.36), 0.04, seg=12))
A("steel", tube([(0.42, -0.12, 1.2), (0.65, 0.05, 1.2)], 0.012, 6))
tire(0.34, 0.12, "x", (0.86, 0.1, 0.34), 18, 0.06, 0.74)
end("toolchest", 0)
A("red", box((0, 0, 0.21), (0.32, 0.18, 0.4)), bevel=0.03)
for s in (-1, 1):
    A("red", box((0, s * 0.092, 0.2), (0.2, 0.012, 0.24)), bevel=0.005)
    for a in (-1, 1):
        A("red", box((0, s * 0.099, 0.2), (0.28, 0.008, 0.02), Matrix.Rotation(a * 0.88, 3, "Y")))
A("red", tube([(-0.09, 0, 0.42), (-0.07, 0, 0.47), (0.05, 0, 0.47), (0.07, 0, 0.42)], 0.014, 6))
A("yellow", cyl((0.11, 0, 0.4), (0.16, 0, 0.47), 0.025, seg=10))
end("jerrycan", 0)

lods = ship("props")
if preview_wanted():
    x = 0.0
    for o in DONE:
        o.location = (x + o.dimensions.x / 2, 0, 0)
        x += o.dimensions.x + 0.7
    for o in lods:
        o.location = (0, -400, 0)
    render("props", (x / 2, -20, 5), (x / 2, 0, 1.0), 34, (1800, 420), samples=24)
