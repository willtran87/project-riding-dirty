"""Buildings and other big structures. Their fronts face -y, toward the track."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *  # noqa: E402,F403

reset()

# finish gantry: twin truss legs, header board, lights and speakers
for s in (-1, 1):
    truss((s * 9.2, 0, 0), (s * 9.2, 0, 7.2), 0.6, 0.045)
    A("concrete", box((s * 9.2, 0, 0.12), (1.7, 1.7, 0.5)), bevel=0.05)
    A("steel", box((s * 9.2, 0, 0.39), (0.95, 0.95, 0.04)), bevel=0.01)
    for a in (-1, 1):
        for c in (-1, 1):
            A("dsteel", cyl((s * 9.2 + a * 0.4, c * 0.4, 0.4), (s * 9.2 + a * 0.4, c * 0.4, 0.47), 0.035, seg=6))
        bar((s * 9.2, 0, 4.2), (s * 11.4, 2.4 * a, 0), 0.03)
        A("concrete", box((s * 11.4, 2.4 * a, 0.05), (0.7, 0.7, 0.4)), bevel=0.04)
    A("black", box((s * 8.5, -0.55, 6.1), (0.55, 0.5, 0.95)), bevel=0.04)
    A("dsteel", box((s * 8.5, -0.81, 6.1), (0.47, 0.02, 0.86)))
    for z in (5.92, 6.3):
        A("black", lathe([(0.0, 0.02), (0.06, 0.0), (0.15, -0.03), (0.17, -0.03)], (s * 8.5, -0.8, z), 14, "y"), solid=0.01)
truss((-9.6, 0, 6.9), (9.6, 0, 6.9), 0.6, 0.045)
for f in (-1, 1):
    sheet([[V((-7.8 + 1.3 * i, 0.38 * f + 0.012 * math.sin(i * 2.1 + j), 5.35 + 1.2 * j)) for j in range(3)] for i in range(13)], lambda p, f=f: (0.5 - f * p.x / 15.6, (p.z - 5.35) / 2.4), solid=0.03)
    for z in (5.32, 7.78):
        beam((-7.85, 0.38 * f, z), (7.85, 0.38 * f, z), 0.07, 0.07, "dsteel", 0.01)
    for x in (-7.85, 7.85):
        beam((x, 0.38 * f, 5.32), (x, 0.38 * f, 7.78), 0.07, 0.07, "dsteel", 0.01)
for i in range(6):
    x = -7.5 + i * 3
    bar((x, 0, 7.4), (x, -0.06, 7.75), 0.03, "dsteel", 6)
    A("black", box((x, -0.1, 7.95), (0.7, 0.32, 0.45)), bevel=0.04)
    for k in range(5):
        A("black", box((x - 0.28 + k * 0.14, 0.1, 7.95), (0.02, 0.12, 0.4)))
    A("lamp", box((x, -0.265, 7.95), (0.58, 0.02, 0.33)))
end("gantry", 0.35)

# inflatable checkpoint arch: seams, guy lines, blower
pts = [(-8.2, 0, 0), (-8.2, 0, 3.6), (-7.0, 0, 5.4), (-4.5, 0, 6.0), (4.5, 0, 6.0), (7.0, 0, 5.4), (8.2, 0, 3.6), (8.2, 0, 0)]
A("vinyl", tube(pts, 0.55, 18, 5), uv=lambda p: ((p.x + 8.4) / 16.8, 0.5 + p.y))
for s in (-1, 1):
    for y in (-1.6, 1.6):
        bar((s * 8.2, 0, 3.2), (s * 9.4, y, 0), 0.009, "white", 4)
        A("dsteel", cyl((s * 9.4, y, -0.05), (s * 9.44, y, 0.18), 0.016, seg=5))
    for x, z in ((8.2, 1.4), (8.2, 2.9)):
        A("black", lathe([(0.553, z - 0.018), (0.565, z), (0.553, z + 0.018)], (s * x, 0, 0), 18, "z"))
    A("mat", box((s * 8.2, 0, 0.03), (1.5, 1.4, 0.05)), bevel=0.02)
A("yellow", box((9.0, 0.9, 0.24), (0.42, 0.5, 0.46)), bevel=0.05)
A("black", tube([(9.0, 0.7, 0.24), (8.8, 0.45, 0.24), (8.5, 0.2, 0.3)], 0.12, 10, 3))
end("arch", 0.4)

truss((0, 0, 0), (0, 0, 13), 0.7, 0.04, 16)
A("concrete", box((0, 0, 0.1), (2, 2, 0.8)), bevel=0.08)
A("steel", box((0, 0, 0.52), (1.1, 1.1, 0.04)), bevel=0.01)
ladder((0, 0.44, 0.6), (0, 0.44, 12.6), 0.36, "steel")
A("dsteel", box((0, 0.05, 13.2), (3.4, 0.3, 0.25)), bevel=0.02)
A("steel", box((0, 0.42, 12.4), (1.6, 0.8, 0.04)))
rail([(-0.8, 0.04, 12.4), (-0.8, 0.8, 12.4), (0.8, 0.8, 12.4), (0.8, 0.04, 12.4)], 1.0, 1.0, "yellow", 0.018)
A("dsteel", box((0.42, 0.0, 1.5), (0.18, 0.42, 0.62)), bevel=0.02)
A("black", tube([(0.36, 0.1, 1.8), (0.36, 0.3, 6), (0.34, 0.2, 12), (0.3, 0.1, 13.1)], 0.018, 5, 3))
for i in range(4):
    for j in range(2):
        with place(-1.25 + i * 0.83, -0.16, 12.85 + j * 0.75, tip=-0.2):
            A("black", loft([[V((x * k, y, z * k)) for x, z in ((-0.35, -0.3), (0.35, -0.3), (0.35, 0.3), (-0.35, 0.3))] for y, k in ((-0.14, 1.0), (0.06, 0.9), (0.18, 0.5))]), bevel=0.02)
            A("lamp", box((0, -0.142, 0), (0.6, 0.012, 0.5)))
            A("black", box((0, -0.24, 0.31), (0.7, 0.22, 0.02)))
            for s in (-1, 1):
                A("dsteel", box((s * 0.37, 0.02, 0), (0.03, 0.07, 0.4)))
end("light_tower", 0.3)

# grandstand: planked benches on frames, stair aisles, back wall and a tin roof
for i in range(8):
    y, z = i * 0.85, 0.55 + i * 0.48
    for k in (-1, 0, 1):
        A("lwood", box((0, y + k * 0.145, z), (15.9, 0.13, 0.05)), bevel=0.008, bevel_seg=1)
    A("steel", box((0, y + 0.42, z - 0.27), (15.9, 0.44, 0.035)))
    A("steel", box((0, y + 0.62, z - 0.05), (15.9, 0.025, 0.4)))
for x in range(-8, 9, 4):
    ibeam((x, -0.3, 0.06), (x, 6.4, 3.85), 0.12, 0.2)
    ibeam((x, 6.4, -0.8), (x, 6.4, 7.8), 0.16, 0.2)
    for y, z in ((1.6, 0.95), (3.2, 1.9), (4.8, 2.8)):
        bar((x, y, -0.6), (x, y, z), 0.055, "dsteel", 8)
        A("concrete", box((x, y, -0.02), (0.45, 0.45, 0.2)))
    bar((x, 0.2, 0.0), (x, 3.2, 1.7), 0.03, "dsteel", 6)
    bar((x, 3.2, 0.1), (x, 6.4, 3.2), 0.03, "dsteel", 6)
    ibeam((x, 6.5, 7.75), (x, -0.7, 6.85), 0.14, 0.22)
    bar((x, 6.4, 5.4), (x, 2.6, 7.2), 0.05, "dsteel", 8)
for i in range(4):
    s = -1 if i % 2 else 1
    bar((-8 + i * 4, 6.4, 0.3), (-4 + i * 4, 6.4, 3.6), 0.03, "dsteel", 6)
    bar((-4 + i * 4, 6.4, 0.3), (-8 + i * 4, 6.4, 3.6), 0.03, "dsteel", 6)
A("siding", box((0, 6.52, 4.95), (16.4, 0.04, 1.6)), grain=(0, 0, 1))
A("roof", box((0, 2.9, 7.52), (17.2, 7.9, 0.06), Matrix.Rotation(0.125, 3, "X")), grain=(0, 1, 0.125))
for y, z in ((0.0, 7.02), (2.1, 7.29), (4.2, 7.55), (6.2, 7.8)):
    beam((-8.4, y, z), (8.4, y, z), 0.08, 0.12, "dsteel", 0)
sheet([[V((-8.5 + 1.7 * i, -1.0, 6.18 + 0.78 * j)) for j in range(2)] for i in range(11)], lambda p: ((p.x + 8.5) / 17, (p.z - 6.18) / 0.78), solid=0.04)
for z in (6.16, 6.98):
    beam((-8.55, -1.0, z), (8.55, -1.0, z), 0.07, 0.06, "steel", 0.008)
for x in (-6, -2, 2, 6):
    A("black", box((x, 0.1, 6.78), (0.5, 0.3, 0.16)), bevel=0.02)
    A("lamp", box((x, 0.1, 6.69), (0.42, 0.22, 0.012)))
for x in (-8.05, 8.05):
    rail([(x, -0.2, 0.5), (x, 6.2, 4.1)], 1.0, 1.0, "steel", 0.02)
    for i in range(16):
        y = -0.1 + i * 0.4
        bar((x, y, 0.6 + y * 0.5625), (x, y, 1.6 + y * 0.5625), 0.009, "steel", 4)
rail([(-7.9, 6.45, 4.0), (7.9, 6.45, 4.0)], 1.1, 2.0, "steel", 0.02)
end("grandstand", 0.35)

# race control: glazed cabin on a braced frame, with stairs, aerial and horns
for x in (-1.5, 1.5):
    for y in (-1.5, 1.5):
        beam((x, y, -0.8), (x, y, 5.0), 0.16, 0.16, "dsteel", 0.015)
        A("concrete", box((x, y, 0.02), (0.6, 0.6, 0.3)), bevel=0.03)
for z in (0.2, 2.6):
    for s in (-1, 1):
        for q in (-1, 1):
            bar((-1.5 * q, 1.5 * s, z), (1.5 * q, 1.5 * s, z + 2.3), 0.026, "steel", 6)
            bar((1.5 * s, -1.5 * q, z), (1.5 * s, 1.5 * q, z + 2.3), 0.026, "steel", 6)
for s in (-1, 1):
    beam((-1.6, 1.5 * s, 2.55), (1.6, 1.5 * s, 2.55), 0.1, 0.14, "dsteel", 0.01)
    beam((1.5 * s, -1.6, 2.55), (1.5 * s, 1.6, 2.55), 0.1, 0.14, "dsteel", 0.01)
    beam((-1.9, 1.5 * s, 4.92), (1.9, 1.5 * s, 4.92), 0.14, 0.2, "dsteel", 0.01)
A("wood", box((0, 0, 5.05), (4.4, 4.4, 0.08)), bevel=0.01)
for s in (-1, 1):
    A("white", box((0, 1.76 * s, 5.58), (3.6, 0.07, 1.0)), bevel=0.01)
    A("white", box((1.76 * s, 0, 5.58), (0.07, 3.6, 1.0)), bevel=0.01)
    for x in (-1.75, -0.58, 0.58, 1.75):
        A("white", box((x, 1.76 * s, 6.6), (0.09, 0.09, 1.1)), bevel=0.01)
        A("white", box((1.76 * s, x, 6.6), (0.09, 0.09, 1.1)), bevel=0.01)
    A("glass", box((0, 1.77 * s, 6.58), (3.46, 0.02, 1.02)))
    A("glass", box((1.77 * s, 0, 6.58), (0.02, 3.46, 1.02)))
    A("white", box((0, 1.79 * s, 6.1), (3.7, 0.12, 0.05)))
    A("white", box((1.79 * s, 0, 6.1), (0.12, 3.7, 0.05)))
sheet([[V((-1.8 + 1.8 * i, -1.83, 5.12 + 0.92 * j)) for j in range(2)] for i in range(3)], lambda p: ((p.x + 1.8) / 3.6, (p.z - 5.12) / 0.92))
A("roof", box((0, 0, 7.28), (4.5, 4.7, 0.07), Matrix.Rotation(0.06, 3, "X")), grain=(0, 1, 0))
A("white", box((0, -2.33, 7.14), (4.52, 0.05, 0.24)), bevel=0.01)
rail([(-2.15, -2.15, 5.09), (2.15, -2.15, 5.09), (2.15, 2.15, 5.09), (-2.15, 2.15, 5.09), (-2.15, -2.15, 5.09)], 1.0, 1.45, "yellow", 0.02)
stairs((-3.4, 2.7, -0.2), (0.6, 2.7, 5.05), 0.75, "dsteel", True, "yellow")
A("steel", box((1.1, 2.6, 5.04), (1.0, 0.95, 0.06)))
bar((1.7, 1.7, 7.2), (1.7, 1.7, 9.4), 0.022, "steel", 6)
for z in (8.6, 9.0, 9.3):
    bar((1.35, 1.7, z), (2.05, 1.7, z), 0.01, "steel", 4)
for s in (-1, 1):
    with place(s * 1.5, -2.2, 7.55, s * 0.5):
        A("canvas", lathe([(0.05, 0.12), (0.07, 0.0), (0.12, -0.16), (0.24, -0.3)], (0, 0, 0), 16, "y"), solid=0.012)
        A("dsteel", cyl((0, 0.1, 0), (0, 0.28, 0), 0.08, seg=10))
end("tower", 0.35)

# ---------------------------------------------------------------------- pine
R = rng(21)
# saddle-notched log cabin
for i in range(11):
    z = 0.3 + i * 0.268
    for s in (-1, 1):
        logs((-3.75 + R.uniform(-0.12, 0.1), 2.6 * s, z), (3.75 + R.uniform(-0.1, 0.12), 2.6 * s, z), 0.15, "wood", 12, 0.05, i * 4 + s, 0.96)
        if i < 10:
            logs((3.4 * s, -3.0 + R.uniform(-0.1, 0.1), z + 0.134), (3.4 * s, 3.0 + R.uniform(-0.1, 0.1), z + 0.134), 0.15, "wood", 12, 0.05, i * 4 + s + 99, 0.96)
for s in (-1, 1):  # chinking behind the logs
    A("concrete", box((0, 2.6 * s, 1.72), (6.8, 0.12, 2.9)))
    A("concrete", box((3.4 * s, 0, 1.72), (0.12, 5.2, 2.9)))
    A("stone", box((0, 2.62 * s, -0.1), (7.1, 0.42, 0.7)), bevel=0.04)
    A("stone", box((3.42 * s, 0, -0.1), (0.42, 5.4, 0.7)), bevel=0.04)
# roof: rafters, boards, shakes, ridge and barge boards
pitch = 0.62
for s in (-1, 1):
    run, rise = 3.55, 3.55 * math.tan(pitch)
    ridge = 5.32
    eave = V((0, run * s, ridge - rise))
    A("shingle", box((0, run * s / 2, ridge - rise / 2 + 0.09), (8.5, run / math.cos(pitch), 0.09), Matrix.Rotation(-pitch * s, 3, "X")), grain=(0, s * math.cos(pitch), -math.sin(pitch)))
    A("wood", box((0, run * s / 2, ridge - rise / 2 + 0.015), (8.3, run / math.cos(pitch) - 0.08, 0.05), Matrix.Rotation(-pitch * s, 3, "X")))
    for i in range(11):
        x = -4.05 + i * 0.81
        beam((x, 0, ridge - 0.1), (x, run * 0.985 * s, ridge - rise - 0.08), 0.08, 0.15, "dwood", 0)
    for x in (-4.2, 4.2):
        beam((x, 0, ridge + 0.02), (x, run * s, ridge - rise + 0.02), 0.05, 0.24, "dwood", 0.01)
    beam((-4.2, run * s, ridge - rise + 0.01), (4.2, run * s, ridge - rise + 0.01), 0.05, 0.18, "dwood", 0.01)
    for k in range(13):  # board-and-batten gable
        y = -2.4 + k * 0.4
        h = max(0.05, (2.75 - abs(y)) * math.tan(pitch) - 0.02)
        A("grey", box((3.44 * s, y, 3.12 + h / 2), (0.06, 0.38, h)), bevel=0.006, bevel_seg=1, grain=(0, 0, 1))
    with place(3.5 * s, 0, 3.75, s * math.pi / 2):
        window(0.6, 0.55, 2, 2, "lwood")
A("dwood", box((0, 0, ridge + 0.13), (8.6, 0.3, 0.06)), bevel=0.02)
# door and windows
with place(0, -2.78, 1.27):
    for k in range(5):
        A("green", box((-0.4 + k * 0.2, 0, 0), (0.19, 0.06, 2.02)), bevel=0.008, bevel_seg=1, grain=(0, 0, 1))
    for z in (-0.65, 0.65):
        A("dsteel", box((-0.12, -0.035, z), (0.62, 0.015, 0.06)))
    A("dsteel", ico((0.4, -0.07, 0), 0.035, 2))
    for s in (-1, 1):
        A("lwood", box((s * 0.58, 0, 0.03), (0.13, 0.14, 2.2)), bevel=0.01)
    A("lwood", box((0, 0, 1.1), (1.32, 0.15, 0.15)), bevel=0.01)
for x in (-2.1, 2.1):
    with place(x, -2.78, 1.85):
        window(1.0, 0.85, 2, 2, "lwood", 0.1, 0.12)
        for s in (-1, 1):
            A("green", box((s * 0.82, -0.02, 0), (0.3, 0.05, 1.0)), bevel=0.01, grain=(0, 0, 1))
            for z in (-0.3, 0.3):
                A("green", box((s * 0.82, -0.05, z), (0.28, 0.02, 0.07)))
# fieldstone chimney
R = rng(31)
for i in range(16):
    z = -0.2 + i * 0.4
    w = 0.62 if z > 2.4 else 0.86
    for a in range(4):
        for k in (-1, 1):
            rx, ry = (k * w * 0.27, -w * 0.42) if a % 2 == 0 else (-w * 0.42, k * w * 0.27)
            if a > 1:
                rx, ry = -rx, -ry
            A("stone", box((3.95 + rx + R.uniform(-0.03, 0.03), 0.9 + ry + R.uniform(-0.03, 0.03), z + R.uniform(-0.03, 0.03)), (w * R.uniform(0.46, 0.6) if a % 2 == 0 else 0.3, 0.3 if a % 2 == 0 else w * R.uniform(0.46, 0.6), R.uniform(0.34, 0.41))), bevel=0.05, bevel_seg=2)
A("concrete", box((3.95, 0.9, 6.28), (0.86, 0.86, 0.12)), bevel=0.02)
A("grime", cyl((3.95, 0.9, 6.3), (3.95, 0.9, 6.62), 0.16, seg=12))
# porch
for k in range(14):
    A("grey", box((0, -2.95 - k * 0.16, 0.32), (7.4, 0.15, 0.05)), bevel=0.006, bevel_seg=1)
for x in (-3.5, 0, 3.5):
    beam((x, -2.8, 0.18), (x, -5.0, 0.18), 0.14, 0.2, "dwood")
beam((-3.7, -5.05, 0.2), (3.7, -5.05, 0.2), 0.06, 0.24, "dwood")
for x in (-3.5, -1.2, 1.2, 3.5):
    logs((x, -4.92, -0.4), (x, -4.92, 2.78), 0.1, "wood", 10, 0.08, int(x * 10) + 50, 0.88)
    for s in (-1, 1):
        if abs(x + s * 0.55) < 3.6:
            bar((x, -4.92, 2.2), (x + s * 0.5, -4.92, 2.76), 0.045, "wood", 7)
logs((-3.95, -4.92, 2.86), (3.95, -4.92, 2.86), 0.11, "wood", 10, 0.04, 77, 0.95)
A("shingle", box((0, -4.05, 3.12), (8.2, 2.7, 0.08), Matrix.Rotation(0.2, 3, "X")), grain=(0, -1, -0.2))
for i in range(9):
    beam((-3.8 + i * 0.95, -2.75, 3.32), (-3.8 + i * 0.95, -5.3, 2.8), 0.06, 0.11, "dwood", 0)
for a, c in ((-3.4, -1.3), (1.3, 3.4)):
    for z in (0.62, 1.12):
        bar((a, -4.92, z), (c, -4.92, z), 0.045, "wood", 8)
    for k in range(7):
        bar((a + 0.15 + k * 0.3, -4.92, 0.62), (a + 0.15 + k * 0.3, -4.92, 1.12), 0.022, "wood", 6)
for k in range(2):
    A("grey", box((0, -5.3 - k * 0.3, 0.18 - k * 0.16), (1.9, 0.3, 0.05)), bevel=0.008, bevel_seg=1)
    A("dwood", box((0, -5.17 - k * 0.3, 0.09 - k * 0.16), (1.8, 0.04, 0.16)))
# firewood, bench and lantern
for r in range(4):
    for k in range(8 - r % 2):
        logs((-3.3 + (r % 2) * 0.09 + k * 0.175, -2.98, 0.44 + r * 0.155), (-3.3 + (r % 2) * 0.09 + k * 0.175, -3.42, 0.44 + r * 0.155), 0.082, "bark", 7, 0.0, r * 9 + k, 1.0)
A("lwood", box((2.2, -3.15, 0.75), (1.5, 0.34, 0.06)), bevel=0.012)
for x in (1.65, 2.75):
    A("lwood", box((x, -3.15, 0.53), (0.07, 0.3, 0.4)), bevel=0.01)
A("dsteel", box((0.82, -2.92, 2.1), (0.12, 0.12, 0.2)), bevel=0.015)
A("lamp", box((0.82, -2.985, 2.1), (0.08, 0.012, 0.13)))
end("cabin", 0.3)

# timber bridge, 15 m wide deck to match the trail
R = rng(12)
for i in range(30):
    A("wood" if i % 4 else "grey", box((R.uniform(-0.06, 0.06), -7.25 + i * 0.5, -0.09), (14.6, 0.46, 0.14)), bevel=0.014, bevel_seg=1)
for x in (-6.9, -2.3, 2.3, 6.9):
    A("dwood", box((x, 0, -0.42), (0.36, 15.4, 0.5)), bevel=0.02, bevel_seg=1)
for s in (-1, 1):
    for i in range(6):
        beam((7.2 * s, -7 + i * 2.8, -0.7), (7.2 * s, -7 + i * 2.8, 1.32), 0.2, 0.2, "dwood", 0.015)
        bar((7.32 * s, -7 + i * 2.8, 0.25), (7.32 * s, -7 + i * 2.8, 0.25 + 0.001), 0.03, "steel", 6)
        beam((7.25 * s, -7 + i * 2.8, 0.9), (7.85 * s, -7 + i * 2.8, -0.35), 0.1, 0.12, "dwood", 0.01)
    logs((7.2 * s, -7.5, 1.4), (7.2 * s, 7.5, 1.4), 0.12, "wood", 10, 0.05, 5 + s, 0.95)
    beam((7.2 * s, -7.4, 0.65), (7.2 * s, 7.4, 0.65), 0.08, 0.18, "wood", 0.012)
    beam((7.0 * s, -7.4, 0.08), (7.0 * s, 7.4, 0.08), 0.22, 0.2, "dwood", 0.02)
    for y in (-4.5, 4.5):
        for x in (-6, 0, 6):
            logs((x, y * 1.0 + s * 0.0, -5.6), (x, y, -0.6), 0.23, "bark", 11, 0.04, int(x + y * 3) + 200, 0.92) if s > 0 else None
        if s > 0:
            beam((-7.0, y, -0.82), (7.0, y, -0.82), 0.34, 0.34, "dwood", 0.02)
            beam((-6, y - 0.24, -4.5), (0, y - 0.24, -0.95), 0.1, 0.22, "dwood", 0.01)
            beam((6, y - 0.24, -4.5), (0, y - 0.24, -0.95), 0.1, 0.22, "dwood", 0.01)
end("bridge", 0)

# stacked timber, held by stakes
R, n = rng(8), 0
z, y0 = 0.3, 0
for row in range(4):
    m = 6 - row
    for i in range(m):
        r = 0.27 * R.uniform(0.86, 1.05)
        y, z = (i - (m - 1) / 2) * 0.56 + R.uniform(-0.02, 0.02), 0.28 + row * 0.475
        logs((-2.7 + R.uniform(-0.18, 0.18), y, z), (2.7 + R.uniform(-0.18, 0.18), y, z), r, "bark", 13, 0.05, n, R.uniform(0.86, 0.98) if n % 2 else 1.0)
        n += 1
for x in (-1.7, 1.7):
    beam((x, -2.0, 0.0), (x, 2.0, 0.0), 0.2, 0.16, "dwood")
    for s in (-1, 1):
        bar((x, 1.72 * s, -0.3), (x, 1.78 * s, 1.0), 0.05, "bark", 8)
end("logpile", 0.3)

# blown-over spruce: torn root plate, snapped limbs, a split at the break
A("bark", tube([(-4.3, 0, 0.42), (-2.4, 0.1, 0.46), (0.3, 0.02, 0.4), (2.4, -0.12, 0.36), (4.4, 0.08, 0.42)], [0.5, 0.41, 0.37, 0.32, 0.22], 14, 4))
R = rng(14)
A("gravel", loft([[V((-4.3 - 0.32 * k, 0, 0.55)) + V((0, math.cos(a), math.sin(a))) * (1.05 - 0.28 * k * k) * (1 + 0.22 * noise.noise(V((math.cos(a) * 2, math.sin(a) * 2, k)))) for a in [math.tau * j / 16 for j in range(16)]] for k in (0, 1, 1.6)]), sharp=80)
for i in range(17):
    a = R.uniform(0, math.tau)
    d = V((R.uniform(-0.5, 0.15), math.cos(a), math.sin(a)))
    if d.z < -0.55:
        d.z = -0.3
    p = V((-4.35, d.y * 0.4, 0.5 + d.z * 0.35))
    l = R.uniform(0.7, 1.35)
    A("bark", tube([p, p + d * l * 0.5 + V((R.uniform(-0.2, 0.1), 0, R.uniform(-0.1, 0.1))), p + d * l + V((R.uniform(-0.3, 0.2), R.uniform(-0.2, 0.2), R.uniform(-0.3, 0.1)))], [0.085, 0.05, 0.012], 6, 3))
for i in range(13):
    x = -2.4 + i * 0.52
    a = R.uniform(-1.5, 1.5)
    d = V((R.uniform(0.35, 0.8), math.sin(a), max(0.1, math.cos(a)))).normalized()
    p = V((x, 0, 0.42))
    l = R.uniform(0.5, 1.5) * (1.15 - i * 0.04)
    q = p + d * l
    A("bark", tube([p + d * 0.2, p + d * l * 0.6 + V((0, 0, R.uniform(-0.05, 0.1))), q], [0.052, 0.036, 0.014], 6, 3))
    for k in range(R.randint(0, 2)):
        e = (d + V((R.uniform(-0.6, 0.6), R.uniform(-0.6, 0.6), R.uniform(-0.2, 0.6)))).normalized()
        bar(p + d * l * R.uniform(0.45, 0.85), p + d * l * 0.7 + e * R.uniform(0.25, 0.55), 0.012, "bark", 4)
for i in range(6):
    a = math.tau * i / 6
    o = V((0, math.cos(a), math.sin(a))) * 0.13
    A("lwood", cyl(V((4.3, 0.08, 0.42)) + o, V((4.55 + R.uniform(0, 0.35), 0.08, 0.42)) + o * 1.1, 0.075, 0.01, 5), sharp=20)
end("deadfall", 0.3)

# fire lookout: braced legs, zig-zag stair, glazed cab under a shake roof
def leg(z):
    return 2.5 - 0.5 * z / 12


for x in (-1, 1):
    for y in (-1, 1):
        logs((x * leg(-1), y * leg(-1), -1.0), (x * 2, y * 2, 12), 0.17, "wood", 11, 0.03, int(x * 2 + y) + 7, 0.8)
        A("concrete", box((x * leg(0), y * leg(0), 0.0), (0.8, 0.8, 0.35)), bevel=0.04)
for z0 in (0.3, 4.2, 8.1):
    z1 = z0 + 3.7
    a, c = leg(z0), leg(z1)
    for s in (-1, 1):
        for q in (-1, 1):
            beam((-a * q, a * s, z0), (c * q, c * s, z1), 0.09, 0.17, "dwood")
            beam((a * s, -a * q, z0), (c * s, c * q, z1), 0.09, 0.17, "dwood")
        beam((-c - 0.15, c * s, z1), (c + 0.15, c * s, z1), 0.12, 0.2, "dwood")
        beam((c * s, -c - 0.15, z1), (c * s, c + 0.15, z1), 0.12, 0.2, "dwood")
for k in range(4):  # stair flights inside the frame
    s = 1 if k % 2 else -1
    z0 = -0.1 + k * 3.03
    stairs((-1.15 * -s, 0.45 * s, z0), (1.15 * -s, 0.45 * s, z0 + 3.03), 0.7, "dwood", True, "wood")
    A("wood", box((-s * 1.5, 0, z0 + 3.03), (0.75, 1.7, 0.07)), bevel=0.01)
for i in range(13):
    A("wood", box((-3.0 + i * 0.5, 0, 12.12), (0.48, 6.3, 0.07)), bevel=0.008, bevel_seg=1)
for s in (-1, 1):
    for x in (-2.8, -1.0, 1.0, 2.8):
        beam((x * 0.72, 2.0 * s, 11.0), (x, 3.0 * s, 12.02), 0.09, 0.12, "dwood")
        beam((2.0 * s, x * 0.72, 11.0), (3.0 * s, x, 12.02), 0.09, 0.12, "dwood")
    beam((-3.1, 3.05 * s, 12.02), (3.1, 3.05 * s, 12.02), 0.1, 0.18, "dwood")
    beam((3.05 * s, -3.1, 12.02), (3.05 * s, 3.1, 12.02), 0.1, 0.18, "dwood")
rail([(-3, -3, 12.15), (3, -3, 12.15), (3, 3, 12.15), (-3, 3, 12.15), (-3, -3, 12.15)], 1.0, 1.5, "wood", 0.035)
for a in range(4):
    with place(0, 0, 0, a * math.pi / 2):
        for k in range(10):
            A("grey", box((-1.89 + k * 0.42, -2.1, 12.62), (0.41, 0.06, 0.96)), bevel=0.006, bevel_seg=1, grain=(0, 0, 1))
        for x in (-1.37, 0, 1.37):
            with place(x, -2.1, 13.78):
                window(1.18, 1.18, 2, 2, "lwood", 0.09, 0.1, sill=False)
        A("dwood", box((-2.1, -2.1, 13.3), (0.16, 0.16, 2.4)), bevel=0.012)
        A("lwood", box((0, -2.12, 14.47), (4.3, 0.12, 0.14)), bevel=0.01)
r0, zr = 3.1, 14.55
for a in range(4):
    r = Matrix.Rotation(a * math.pi / 2, 3, "Z")
    b = bmesh.new()
    b.faces.new([b.verts.new(r @ V(p)) for p in ((-r0, -r0, zr), (r0, -r0, zr), (0, 0, zr + 1.55))])
    A("shingle", b, solid=0.08, solid_offset=1.0, grain=r @ V((0, -1, -0.5)))
    beam(r @ V((-r0, -r0, zr)), r @ V((r0, -r0, zr)), 0.05, 0.18, "dwood", 0.01)
    beam(r @ V((-r0, -r0, zr + 0.06)), r @ V((0, 0, zr + 1.62)), 0.16, 0.05, "dwood", 0.01)
A("wood", box((0, 0, zr - 0.02), (6.0, 6.0, 0.05)))
bar((0, 0, zr + 1.5), (0, 0, zr + 2.9), 0.02, "steel", 6)
end("lookout", 0.3)

# ---------------------------------------------------------------------- mesa
# timber water tank on a braced stand
def foot(k, z):
    a = math.pi / 4 + k * math.pi / 2
    r = 2.6 - 0.9 * z / 8.2
    return V((r * math.cos(a), r * math.sin(a), z))


for k in range(4):
    beam(foot(k, -1.2), foot(k, 8.0), 0.22, 0.22, "dwood", 0.02)
    A("concrete", box(foot(k, 0.0), (0.7, 0.7, 0.4)), bevel=0.04)
    for z0, z1 in ((0.3, 3.9), (3.9, 7.7)):
        bar(foot(k, z0), foot(k + 1, z1), 0.022, "dsteel", 6)
        bar(foot(k + 1, z0), foot(k, z1), 0.022, "dsteel", 6)
        beam(foot(k, z1), foot(k + 1, z1), 0.14, 0.18, "dwood", 0.012)
for i in range(7):
    beam((-2.2, -1.8 + i * 0.6, 8.05), (2.2, -1.8 + i * 0.6, 8.05), 0.14, 0.24, "dwood", 0.01)
A("wood", box((0, 0, 8.21), (4.7, 4.7, 0.07)), bevel=0.01)
N = 30  # staves
for k in range(N):
    a = math.tau * (k + 0.5) / N
    A("wood", loft([[V((math.cos(a + s * math.pi / N * 0.985) * r, math.sin(a + s * math.pi / N * 0.985) * r, z)) for s, r in ((-1, R0), (1, R0), (1, R0 - 0.08), (-1, R0 - 0.08))] for z, R0 in ((8.25, 2.13), (9.9, 2.17), (11.65, 2.09))]), grain=(0, 0, 1))
for z in (8.45, 8.85, 9.35, 9.95, 10.6, 11.35):
    A("dsteel", lathe([(2.165, z - 0.03), (2.2, z - 0.03), (2.2, z + 0.03), (2.165, z + 0.03)], (0, 0, 0), 30, "z"))
A("shingle", lathe([(2.45, 11.55), (0.05, 12.95)], (0, 0, 0), 24, "z"), solid=0.08)
A("tin", lathe([(0.24, 12.88), (0.0, 13.12)], (0, 0, 0), 14, "z"), solid=0.02)
rail([(2.3, -2.3, 8.24), (2.3, 2.3, 8.24), (-2.3, 2.3, 8.24), (-2.3, -2.3, 8.24), (0.4, -2.3, 8.24)], 0.95, 1.5, "dsteel", 0.02)
ladder((0.95, -2.62, -0.3), (0.95, -2.42, 9.2), 0.42, "steel")
ladder((0.95, -2.36, 9.0), (0.95, -2.3, 11.7), 0.42, "steel")
bar((0, 0, -0.5), (0, 0, 8.1), 0.12, "rust", 12)
A("rust", tube([(0, -0.1, 1.2), (0, -1.4, 1.25), (0, -2.4, 1.3), (0, -2.7, 1.05)], 0.08, 10, 3))
end("watertower", 0.3)

lods = ship("buildings")
if preview_wanted():
    x = 0.0
    for o in DONE:
        o.location = (x + o.dimensions.x / 2, 0, 6 if o.name == "bridge" else 0)
        x += o.dimensions.x + 3
    for o in lods:
        o.location = (0, -400, 0)
    render("buildings", (x / 2, -max(30, x * 0.75), 14), (x / 2, 0, 4.5), 35, (1800, 620), samples=24)
