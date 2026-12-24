"""Motocross bike: chassis / steer / forkLower / wheelF / swingarm / wheelR."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *  # noqa: E402,F403

reset()
K = Kit()
RAKE = math.radians(27)
UP = V((0, -math.sin(RAKE), math.cos(RAKE)))  # fork axis pointing up
FWD = V((0, math.cos(RAKE), math.sin(RAKE)))  # perpendicular, pointing forward
AXF = V((0, 0.74, 0.352))
AXR = V((0, -0.74, 0.342))
PIVOT = V((0, -0.13, 0.405))
HEAD = AXF + UP * 0.66 - FWD * 0.045  # steering head centre


def fork(x, t, f=0.0):
    """Point on a fork leg: t metres above the axle, f metres forward."""
    return V((x, 0, 0)) + AXF + UP * t + FWD * f


# Graphics panels share one atlas: front plate TL, side panel TR, shroud BL, jersey BR.
def atlas(cx, cy, u, v):
    return (cx * 0.5 + 0.5 * min(max(u, 0.004), 0.996), cy * 0.5 + 0.5 * min(max(v, 0.004), 0.996))


# ------------------------------------------------------------------ wheels
def wheel(group, c, r_tire, w_tire, r_rim, w_rim, rows, disc_side, disc_r):
    # carcass
    prof = []
    side = r_tire - r_rim
    for i in range(13):
        a = math.pi * i / 12
        prof.append((r_rim + side * 0.9 * math.sin(a) ** 0.72, -math.cos(a) * w_tire * 0.5 * (0.82 + 0.18 * math.sin(a))))
    K.add(group, "rubber", lathe([(max(p[0], r_rim - 0.004), p[1]) for p in prof], c, 48))
    # knobs: alternating centre pairs and shoulder blocks
    tread = bmesh.new()

    def knob(ang, off, tilt, sx, sl, h):
        rad = r_rim + side * 0.88 * (math.cos(tilt) ** 0.55)
        m = Matrix.Translation(c) @ Matrix.Rotation(ang, 4, "X") @ Matrix.Translation((off, 0, rad)) @ Matrix.Rotation(tilt, 4, "Y")
        b = box((0, 0, h * 0.35), (sx, sl, h), taper=0.78)
        b.transform(m)
        me = bpy.data.meshes.new("k")
        b.to_mesh(me)
        b.free()
        tread.from_mesh(me)
        bpy.data.meshes.remove(me)

    for i in range(rows):
        a = math.tau * i / rows
        s = math.tau / rows
        hw = w_tire * 0.5
        if i % 2 == 0:
            knob(a, -hw * 0.26, -0.12, hw * 0.36, 0.021, 0.02)
            knob(a, hw * 0.26, 0.12, hw * 0.36, 0.021, 0.02)
        else:
            knob(a, 0, 0, hw * 0.42, 0.02, 0.02)
            knob(a, -hw * 0.62, -0.42, hw * 0.3, 0.023, 0.019)
            knob(a, hw * 0.62, 0.42, hw * 0.3, 0.023, 0.019)
        knob(a + s * 0.5, -hw * 0.9, -0.86, hw * 0.3, 0.024, 0.017)
        knob(a + s * 0.5, hw * 0.9, 0.86, hw * 0.3, 0.024, 0.017)
    K.add(group, "rubber", tread, sharp=25)
    # rim with a dropped centre
    hw = w_rim * 0.5
    K.add(group, "anodized", lathe([(r_rim + 0.008, -hw), (r_rim - 0.006, -hw - 0.003), (r_rim - 0.016, -hw * 0.6), (r_rim - 0.02, 0),
                                    (r_rim - 0.016, hw * 0.6), (r_rim - 0.006, hw + 0.003), (r_rim + 0.008, hw)], c, 48), sharp=60)
    # hub + spokes
    K.add(group, "anodized", lathe([(0.012, -0.075), (0.03, -0.075), (0.045, -0.062), (0.045, -0.052), (0.024, -0.04), (0.022, 0),
                                    (0.024, 0.04), (0.045, 0.052), (0.045, 0.062), (0.03, 0.075), (0.012, 0.075)], c, 20))
    K.add(group, "steel", cyl(c - V((0.1, 0, 0)), c + V((0.1, 0, 0)), 0.011, seg=8))
    sp = bmesh.new()
    n = 32
    for i in range(n):
        sd = -1 if i % 2 else 1
        a0 = math.tau * i / n
        a1 = a0 + (0.42 if (i // 2) % 2 else -0.42)
        p0 = c + V((sd * 0.056, math.cos(a1) * 0.042, math.sin(a1) * 0.042))
        p1 = c + V((sd * 0.006, math.cos(a0) * (r_rim - 0.017), math.sin(a0) * (r_rim - 0.017)))
        b = tube([p0, p1], 0.0021, 4, caps=False)
        me = bpy.data.meshes.new("s")
        b.to_mesh(me)
        b.free()
        sp.from_mesh(me)
        bpy.data.meshes.remove(me)
    K.add(group, "alloy", sp, sharp=80)
    # brake disc with wave edge
    x = disc_side * 0.066
    ring_o, ring_i = [], []
    m = 40
    for k in range(m):
        t = math.tau * k / m
        ro = disc_r * (1 + 0.025 * math.cos(t * 10))
        ring_o.append((math.cos(t) * ro, math.sin(t) * ro))
        ring_i.append((math.cos(t) * disc_r * 0.72, math.sin(t) * disc_r * 0.72))
    bm = bmesh.new()
    lay = []
    for dx in (-0.0015, 0.0015):
        lay.append([[bm.verts.new((c.x + x + dx, c.y + p[0], c.z + p[1])) for p in r] for r in (ring_o, ring_i)])
    for k in range(m):
        j = (k + 1) % m
        for s in (0, 1):
            o, i_ = lay[s]
            bm.faces.new((o[k], o[j], i_[j], i_[k]))
        for q in (0, 1):
            bm.faces.new((lay[0][q][k], lay[0][q][j], lay[1][q][j], lay[1][q][k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    K.add(group, "steel", bm)
    for k in range(5):
        t = math.tau * k / 5
        d = V((0, math.cos(t), math.sin(t)))
        K.add(group, "steel", tube([c + V((x, 0, 0)) + d * 0.04, c + V((x, 0, 0)) + d * disc_r * 0.76], 0.005, 5))


wheel("wheelF", AXF, 0.352, 0.092, 0.274, 0.05, 40, -1, 0.132)
wheel("wheelR", AXR, 0.342, 0.122, 0.248, 0.062, 36, 1, 0.118)
# rear sprocket
teeth = []
for k in range(96):
    t = math.tau * k / 96
    r = 0.108 if k % 2 else 0.1
    teeth.append((AXR.y + math.cos(t) * r, AXR.z + math.sin(t) * r))
K.add("wheelR", "anodized", plate(teeth, 0.005, "x", -0.078), sharp=20)

# --------------------------------------------------------------- fork lower
for s in (-1, 1):
    x = 0.098 * s
    K.add("forkLower", "steel", cyl(fork(x, 0.02), fork(x, 0.5), 0.0235, seg=16))
    K.add("forkLower", "alloy", loft([ellipse_ring(fork(x, -0.045), 0.02, 0.026, 12, "z"), ellipse_ring(fork(x, -0.02), 0.027, 0.036, 12, "z"),
                                      ellipse_ring(fork(x, 0.05), 0.028, 0.034, 12, "z"), ellipse_ring(fork(x, 0.1), 0.027, 0.027, 12, "z")]), sub=1)
    # plastic guard wrapping the leading edge
    rows = []
    for t in (0.0, 0.1, 0.24, 0.36, 0.45):
        w = 0.036 - 0.006 * (t / 0.45)
        rows.append([fork(x - w, t, -0.012), fork(x - w * 0.86, t, 0.03), fork(x, t, 0.047), fork(x + w * 0.86, t, 0.03), fork(x + w, t, -0.012)])
    K.add("forkLower", "paint2", grid(rows), solid=0.004, sub=1)
K.add("forkLower", "steel", cyl(fork(-0.13, 0), fork(0.13, 0), 0.0125, seg=10))
# caliper + brake line
K.add("forkLower", "engine", box(fork(-0.072, 0.115, -0.07), (0.036, 0.05, 0.085), Matrix.Rotation(RAKE, 3, "X")), bevel=0.008)
K.add("forkLower", "plastic", tube([fork(-0.085, 0.12, -0.05), fork(-0.13, 0.22, -0.045), fork(-0.125, 0.42, -0.04)], 0.0045, 6, 5))

# -------------------------------------------------------------------- steer
for s in (-1, 1):
    x = 0.098 * s
    K.add("steer", "anodized", cyl(fork(x, 0.395), fork(x, 0.74), 0.0305, seg=18))
    K.add("steer", "plastic", cyl(fork(x, 0.385), fork(x, 0.41), 0.034, seg=18))
    K.add("steer", "alloy", cyl(fork(x, 0.74), fork(x, 0.752), 0.026, seg=14))
for t, d in ((0.57, 0.036), (0.7, 0.028)):
    K.add("steer", "engine", box(fork(0, t, -0.018), (0.27, 0.085, d), Matrix.Rotation(RAKE, 3, "X")), bevel=0.012)
K.add("steer", "steel", cyl(HEAD - UP * 0.1, HEAD + UP * 0.1, 0.014, seg=10))
# bar mounts + tapered handlebar
bar = [(0, 0.392, 1.075), (0.085, 0.392, 1.075), (0.155, 0.384, 1.118), (0.2, 0.374, 1.14), (0.29, 0.336, 1.147), (0.405, 0.282, 1.15)]
full = [(-x, y, z) for x, y, z in reversed(bar[1:])] + bar
K.add("steer", "anodized", tube(full, [0.0112, 0.0112, 0.0145, 0.0145, 0.0112, 0.0112], 12, 5))
for s in (-1, 1):
    K.add("steer", "alloy", box((0.045 * s, 0.392, 1.05), (0.03, 0.036, 0.06)), bevel=0.006)
    # grips with flange
    e0, e1 = V((0.292 * s, 0.335, 1.147)), V((0.41 * s, 0.2796, 1.15))
    K.add("steer", "rubber", cyl(e0, e1, 0.0175, seg=14))
    d = (e1 - e0).normalized()
    K.add("steer", "rubber", cyl(e0 - d * 0.004, e0 + d * 0.004, 0.028, seg=16))
    K.add("steer", "rubber", cyl(e1, e1 + d * 0.006, 0.02, seg=14))
    # perch + lever
    p = V((0.262 * s, 0.349, 1.147))
    K.add("steer", "engine", box(p + V((0, 0.018, -0.004)), (0.036, 0.05, 0.03)), bevel=0.006)
    K.add("steer", "alloy", tube([p + V((0.0, 0.05, -0.008)), p + V((0.05 * s, 0.052, -0.012)), p + V((0.105 * s, 0.03, -0.014)), p + V((0.15 * s, 0.012, -0.012))],
                                 [0.0075, 0.006, 0.0055, 0.007], 7, 4))
    # hand guards read as part of the livery
    rows = []
    for u in (0.0, 0.35, 0.7, 1.0):
        q = V(((0.25 + 0.17 * u) * s, 0.418 - 0.095 * u * u, 1.147))
        h = 0.036 - 0.018 * u
        rows.append([q + V((0, -0.012, h)), q + V((0, 0.012, h * 0.4)), q + V((0, 0.012, -h * 0.4)), q + V((0, -0.01, -h))])
    K.add("steer", "paint1", grid(rows), solid=0.004, sub=2, crisp=True)
K.add("steer", "paint3", box((0, 0.388, 1.14), (0.23, 0.05, 0.05)), bevel=0.018, bevel_seg=3)
K.add("steer", "plastic", tube([(-0.262, 0.38, 1.14), (-0.17, 0.46, 1.1), (-0.13, 0.47, 0.98), (-0.13, 0.5, 0.82)], 0.0045, 6, 5))
K.add("steer", "plastic", tube([(0.262, 0.38, 1.14), (0.15, 0.45, 1.1), (0.06, 0.42, 1.0)], 0.0045, 6, 5))
# front number plate (shield) - tilted with the fork
R = Matrix.Rotation(RAKE * 0.72, 4, "X")
pc = V((0, 0.545, 0.965))
shield = [(-0.075, 0.115), (0.075, 0.115), (0.112, 0.075), (0.108, -0.02), (0.072, -0.112), (0, -0.135), (-0.072, -0.112), (-0.108, -0.02), (-0.112, 0.075)]


def curved_plate(outline, scale, y, bow):
    pts = [(x * scale, z * scale) for x, z in outline]
    bm = bmesh.new()
    c = bm.verts.new((0, y, 0))
    mid = [bm.verts.new((x * 0.55, y - bow * (x * 0.55 / 0.11) ** 2, z * 0.55)) for x, z in pts]
    out = [bm.verts.new((x, y - bow * (x / 0.11) ** 2, z)) for x, z in pts]
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((c, mid[j], mid[i]))
        bm.faces.new((mid[i], mid[j], out[j], out[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if sum(f.normal.y for f in bm.faces) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.transform(Matrix.Translation(pc) @ R)
    return bm


K.add("steer", "paint1", curved_plate(shield, 1.09, 0.0, 0.03), solid=0.008)
K.add("steer", "plate", curved_plate(shield, 0.96, 0.0075, 0.03), uv=lambda p: atlas(0, 1, (-p.x + 0.12) / 0.24, (p.z - 0.835) / 0.25))
# front fender
rows = []
for y, z, w, a in ((0.36, 0.842, 0.072, 0.012), (0.5, 0.842, 0.082, 0.022), (0.66, 0.838, 0.086, 0.026), (0.84, 0.818, 0.08, 0.024), (0.99, 0.782, 0.064, 0.018), (1.09, 0.742, 0.036, 0.01)):
    rows.append([V((-w, y, z - a - 0.022)), V((-w * 0.92, y, z - a * 0.5)), V((-w * 0.4, y, z + a * 0.3)), V((-w * 0.18, y, z + a * 0.95)),
                 V((w * 0.18, y, z + a * 0.95)), V((w * 0.4, y, z + a * 0.3)), V((w * 0.92, y, z - a * 0.5)), V((w, y, z - a - 0.022))])
K.add("steer", "paint1", grid(rows), solid=0.005, sub=2, crisp=True)

# ------------------------------------------------------------------ chassis
G = "chassis"
# frame: twin alloy spars, down tube, cradle, sub-frame
K.add(G, "frame", cyl(HEAD - UP * 0.075, HEAD + UP * 0.07, 0.036, seg=16), bevel=0.004)
for s in (-1, 1):
    spar = [HEAD + V((0.02 * s, -0.02, 0.0)), V((0.085 * s, 0.24, 0.83)), V((0.118 * s, 0.05, 0.72)), V((0.122 * s, -0.09, 0.57)), V((0.112 * s, -0.135, 0.42)), V((0.1 * s, -0.12, 0.3))]
    K.add(G, "frame", tube(spar, 0.03, per=5, square=(0.03, 0.068)), bevel=0.007)
    K.add(G, "frame", tube([V((0.07 * s, 0.23, 0.29)), V((0.085 * s, 0.05, 0.245)), V((0.09 * s, -0.12, 0.29))], 0.016, 8, 5))
    K.add(G, "alloy", tube([V((0.09 * s, -0.07, 0.68)), V((0.075 * s, -0.32, 0.79)), V((0.06 * s, -0.62, 0.86))], 0.012, 8, 4))
    K.add(G, "alloy", tube([V((0.095 * s, -0.1, 0.5)), V((0.085 * s, -0.3, 0.68)), V((0.066 * s, -0.55, 0.835))], 0.011, 8, 4))
    # peg bracket and toothed peg
    K.add(G, "engine", box((0.118 * s, -0.075, 0.355), (0.03, 0.07, 0.05)), bevel=0.006)
    K.add(G, "steel", box((0.185 * s, -0.075, 0.36), (0.115, 0.056, 0.012)), bevel=0.003)
    for i in range(4):
        for j in (-1, 1):
            K.add(G, "steel", box((s * (0.145 + i * 0.026), -0.075 + j * 0.021, 0.37), (0.009, 0.009, 0.012), taper=0.5))
K.add(G, "frame", tube([HEAD - UP * 0.05, V((0, 0.33, 0.68)), V((0, 0.275, 0.42)), V((0, 0.23, 0.29))], 0.028, per=5, square=(0.05, 0.044)), bevel=0.007)
# engine cases
K.add(G, "engine", loft([ellipse_ring((x, 0.03, 0.385), ry, rz, 20, "x", 2.7) for x, ry, rz in
                         ((-0.118, 0.1, 0.075), (-0.105, 0.145, 0.108), (-0.05, 0.17, 0.122), (0.05, 0.17, 0.122), (0.108, 0.155, 0.11), (0.122, 0.12, 0.085))]), bevel=0.005)
K.add(G, "alloy", lathe([(0.0, 0.153), (0.03, 0.153), (0.036, 0.149), (0.062, 0.149), (0.075, 0.142), (0.082, 0.118)], (0, -0.015, 0.39), 28))
K.add(G, "alloy", lathe([(0.0, 0.143), (0.036, 0.143), (0.044, 0.137), (0.048, 0.118)], (0, 0.11, 0.35), 22))
K.add(G, "alloy", lathe([(0.0, -0.146), (0.046, -0.146), (0.06, -0.139), (0.068, -0.115)], (0, 0.085, 0.385), 26))
for k in range(7):
    t = math.tau * k / 7
    K.add(G, "steel", cyl((0.148, -0.015 + math.cos(t) * 0.07, 0.39 + math.sin(t) * 0.07), (0.1535, -0.015 + math.cos(t) * 0.07, 0.39 + math.sin(t) * 0.07), 0.0055, seg=6))
# cylinder + head, tipped forward
T = Matrix.Translation((0, 0.085, 0.47)) @ Matrix.Rotation(math.radians(-8), 4, "X")
K.add(G, "engine", xform(box((0, 0, 0.04), (0.135, 0.15, 0.1)), T), bevel=0.012)
for i in range(4):
    K.add(G, "alloy", xform(box((0, 0, 0.012 + i * 0.022), (0.158, 0.172, 0.007)), T), bevel=0.002)
K.add(G, "engine", xform(box((0, 0, 0.125), (0.155, 0.165, 0.075), taper=0.93), T), bevel=0.012)
K.add(G, "anodized", xform(box((0, 0, 0.18), (0.14, 0.145, 0.045), taper=0.86), T), bevel=0.013, bevel_seg=3)
# airbox / tank core so the machine is never see-through
K.add(G, "plastic", loft([ellipse_ring((0, y, z), rx, rz, 14, "y", 3.2) for y, z, rx, rz in
                          ((0.27, 0.85, 0.05, 0.05), (0.2, 0.83, 0.085, 0.085), (0.02, 0.8, 0.098, 0.095), (-0.16, 0.76, 0.085, 0.12), (-0.36, 0.78, 0.075, 0.09), (-0.52, 0.84, 0.065, 0.045))]), sub=1)
K.add(G, "paint3", loft([ellipse_ring((0, y, z), rx, rz, 14, "y", 2.6) for y, z, rx, rz in
                         ((0.32, 0.905, 0.045, 0.03), (0.25, 0.915, 0.085, 0.045), (0.12, 0.915, 0.09, 0.05), (0.0, 0.9, 0.07, 0.045))]), sub=2)
K.add(G, "alloy", cyl((0, 0.2, 0.95), (0, 0.2, 0.972), 0.03, 0.027, seg=16), bevel=0.003)
# seat with gripper ribs
seat = []
for y, z, w, h in ((0.19, 0.945, 0.052, 0.02), (0.1, 0.942, 0.066, 0.034), (-0.06, 0.93, 0.077, 0.042), (-0.24, 0.925, 0.086, 0.044), (-0.42, 0.936, 0.086, 0.04), (-0.56, 0.95, 0.075, 0.03), (-0.64, 0.957, 0.055, 0.014)):
    seat.append(ellipse_ring((0, y, z - h * 0.35), w, h, 14, "y", 3.0))
K.add(G, "seat", loft(seat), sub=2)
for i in range(11):
    y = 0.03 - i * 0.047
    K.add(G, "seat", tube([(-0.074, y, 0.938), (-0.05, y, 0.9585 + 0.004), (0, y, 0.9605 + 0.005), (0.05, y, 0.9585 + 0.004), (0.074, y, 0.938)], 0.0042, 5, 3))
# radiators
for s in (-1, 1):
    M = Matrix.Translation((0.112 * s, 0.25, 0.72)) @ Matrix.Rotation(-0.16 * s, 4, "Z") @ Matrix.Rotation(0.12, 4, "X")
    K.add(G, "engine", xform(box((0, 0, 0), (0.088, 0.036, 0.24)), M), bevel=0.006)
    for i in range(9):
        K.add(G, "plastic", xform(box((0, 0.024, -0.1 + i * 0.025), (0.092, 0.012, 0.007), Matrix.Rotation(0.5, 3, "X")), M))
for s in (-1, 1):
    P = lambda x, y, z: V((x * s, y, z))  # noqa: E731

    def panel(rows, mat, uv=None, **kw):
        bm = grid(rows)
        bm.normal_update()
        if sum(f.normal.x * s for f in bm.faces) < 0:
            bmesh.ops.reverse_faces(bm, faces=bm.faces)
        K.add(G, mat, bm, solid=0.006, solid_offset=-1, sub=2, crisp=True, uv=uv, **kw)

    # shroud: long blade raking forward and down off the tank
    panel([
        [P(0.150, 0.500, 0.800), P(0.190, 0.485, 0.768), P(0.192, 0.455, 0.725), P(0.172, 0.425, 0.690)],
        [P(0.150, 0.385, 0.872), P(0.192, 0.370, 0.800), P(0.196, 0.345, 0.715), P(0.172, 0.325, 0.612)],
        [P(0.124, 0.245, 0.922), P(0.172, 0.225, 0.830), P(0.180, 0.205, 0.720), P(0.158, 0.195, 0.560)],
        [P(0.100, 0.105, 0.936), P(0.138, 0.085, 0.850), P(0.148, 0.070, 0.750), P(0.142, 0.075, 0.640)],
        [P(0.086, -0.085, 0.922), P(0.108, -0.095, 0.872), P(0.122, -0.100, 0.812), P(0.126, -0.105, 0.765)],
    ], "plate", uv=lambda p: atlas(0, 0, 0.5 - s * (p.y - 0.2) / 0.62, (p.z - 0.55) / 0.4))
    # side number panel, tucked under the seat
    panel([
        [P(0.106, -0.085, 0.862), P(0.130, -0.095, 0.780), P(0.136, -0.110, 0.670), P(0.128, -0.130, 0.560)],
        [P(0.104, -0.250, 0.872), P(0.132, -0.260, 0.795), P(0.140, -0.270, 0.705), P(0.132, -0.285, 0.610)],
        [P(0.100, -0.430, 0.892), P(0.126, -0.440, 0.835), P(0.133, -0.445, 0.765), P(0.126, -0.445, 0.690)],
        [P(0.092, -0.660, 0.922), P(0.106, -0.660, 0.890), P(0.111, -0.650, 0.850), P(0.106, -0.630, 0.808)],
    ], "plate", uv=lambda p: atlas(1, 1, 0.5 - s * (p.y + 0.37) / 0.62, (p.z - 0.55) / 0.38))
# rear fender
rows = []
for y, z, w, a in ((-0.46, 0.905, 0.082, 0.012), (-0.6, 0.93, 0.092, 0.02), (-0.76, 0.962, 0.092, 0.024), (-0.92, 0.998, 0.08, 0.02), (-1.04, 1.03, 0.058, 0.012)):
    rows.append([V((-w, y, z - a - 0.028)), V((-w * 0.94, y, z - a * 0.4)), V((-w * 0.42, y, z + a * 0.35)), V((-w * 0.2, y, z + a)),
                 V((w * 0.2, y, z + a)), V((w * 0.42, y, z + a * 0.35)), V((w * 0.94, y, z - a * 0.4)), V((w, y, z - a - 0.028))])
K.add(G, "paint1", grid(rows), solid=0.005, sub=2, crisp=True)
# exhaust: header sweep, mid pipe, silencer
K.add(G, "titanium", tube([(0.035, 0.18, 0.59), (0.05, 0.27, 0.575), (0.09, 0.305, 0.5), (0.135, 0.25, 0.445), (0.158, 0.12, 0.47), (0.152, -0.02, 0.56), (0.14, -0.16, 0.66), (0.135, -0.28, 0.725)], [0.019, 0.02, 0.022, 0.022, 0.022, 0.023, 0.024, 0.026], 12, 6))
K.add(G, "alloy", tube([(0.137, -0.27, 0.72), (0.14, -0.32, 0.748), (0.148, -0.66, 0.862), (0.15, -0.71, 0.879)], [0.028, 0.047, 0.047, 0.03], 16, 1), sharp=50)
K.add(G, "plastic", tube([(0.148, -0.66, 0.862), (0.15, -0.725, 0.884)], [0.0485, 0.034], 16))
K.add(G, "rubber", cyl((0.15, -0.715, 0.8815), (0.1505, -0.735, 0.889), 0.018, seg=12))
K.add(G, "titanium", tube([(0.166, 0.13, 0.5), (0.176, 0.05, 0.53), (0.17, -0.02, 0.59)], 0.012, per=3, square=(0.012, 0.05)), bevel=0.004)
# shock + coil spring
s0, s1 = V((0, -0.13, 0.74)), V((0, -0.23, 0.42))
K.add(G, "steel", cyl(s0, s1, 0.017, seg=10))
sx = (s1 - s0).normalized()
a, b = frame_from(sx)
coil = []
for i in range(73):
    t = i / 72
    ang = t * math.tau * 6
    coil.append(s0 + (s1 - s0) * (0.22 + 0.7 * t) + (a * math.cos(ang) + b * math.sin(ang)) * 0.038)
K.add(G, "paint1", tube(coil, 0.0068, 6))
K.add(G, "anodized", cyl(V((0.075, -0.15, 0.62)), V((0.075, -0.17, 0.7)), 0.021, seg=12))
# skid plate, pedals, chain guide, kill the gaps
K.add(G, "plastic", grid([[V((-0.1, 0.27, 0.33)), V((-0.075, 0.285, 0.275)), V((0.075, 0.285, 0.275)), V((0.1, 0.27, 0.33))],
                          [V((-0.115, 0.1, 0.27)), V((-0.08, 0.1, 0.228)), V((0.08, 0.1, 0.228)), V((0.115, 0.1, 0.27))],
                          [V((-0.11, -0.1, 0.28)), V((-0.08, -0.1, 0.242)), V((0.08, -0.1, 0.242)), V((0.11, -0.1, 0.28))]]), solid=0.006, sub=2)
K.add(G, "alloy", tube([(-0.13, 0.0, 0.38), (-0.15, 0.06, 0.385), (-0.155, 0.1, 0.38)], 0.006, 6, 3))
K.add(G, "alloy", cyl((-0.15, 0.1, 0.38), (-0.185, 0.1, 0.38), 0.008, seg=8))
K.add(G, "alloy", tube([(0.13, -0.06, 0.34), (0.155, 0.02, 0.325), (0.16, 0.1, 0.345)], 0.0065, 6, 3))
K.add(G, "alloy", box((0.168, 0.105, 0.35), (0.04, 0.028, 0.008)), bevel=0.002)
K.add(G, "rubber", tube([(0.05, 0.22, 0.6), (0.1, 0.27, 0.6), (0.125, 0.255, 0.64)], 0.014, 8, 4))
K.add(G, "rubber", tube([(-0.05, 0.22, 0.6), (-0.1, 0.27, 0.6), (-0.125, 0.255, 0.64)], 0.014, 8, 4))
# front sprocket cover
K.add(G, "plastic", lathe([(0, -0.142), (0.03, -0.142), (0.04, -0.134), (0.043, -0.115)], (0, -0.095, 0.405), 16))

# ----------------------------------------------------------------- swingarm
G = "swingarm"
for s in (-1, 1):
    x = 0.105 * s
    K.add(G, "alloy", loft([ellipse_ring((x * 0.92, y, z), w, h, 12, "y", 4.0) for y, z, w, h in
                            ((-0.09, 0.405, 0.016, 0.028), (-0.2, 0.402, 0.019, 0.041), (-0.42, 0.378, 0.016, 0.034), (-0.64, 0.35, 0.013, 0.026), (-0.8, 0.342, 0.013, 0.027))]), bevel=0.004)
    K.add(G, "engine", box((x * 0.92 + 0.012 * s, -0.75, 0.342), (0.018, 0.07, 0.044)), bevel=0.004)
K.add(G, "alloy", box((0, -0.245, 0.4), (0.19, 0.06, 0.055)), bevel=0.012)
K.add(G, "steel", cyl((-0.12, PIVOT.y, PIVOT.z), (0.12, PIVOT.y, PIVOT.z), 0.014, seg=10))
K.add(G, "engine", box((0.082, -0.63, 0.41), (0.034, 0.08, 0.04), Matrix.Rotation(-0.25, 3, "X")), bevel=0.008)
K.add(G, "plastic", box((-0.078, -0.63, 0.262), (0.028, 0.11, 0.05)), bevel=0.01)
# chain as individual links
cx = -0.078
c0, r0 = V((cx, -0.095, 0.405)), 0.036
c1, r1 = V((cx, AXR.y, AXR.z)), 0.105
d = (c1 - c0)
L = V((0, d.y, d.z)).length
ang = math.atan2(d.z, d.y)
off = math.acos((r0 - r1) / L)
path = []
A0, A1 = ang + off, ang + math.tau - off
for i in range(9):  # around the small sprocket
    t = A0 + (A1 - A0) * i / 8
    path.append(c0 + V((0, math.cos(t), math.sin(t))) * r0)
for i in range(17):
    t = A1 - math.tau + (A0 - (A1 - math.tau)) * i / 16
    path.append(c1 + V((0, math.cos(t), math.sin(t))) * r1)
total = sum((path[(i + 1) % len(path)] - path[i]).length for i in range(len(path)))
links = 92
step = total / links
bm = bmesh.new()
seg_i, seg_t = 0, 0.0
for k in range(links):
    dist = k * step
    acc = 0
    for i in range(len(path)):
        p, q = path[i], path[(i + 1) % len(path)]
        l = (q - p).length
        if acc + l >= dist:
            pos = p + (q - p) * ((dist - acc) / l)
            a = math.atan2((q - p).z, (q - p).y)
            b = box((0, 0, 0), (0.013 if k % 2 else 0.009, step * 1.05, 0.0105))
            b.transform(Matrix.Translation(pos) @ Matrix.Rotation(a, 4, "X"))
            me = bpy.data.meshes.new("l")
            b.to_mesh(me)
            b.free()
            bm.from_mesh(me)
            bpy.data.meshes.remove(me)
            break
        acc += l
K.add(G, "steel", bm)

# ----------------------------------------------------------------- assemble
steerM = Matrix.Translation(HEAD) @ Matrix.Rotation(RAKE, 4, "X")
objs = {
    "chassis": K.join("chassis", matrix=Matrix.Identity(4)),
    "steer": K.join("steer", matrix=steerM),
    "forkLower": K.join("forkLower", matrix=Matrix.Translation(AXF) @ Matrix.Rotation(RAKE, 4, "X")),
    "wheelF": K.join("wheelF", matrix=Matrix.Translation(AXF)),
    "swingarm": K.join("swingarm", matrix=Matrix.Translation(PIVOT)),
    "wheelR": K.join("wheelR", matrix=Matrix.Translation(AXR)),
}
bpy.context.view_layer.update()
for name, o in objs.items():
    print("TRIS", name, tri_count([o]))
bake_ao(list(objs.values()), samples=20, distance=0.35, lo=0.3)
export("bike", list(objs.values()))
if preview_wanted():
    render("bike_side", (3.4, 0.0, 0.95), (0, 0, 0.6), 55)
    render("bike_34", (-1.9, 2.2, 1.35), (0, 0.02, 0.6), 52)
decimated(list(objs.values()), {"chassis": 0.2, "steer": 0.28, "forkLower": 0.45, "wheelF": 0.34, "swingarm": 0.3, "wheelR": 0.34})
print("LOD TRIS", tri_count(list(objs.values())))
export("bike_lod", list(objs.values()))
if preview_wanted():
    render("bike_lod", (1.6, -2.3, 1.5), (0, -0.05, 0.6), 52)
