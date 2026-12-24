"""Trackside furniture, buildings, machinery, spectators and the pit."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *  # noqa: E402,F403

reset()
K = Kit()
COL = {
    "white": ("eceae2", 0.6, 0), "red": ("d8352b", 0.5, 0), "blue": ("2360c4", 0.5, 0), "yellow": ("f2b31c", 0.5, 0), "black": ("1c1e22", 0.7, 0),
    "steel": ("9a9fa5", 0.45, 0.8), "dsteel": ("565b61", 0.55, 0.7), "rust": ("8a4f2e", 0.85, 0.2), "wood": ("9b7148", 0.9, 0), "dwood": ("5f432d", 0.92, 0),
    "lwood": ("c39a67", 0.9, 0), "straw": ("cfa650", 0.95, 0), "tire": ("222222", 0.95, 0), "glass": ("1d2b36", 0.08, 0.2), "cat": ("e8a317", 0.55, 0.1),
    "concrete": ("a9a59b", 0.95, 0), "shirt": ("ffffff", 0.9, 0), "skin": ("c08a66", 0.8, 0), "denim": ("35506e", 0.92, 0), "khaki": ("8f8262", 0.92, 0), "hair": ("2e2119", 0.95, 0),
    "canvas": ("f2efe6", 0.85, 0), "roof": ("4a5b50", 0.8, 0.1), "tin": ("8e9498", 0.6, 0.5), "orange": ("f0641e", 0.6, 0), "green": ("3c7a4a", 0.7, 0), "lamp": ("fff3cf", 0.3, 0),
    "toolred": ("b9271f", 0.3, 0.2), "mat": ("33373d", 0.95, 0), "vinyl": ("ffffff", 0.45, 0),
}
DONE = []


def M(n):
    c, r, m = COL[n]
    return material("p_" + n, c, r, m, emissive="fff0c8" if n == "lamp" else None)


def A(mat, bm, **kw):
    kw.setdefault("sharp", 40)
    K.add("w", M(mat) if isinstance(mat, str) else mat, bm, **kw)


def end(name):
    DONE.append(K.join("w", name))


def bar(p0, p1, r=0.03, mat="steel", seg=6):
    A(mat, cyl(p0, p1, r, seg=seg))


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


def sheet(name, rows, uv, mat="vinyl", solid=0.02):
    A(mat, grid(rows), solid=solid, uv=uv)


def vwheel(c, r, w, axis="x", hub="dsteel"):
    A("tire", lathe([(r * 0.55, -w / 2), (r * 0.9, -w / 2), (r, -w * 0.36), (r, w * 0.36), (r * 0.9, w / 2), (r * 0.55, w / 2)], c, 22, axis), sharp=30)
    A(hub, lathe([(0, -w * 0.28), (r * 0.3, -w * 0.3), (r * 0.56, -w * 0.42), (r * 0.56, w * 0.42), (r * 0.3, w * 0.3), (0, w * 0.28)], c, 18, axis))


# ------------------------------------------------------------------ trackside
b = box((0, 0, 0.24), (1.15, 0.52, 0.48))
bmesh.ops.subdivide_edges(b, edges=b.edges, cuts=7, use_grid_fill=True)
for v in b.verts:
    v.co += V((noise.noise(v.co * 9), noise.noise(v.co * 9 + V((4, 0, 0))), noise.noise(v.co * 9 + V((0, 7, 0))))) * 0.035
A("straw", b, sharp=25)
for x in (-0.3, 0.3):
    A("orange", tube([(x, -0.27, 0.0), (x, -0.275, 0.485), (x, 0.275, 0.485), (x, 0.27, 0.0)], 0.007, 4))
end("haybale")

for i in range(4):
    A("tire" if i != 2 else "white", lathe([(0.17, -0.085), (0.27, -0.09), (0.315, -0.05), (0.32, 0), (0.315, 0.05), (0.27, 0.09), (0.17, 0.085)], (0.015 * math.sin(i * 9), 0.015 * math.cos(i * 5), 0.09 + i * 0.178), 20, "z"), sharp=30)
end("tires")

A("vinyl", loft([[V((x, y, z)) for x, y in ((-0.62 * k, -0.3 * k), (0.62 * k, -0.3 * k), (0.62 * k, 0.3 * k), (-0.62 * k, 0.3 * k))] for z, k in ((0, 1), (0.36, 0.86), (0.5, 0.66))]), bevel=0.05, bevel_seg=3,
  uv=lambda p: (0.5 + p.x / 1.3 * (1 if p.y < 0 else -1), p.z / 0.52))
end("tuffblock")

A("white", cyl((0, 0, -0.1), (0, 0, 1.0), 0.022, 0.018, 8))
A("orange", box((0, 0.0, 0.84), (0.012, 0.2, 0.17), taper=0.9, taper_axis=1))
end("stake")

for x in (-1.5, 1.5):
    bar((x, 0, -0.2), (x, 0, 1.05), 0.028, "dsteel", 8)
sheet("b", [[V((-1.5 + 0.5 * i, 0.035 * math.sin(i * 1.9), 0.12 + 0.44 * j)) for j in range(3)] for i in range(7)], lambda p: ((p.x + 1.5) / 3, (p.z - 0.12) / 0.88))
end("banner")

bar((0, 0, -0.1), (0, 0, 3.6), 0.022, "dsteel", 8)
rows = []
for i in range(9):
    t = i / 8
    w = 0.72 * (0.55 + 0.45 * math.sin(math.pi * (0.18 + 0.75 * t)))
    rows.append([V((0.02 + w * u, 0, 0.75 + 2.8 * t - 0.12 * u * (1 - t))) for u in (0, 0.33, 0.66, 1)])
sheet("f", rows, lambda p: (min(1, p.x / 0.75), (p.z - 0.7) / 2.9), solid=0)
end("flag")

# start gate: fourteen drop bars on a common pan, 1 m per lane
A("dsteel", box((0, 0.25, 0.03), (14.6, 0.7, 0.06)), bevel=0.01)
end("gate_base")
A("steel", box((0, 0, 0.28), (0.92, 0.035, 0.05)), bevel=0.01)
for x in (-0.44, -0.15, 0.15, 0.44):
    A("steel", box((x, 0, 0.15), (0.03, 0.03, 0.3)))
A("vinyl", box((0, -0.022, 0.17), (0.56, 0.01, 0.2)), uv=lambda p: ((p.x + 0.28) / 0.56, (p.z - 0.07) / 0.2))
end("gate_bar")

# finish gantry: twin truss legs, header board and lights
for s in (-1, 1):
    truss((s * 9.2, 0, 0), (s * 9.2, 0, 7.2), 0.6, 0.045)
    A("concrete", box((s * 9.2, 0, 0.12), (1.7, 1.7, 0.5)), bevel=0.05)
    bar((s * 9.2, 0, 4.2), (s * 11.4, 2.4, 0), 0.03)
    bar((s * 9.2, 0, 4.2), (s * 11.4, -2.4, 0), 0.03)
truss((-9.6, 0, 6.9), (9.6, 0, 6.9), 0.6, 0.045)
for f in (-1, 1):
    sheet("h", [[V((-7.8 + 1.3 * i, 0.38 * f, 5.35 + 1.2 * j)) for j in range(3)] for i in range(13)], lambda p, f=f: (0.5 - f * p.x / 15.6, (p.z - 5.35) / 2.4), solid=0.03)
for i in range(6):
    x = -7.5 + i * 3
    A("black", box((x, -0.1, 7.95), (0.7, 0.35, 0.45)), bevel=0.03)
    A("lamp", box((x, -0.29, 7.95), (0.58, 0.02, 0.33)))
end("gantry")

# inflatable checkpoint arch (tinted per use)
pts = [(-8.2, 0, 0), (-8.2, 0, 3.6), (-7.0, 0, 5.4), (-4.5, 0, 6.0), (4.5, 0, 6.0), (7.0, 0, 5.4), (8.2, 0, 3.6), (8.2, 0, 0)]
A("vinyl", tube(pts, 0.55, 14, 4), uv=lambda p: ((p.x + 8.4) / 16.8, 0.5 + p.y))
for s in (-1, 1):
    for y in (-1.6, 1.6):
        bar((s * 8.2, 0, 3.2), (s * 9.4, y, 0), 0.012, "white", 4)
end("arch")

truss((0, 0, 0), (0, 0, 13), 0.7, 0.04, 16)
A("concrete", box((0, 0, 0.2), (2, 2, 0.7)), bevel=0.08)
A("dsteel", box((0, 0.05, 13.2), (3.4, 0.3, 0.25)), bevel=0.02)
for i in range(4):
    for j in range(2):
        A("black", box((-1.25 + i * 0.83, -0.12, 12.85 + j * 0.75), (0.68, 0.3, 0.6)), bevel=0.05)
        A("lamp", box((-1.25 + i * 0.83, -0.28, 12.85 + j * 0.75), (0.56, 0.02, 0.48)))
end("light_tower")

# grandstand with a tin roof
for i in range(8):
    y, z = i * 0.85, 0.55 + i * 0.48
    A("lwood", box((0, y, z), (16, 0.42, 0.07)), bevel=0.01)
    A("tin", box((0, y + 0.4, z - 0.24), (16, 0.42, 0.05)))
for x in range(-8, 9, 4):
    bar((x, 0, 0), (x, 6.4, 3.8), 0.07, "dsteel", 6)
    bar((x, 6.4, 0), (x, 6.4, 7.8), 0.08, "dsteel", 8)
    bar((x, 3, 0), (x, 3, 2.1), 0.06, "dsteel", 6)
    bar((x, 6.4, 7.8), (x, -0.4, 6.9), 0.07, "dsteel", 6)
    bar((x, 6.4, 5.6), (x, 3, 7.3), 0.05, "dsteel", 6)
A("roof", box((0, 3.0, 7.45), (17, 7.6, 0.09), Matrix.Rotation(0.131, 3, "X")))
sheet("s", [[V((-8.5 + 1.7 * i, -0.86, 6.3 + 0.75 * j)) for j in range(2)] for i in range(11)], lambda p: ((p.x + 8.5) / 17, (p.z - 6.3) / 0.75))
for x in (-8, 8):
    for i in range(8):
        bar((x, i * 0.85, 0.5 + i * 0.48), (x, i * 0.85, 1.6 + i * 0.48), 0.025, "steel", 5)
    bar((x, 0, 1.6), (x, 5.95, 4.96), 0.025, "steel", 5)
end("grandstand")

# pop-up canopy
for x in (-1.45, 1.45):
    for y in (-1.45, 1.45):
        bar((x, y, 0), (x, y, 2.15), 0.028, "steel", 6)
A("vinyl", loft([[V((x * k, y * k, z)) for x, y in ((-1.55, -1.55), (0, -1.55), (1.55, -1.55), (1.55, 0), (1.55, 1.55), (0, 1.55), (-1.55, 1.55), (-1.55, 0))] for z, k in ((1.92, 1.0), (2.16, 1.0), (2.62, 0.5), (3.0, 0.05))]),
  uv=lambda p: (0.5 + p.x / 3.2, (p.z - 1.9) / 1.1), sharp=20)
end("canopy")

# box van
A("vinyl", box((0, -0.7, 1.75), (2.2, 4.4, 2.3)), bevel=0.05, uv=lambda p: ((p.y + 2.9) / 4.4 if p.x > 0 else 1 - (p.y + 2.9) / 4.4, (p.z - 0.6) / 2.3))
A("white", loft([[V((x, y, z)) for x, z in ((-w, 0.55), (w, 0.55), (w, h), (-w, h))] for y, w, h in ((1.5, 1.0, 2.1), (2.2, 1.0, 2.05), (2.75, 0.96, 1.25), (3.35, 0.9, 1.12), (3.45, 0.86, 0.9))]), bevel=0.06, bevel_seg=3)
A("glass", grid([[V((-0.86, 2.235, 2.0)), V((0.86, 2.235, 2.0))], [V((-0.88, 2.765, 1.3)), V((0.88, 2.765, 1.3))]]), solid=0.02)
for s in (-1, 1):
    A("glass", box((s * 1.0, 1.95, 1.62), (0.02, 0.75, 0.55)))
    A("black", box((s * 1.12, 2.35, 1.5), (0.12, 0.1, 0.24)), bevel=0.02)
    for y in (-2.0, 2.6):
        vwheel((s * 0.9, y, 0.38), 0.38, 0.26)
A("dsteel", box((0, 0, 0.5), (1.7, 5.6, 0.2)))
A("black", box((0, 3.45, 0.62), (1.85, 0.12, 0.2)), bevel=0.03)
end("van")

# scoring tower
for x in (-1.5, 1.5):
    for y in (-1.5, 1.5):
        bar((x, y, 0), (x, y, 7.4), 0.06, "dsteel", 6)
for z in (0.2, 2.6):
    for s in (-1, 1):
        bar((-1.5, 1.5 * s, z), (1.5, 1.5 * s, z + 2.3), 0.03, "steel", 5)
        bar((1.5 * s, -1.5, z), (1.5 * s, 1.5, z + 2.3), 0.03, "steel", 5)
A("lwood", box((0, 0, 5.0), (3.6, 3.6, 0.14)))
A("roof", box((0, 0, 7.5), (4.2, 4.2, 0.12)), bevel=0.02)
for s in (-1, 1):
    sheet("t", [[V((1.8 * s * (1 - i), -1.82, 5.05 + 0.95 * j)) for j in range(2)] for i in range(3)], lambda p: ((p.x + 1.8) / 3.6, (p.z - 5.05) / 0.95))
A("lwood", box((0, 1.8, 5.55), (3.6, 0.05, 1.0)))
for s in (-1, 1):
    A("lwood", box((1.8 * s, 0, 5.55), (0.05, 3.6, 1.0)))
for k in range(12):
    bar((-0.3, 1.9, 0.3 + k * 0.4), (0.3, 1.9, 0.3 + k * 0.4), 0.02, "steel", 5)
end("tower")

A("dwood", box((-1.8, 0, 1.5), (0.16, 0.16, 3.2)), bevel=0.01)
A("dwood", box((1.8, 0, 1.5), (0.16, 0.16, 3.2)), bevel=0.01)
sheet("b", [[V((-2.4 + 1.2 * i, -0.1, 1.5 + 1.0 * j)) for j in range(3)] for i in range(5)], lambda p: ((p.x + 2.4) / 4.8, (p.z - 1.5) / 2), solid=0.05)
end("board")

A("orange", lathe([(0.2, 0.0), (0.2, 0.03), (0.13, 0.04), (0.025, 0.5), (0.0, 0.5)], (0, 0, 0), 14, "z"))
A("white", lathe([(0.099, 0.2), (0.07, 0.32)], (0, 0, 0), 14, "z"), solid=0.004)
end("cone")

A("blue", lathe([(0, 0), (0.29, 0), (0.295, 0.03), (0.29, 0.3), (0.3, 0.31), (0.29, 0.32), (0.29, 0.58), (0.3, 0.59), (0.29, 0.6), (0.29, 0.87), (0.27, 0.89), (0, 0.87)], (0, 0, 0), 20, "z"))
end("barrel")

# -------------------------------------------------------------------- quarry
A("cat", loft([[V((x, y, z)) for x, z in ((-w, z0), (w, z0), (w, z1), (-w, z1))] for y, w, z0, z1 in ((-4.6, 2.5, 4.6, 5.6), (-3.2, 2.7, 3.0, 5.7), (0.6, 2.8, 2.7, 6.0), (1.6, 2.8, 4.6, 6.2))]), bevel=0.08)
A("cat", loft([[V((x, y, z)) for x, z in ((-2.8, 5.95), (2.8, 5.95), (2.8, 6.2), (-2.8, 6.2))] for y in (1.4, 4.4)]), bevel=0.04)
A("rust", ico((0, -1.4, 5.55), 1, 3, (2.3, 2.6, 0.8)))
A("cat", box((0, 3.2, 2.7), (3.6, 2.4, 1.7)), bevel=0.12)
A("dsteel", box((0, 4.46, 2.7), (2.4, 0.1, 1.3)), bevel=0.03)
A("white", box((-1.1, 2.7, 4.35), (1.7, 1.7, 1.7)), bevel=0.1)
A("glass", box((-1.1, 3.56, 4.5), (1.4, 0.06, 0.95)))
A("glass", box((-1.96, 2.7, 4.5), (0.06, 1.2, 0.95)))
A("dsteel", box((0, -0.2, 1.9), (1.8, 8.4, 0.7)), bevel=0.05)
for s in (-1, 1):
    vwheel((s * 2.2, 3.0, 1.35), 1.35, 1.0, hub="cat")
    vwheel((s * 2.3, -2.4, 1.35), 1.35, 1.0, hub="cat")
    vwheel((s * 1.2, -2.4, 1.35), 1.35, 0.9, hub="cat")
    for k in range(7):
        bar((s * 1.95, 4.5, 0.7 + k * 0.33), (s * 2.35, 4.5, 0.7 + k * 0.33), 0.03, "steel", 5)
    bar((s * 1.95, 4.5, 0.6), (s * 1.95, 4.5, 3.9), 0.03, "steel", 5)
bar((-2.6, 4.4, 4.4), (2.6, 4.4, 4.4), 0.035, "steel", 6)
end("haul_truck")

for s in (-1, 1):
    A("dsteel", loft([ellipse_ring((s * 1.35, y, 0.55), 0.3, h, 10, "y", 5) for y, h in ((-2.25, 0.25), (-2.0, 0.5), (2.0, 0.5), (2.25, 0.25))]), bevel=0.02)
    for k in range(17):
        A("black", box((s * 1.35, -2.05 + k * 0.256, 1.06), (0.68, 0.15, 0.06)))
A("dsteel", cyl((0, 0, 0.9), (0, 0, 1.35), 0.95, seg=20))
A("cat", box((0.1, -0.75, 2.05), (2.7, 3.4, 1.35)), bevel=0.14, bevel_seg=3)
A("dsteel", box((0.1, -2.42, 2.0), (2.5, 0.35, 1.1)), bevel=0.12)
A("cat", box((-0.85, 1.05, 2.5), (1.0, 1.6, 1.75)), bevel=0.09)
A("glass", box((-0.85, 1.87, 2.65), (0.84, 0.05, 1.2)))
A("glass", box((-1.36, 1.05, 2.7), (0.04, 1.2, 1.0)))
bs = [V((0.45, 0.9, 2.0)), V((0.45, 3.1, 4.9)), V((0.45, 5.6, 5.1))]
A("cat", loft([ellipse_ring(p, 0.24, h, 8, "y", 6) for p, h in ((bs[0], 0.42), (bs[0].lerp(bs[1], 0.55), 0.55), (bs[1], 0.5), (bs[1].lerp(bs[2], 0.6), 0.36), (bs[2], 0.24))]), bevel=0.04)
A("cat", loft([ellipse_ring(p, 0.19, h, 8, "z", 6) for p, h in ((V((0.45, 5.0, 5.75)), 0.3), (V((0.45, 5.5, 5.0)), 0.4), (V((0.45, 6.1, 3.2)), 0.26), (V((0.45, 6.35, 2.2)), 0.2))]), bevel=0.03)
A("dsteel", loft([[V((0.45 + x, y, z)) for x, y, z in ((-w, 6.5 + a, 2.3 - c), (w, 6.5 + a, 2.3 - c), (w, 5.7 + a, 2.0 - c), (-w, 5.7 + a, 2.0 - c))] for w, a, c in ((0.55, 0, 0), (0.62, -0.25, 0.75), (0.58, -0.85, 1.15))]), bevel=0.05)
for p, q in ((bs[0] + V((0, 0.5, 0.3)), bs[1] + V((0, -0.3, -0.9))), (bs[1] + V((0, 0.2, 0.7)), V((0.45, 5.0, 5.75))), (V((0.45, 5.75, 4.6)), V((0.45, 6.6, 2.5)))):
    bar(p, q, 0.07, "steel", 8)
    bar(p, p.lerp(q, 0.55), 0.12, "black", 8)
end("excavator")

# crusher plant with hopper, screens and a long conveyor
A("rust", loft([[V((x * k, y * k, z)) for x, y in ((-2.4, -2.4), (2.4, -2.4), (2.4, 2.4), (-2.4, 2.4))] for z, k in ((11, 1.0), (10.2, 1.0), (7.6, 0.5), (7.0, 0.42))]), bevel=0.05)
A("cat", box((0, 0, 5.6), (3.4, 3.4, 2.9)), bevel=0.08)
A("dsteel", box((0, 0, 4.05), (5.2, 5.2, 0.2)))
A("tin", box((1.2, -3.0, 5.3), (2.6, 1.6, 2.3)), bevel=0.03)
A("glass", box((1.2, -3.82, 5.6), (1.7, 0.05, 0.8)))
for x in (-2.3, 2.3):
    for y in (-2.3, 2.3):
        A("dsteel", box((x, y, 2), (0.28, 0.28, 4.2)))
for s in (-1, 1):
    bar((-2.3, 2.3 * s, 0.3), (2.3, 2.3 * s, 3.9), 0.06, "dsteel")
    bar((2.3 * s, -2.3, 3.9), (2.3 * s, 2.3, 0.3), 0.06, "dsteel")
    for z in (4.7, 5.2):
        bar((-2.6, 2.6 * s, z), (2.6, 2.6 * s, z), 0.03, "yellow", 5)
        bar((2.6 * s, -2.6, z), (2.6 * s, 2.6, z), 0.03, "yellow", 5)
A("tin", lathe([(0.9, 0), (0.9, 3.6), (0.25, 4.4), (0.25, 5.4)], (-3.6, 1.4, 5.2), 18, "z"))
bar((-3.6, 1.4, 0), (-3.6, 1.4, 5.4), 0.12, "dsteel", 8)
end("crusher")

L = 26
for s in (-1, 1):
    for z in (0, 0.9):
        bar((0.75 * s, 0, 1.2 + z), (0.75 * s, L, 9.6 + z), 0.055, "dsteel", 6)
    for i in range(14):
        t0, t1 = i / 14, (i + 1) / 14
        bar((0.75 * s, L * t0, 1.2 + 8.4 * t0 + (0.9 if i % 2 else 0)), (0.75 * s, L * t1, 1.2 + 8.4 * t1 + (0 if i % 2 else 0.9)), 0.035, "dsteel", 4)
A("black", box((0, L / 2, 6.35), (1.2, 27.3, 0.12), Matrix.Rotation(math.atan2(8.4, L), 3, "X")))
A("rust", loft([ellipse_ring((0, L * t, 6.45 - 4.2 + 8.4 * t), 0.42, 0.16, 8) for t in (0.02, 0.2, 0.5, 0.8, 0.98)]))
for t in (0.32, 0.62, 0.92):
    for s in (-1, 1):
        bar((1.6 * s, L * t, 0), (0.75 * s, L * t, 1.2 + 8.4 * t), 0.08, "dsteel", 6)
    bar((-1.5, L * t, 0.8), (1.0, L * t, 0.6 + 6 * t), 0.04, "dsteel", 5)
end("conveyor")

for x in (0, 5.2):
    A("tin", lathe([(2.2, 0), (2.2, 9.0), (0.4, 10.4), (0.4, 10.9), (0, 10.9)], (x, 0, 1.6), 28, "z"))
    for z in (3.2, 5.4, 7.6, 9.8):
        A("dsteel", lathe([(2.2, z - 0.05), (2.27, z - 0.05), (2.27, z + 0.05), (2.2, z + 0.05)], (x, 0, 0.6), 28, "z"))
    for k in range(6):
        a = math.tau * k / 6
        bar((x + 2 * math.cos(a), 2 * math.sin(a), 0), (x + 2 * math.cos(a), 2 * math.sin(a), 1.8), 0.11, "dsteel", 6)
A("dsteel", box((2.6, 0, 11.9), (6.4, 1.0, 0.1)))
for s in (-1, 1):
    bar((-0.6, 0.5 * s, 12.9), (5.8, 0.5 * s, 12.9), 0.03, "yellow", 5)
end("silos")

A("blue", box((0, 0, 1.45), (6, 2.4, 2.6)), bevel=0.03)
for i in range(19):
    A("blue", box((-2.85 + i * 0.317, -1.21, 1.45), (0.12, 0.05, 2.4)))
A("glass", box((-1.4, -1.25, 1.75), (1.3, 0.05, 0.8)))
A("white", box((1.6, -1.25, 1.25), (0.95, 0.06, 2.0)), bevel=0.01)
A("dwood", box((1.6, -1.75, 0.12), (1.4, 0.9, 0.16)))
end("office")

# ---------------------------------------------------------------------- pine
for i in range(11):
    z = 0.32 + i * 0.27
    for s in (-1, 1):
        A("dwood" if i % 3 else "wood", cyl((-3.6, 2.6 * s, z), (3.6, 2.6 * s, z), 0.145, seg=9))
        A("dwood" if i % 3 == 1 else "wood", cyl((3.3 * s, -2.9, z + 0.13), (3.3 * s, 2.9, z + 0.13), 0.145, seg=9))
for s in (-1, 1):
    A("roof", box((0, 1.75 * s, 4.25), (8.4, 4.3, 0.14), Matrix.Rotation(-0.62 * s, 3, "X")), bevel=0.02)
    A("dwood", plate([(-2.6, 3.2), (2.6, 3.2), (0, 5.05)], 0.12, "x", 3.3 * s))
A("dwood", box((0, -2.78, 1.3), (1.1, 0.1, 2.1)), bevel=0.02)
for x in (-2.1, 2.1):
    A("lwood", box((x, -2.76, 1.85), (1.25, 0.08, 1.05)))
    A("glass", box((x, -2.8, 1.85), (1.0, 0.08, 0.8)))
A("concrete", box((2.6, 1.6, 3.6), (0.9, 0.9, 4.4)), bevel=0.06)
A("lwood", box((0, -3.9, 0.3), (7.4, 2.2, 0.14)))
for x in (-3.5, -1.2, 1.2, 3.5):
    A("wood", cyl((x, -4.8, 0), (x, -4.8, 2.9), 0.1, seg=8))
A("roof", box((0, -4.0, 3.05), (8.0, 2.4, 0.1), Matrix.Rotation(0.18, 3, "X")))
end("cabin")

# timber bridge, 15 m wide deck to match the trail
for i in range(30):
    A("wood" if i % 4 else "lwood", box((0, -7.25 + i * 0.5, -0.09), (14.6, 0.46, 0.14)), bevel=0.012)
for x in (-6.9, -2.3, 2.3, 6.9):
    A("dwood", box((x, 0, -0.42), (0.36, 15.4, 0.5)))
for s in (-1, 1):
    for i in range(6):
        A("dwood", box((7.2 * s, -7 + i * 2.8, 0.55), (0.2, 0.2, 1.5)), bevel=0.015)
    A("wood", box((7.2 * s, 0, 1.2), (0.14, 14.8, 0.2)), bevel=0.015)
    A("wood", box((7.2 * s, 0, 0.65), (0.1, 14.8, 0.16)), bevel=0.012)
    for y in (-4.5, 4.5):
        for x in (-6, 0, 6):
            A("dwood", cyl((x, y, -5.5), (x, y, -0.6), 0.22, seg=9))
        bar((-6, y, -4.5), (6, y, -0.9), 0.1, "dwood", 7)
end("bridge")

n = 0
for row in range(4):
    for i in range(6 - row):
        r = 0.27
        A("dwood", cyl((-2.6 + 0.12 * math.sin(n * 7), (i - (5 - row) / 2) * 0.55, 0.28 + row * 0.47), (2.6 + 0.12 * math.cos(n * 5), (i - (5 - row) / 2) * 0.55, 0.28 + row * 0.47), r * 0.97, seg=11))
        for s in (-1, 1):
            A("lwood", cyl((s * 2.72, (i - (5 - row) / 2) * 0.55, 0.28 + row * 0.47), (s * 2.735, (i - (5 - row) / 2) * 0.55, 0.28 + row * 0.47), r * 0.85, seg=11))
        n += 1
end("logpile")

A("dwood", tube([(-4.2, 0, 0.35), (-1, 0.12, 0.42), (2, -0.1, 0.36), (4.6, 0.1, 0.5)], [0.42, 0.38, 0.33, 0.22], 11, 3))
A("lwood", cyl((-4.22, 0, 0.35), (-4.25, 0, 0.35), 0.37, seg=11))
for x, a in ((0.4, 0.7), (1.9, -0.8), (3.2, 0.5)):
    bar((x, 0, 0.45), (x + 0.6, a * 1.5, 1.4), 0.06, "dwood", 6)
end("deadfall")

for x in (-2, 2):
    for y in (-2, 2):
        bar((x * 1.25, y * 1.25, 0), (x, y, 12), 0.16, "dwood", 8)
for z in (0.4, 4.2, 8.0):
    k = 1.25 - 0.25 * z / 12
    k2 = 1.25 - 0.25 * (z + 3.6) / 12
    for s in (-1, 1):
        bar((-2 * k, 2 * k * s, z), (2 * k2, 2 * k2 * s, z + 3.6), 0.08, "dwood", 6)
        bar((2 * k * s, -2 * k, z), (2 * k2 * s, 2 * k2, z + 3.6), 0.08, "dwood", 6)
A("wood", box((0, 0, 12.1), (6.2, 6.2, 0.2)))
A("wood", box((0, 0, 13.0), (4.2, 4.2, 1.7)), bevel=0.03)
A("glass", box((0, 0, 14.3), (4.0, 4.0, 1.0)))
A("roof", loft([[V((x * k, y * k, z)) for x, y in ((-3, -3), (3, -3), (3, 3), (-3, 3))] for z, k in ((14.8, 1.0), (14.95, 1.0), (16.3, 0.06))]), sharp=20)
for s in (-1, 1):
    bar((-3, 3 * s, 13.1), (3, 3 * s, 13.1), 0.05, "wood", 5)
    bar((3 * s, -3, 13.1), (3 * s, 3, 13.1), 0.05, "wood", 5)
end("lookout")

# ---------------------------------------------------------------------- mesa
for k in range(4):
    a = math.pi / 4 + k * math.pi / 2
    bar((2.6 * math.cos(a), 2.6 * math.sin(a), 0), (1.7 * math.cos(a), 1.7 * math.sin(a), 8.2), 0.1, "dwood", 7)
    b_ = a + math.pi / 2
    bar((2.5 * math.cos(a), 2.5 * math.sin(a), 1), (1.9 * math.cos(b_), 1.9 * math.sin(b_), 7), 0.04, "dsteel", 5)
A("wood", lathe([(0, 0), (2.1, 0), (2.15, 1.6), (2.1, 3.3), (0, 3.3)], (0, 0, 8.3), 22, "z"))
for z in (8.7, 9.9, 11.1):
    A("dsteel", lathe([(2.12, z - 0.04), (2.19, z - 0.04), (2.19, z + 0.04), (2.12, z + 0.04)], (0, 0, 0), 22, "z"))
A("tin", lathe([(2.35, 11.55), (0.0, 12.9)], (0, 0, 0), 22, "z"), solid=0.05)
end("watertower")


# ----------------------------------------------------------------- spectators
def person(name, pose, hat, bottom):
    leg = 0.09
    for s in (-1, 1):
        A(bottom, tube([(s * 0.09, 0, 0.92), (s * 0.1, 0.02, 0.5), (s * 0.11, 0, 0.06)], [leg, 0.07, 0.05], 7))
        A("black", box((s * 0.11, 0.05, 0.04), (0.1, 0.27, 0.09)), bevel=0.02, bevel_seg=1)
    A("shirt", loft([ellipse_ring((0, 0, z), rx, ry, 10, "z", 2.4) for z, rx, ry in ((0.86, 0.165, 0.11), (1.1, 0.16, 0.11), (1.36, 0.2, 0.12), (1.46, 0.13, 0.09), (1.52, 0.06, 0.06))]))
    A("skin", ico((0, 0.01, 1.66), 0.115, 2, (0.92, 1, 1.15)))
    if hat:
        A(hat, lathe([(0.122, 1.68), (0.12, 1.75), (0.08, 1.8), (0, 1.81)], (0, 0, 0), 10, "z"), solid=0.01)
        A(hat, box((0, 0.15, 1.69), (0.17, 0.13, 0.015)))
    else:
        A("hair", ico((0, -0.015, 1.7), 0.122, 2, (0.95, 1, 1.0)))
    for s in (-1, 1):
        sh = V((s * 0.2, 0, 1.4))
        e, h = pose(s)
        A("shirt", tube([sh, sh.lerp(V(e), 0.75)], [0.065, 0.055], 7))
        A("skin", tube([sh.lerp(V(e), 0.7), e, h], [0.043, 0.041, 0.034], 6))
        A("skin", ico(h, 0.048, 1))
    end(name)


person("fan_a", lambda s: ((s * 0.36, 0.03, 1.66), (s * 0.3, 0.06, 1.95)), None, "denim")
person("fan_b", lambda s: ((s * 0.3, 0.06, 1.12), (s * 0.12, 0.26, 1.18)), "red", "khaki")
person("fan_c", lambda s: ((s * 0.3, 0.14, 1.2), (s * 0.1, 0.32, 1.52)) if s > 0 else ((s * 0.34, 0.0, 1.65), (s * 0.42, 0.02, 1.95)), "black", "denim")

# ------------------------------------------------------------------------ pit
A("dsteel", box((0, 0, 0.012), (0.62, 0.5, 0.024)), bevel=0.005)
for s in (-1, 1):
    A("red", tube([(s * 0.24, -0.2, 0.02), (s * 0.13, 0, 0.225), (s * 0.24, 0.2, 0.02)], 0.018, 8))
A("red", box((0, 0, 0.225), (0.34, 0.3, 0.02)), bevel=0.005)
end("bike_stand")
A("toolred", box((0, 0, 0.62), (1.5, 0.55, 1.05)), bevel=0.02)
A("steel", box((0, 0, 1.17), (1.56, 0.6, 0.04)), bevel=0.01)
for r in range(5):
    for c in (-1, 1):
        A("toolred", box((c * 0.365, -0.285, 0.24 + r * 0.19), (0.7, 0.02, 0.17)), bevel=0.008)
        A("steel", box((c * 0.365, -0.305, 0.295 + r * 0.19), (0.62, 0.02, 0.018)))
for x in (-0.6, 0.6):
    for y in (-0.2, 0.2):
        A("black", cyl((x - 0.02, y, 0.05), (x + 0.02, y, 0.05), 0.05, seg=10))
A("yellow", box((-0.45, 0, 1.28), (0.34, 0.2, 0.17)), bevel=0.02)
A("black", cyl((0.1, 0.05, 1.19), (0.1, 0.05, 1.42), 0.045, seg=12))
A("blue", cyl((0.26, 0.0, 1.19), (0.26, 0.0, 1.36), 0.04, seg=12))
A("steel", tube([(0.42, -0.12, 1.2), (0.65, 0.05, 1.2)], 0.012, 6))
end("toolchest")
A("red", box((0, 0, 0.21), (0.32, 0.18, 0.4)), bevel=0.03)
A("red", tube([(-0.09, 0, 0.42), (-0.07, 0, 0.47), (0.05, 0, 0.47), (0.07, 0, 0.42)], 0.014, 6))
A("yellow", cyl((0.11, 0, 0.4), (0.16, 0, 0.47), 0.025, seg=10))
end("jerrycan")

print("PROPS", len(DONE))
bake_ao(DONE, samples=14, distance=1.6, lo=0.4, ground=True)
for o in DONE:
    print("TRIS", o.name, tri_count([o]))
export("props", DONE)
if preview_wanted():
    x, y = 0.0, 0.0
    big = {"grandstand", "gantry", "arch", "haul_truck", "excavator", "crusher", "conveyor", "silos", "cabin", "bridge", "lookout", "watertower", "gate_base", "light_tower", "tower", "van", "office"}
    for o in DONE:
        if o.name in big:
            continue
        o.location = (x + o.dimensions.x / 2, 0, 0)
        x += o.dimensions.x + 0.7
    w = x
    x = 0
    for o in DONE:
        if o.name in big:
            o.location = (x + o.dimensions.x / 2, 60, 6 if o.name == "bridge" else 0)
            x += o.dimensions.x + 3
    render("props_a", (w / 2, -20, 5), (w / 2, 0, 1.0), 34, (1800, 420), samples=24)
    render("props_b", (x * 0.27, -2, 14), (x * 0.27, 60, 4.5), 26, (1800, 620), samples=24)
    render("props_c", (x * 0.78, -2, 14), (x * 0.78, 60, 4.5), 26, (1800, 620), samples=24)
