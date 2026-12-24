"""Spectators, facing -y. Shirts, skin, trousers and hair are coloured per person in the game."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *  # noqa: E402,F403

reset()


def ring(c, rx, ry, n=14, p=2.3, front=0.0):
    """Body cross-section; `front` pushes the chest or belly out."""
    out = []
    for k in range(n):
        t = math.tau * k / n
        ct, st = math.cos(t), math.sin(t)
        x, y = math.copysign(abs(ct) ** (2 / p), ct) * rx, math.copysign(abs(st) ** (2 / p), st) * ry
        out.append(V(c) + V((x, y - (front if st < 0 else 0) * abs(st), 0)))
    return out


def limb(mat, pts, r, seg=8, per=3, **kw):
    A(mat, tube(pts, r, seg, per), sharp=70, **kw)


def hand(at, d, thumb, fist=False):
    """Mitten with a thumb: enough at trackside distance."""
    at, d = V(at), V(d).normalized()
    a, b = frame_from(d)
    l = 0.055 if fist else 0.095
    A("skin", loft([[at + d * q * l + (a * math.cos(t) * w + b * math.sin(t) * h) for t in [math.tau * k / 8 for k in range(8)]] for q, w, h in ((-0.35, 0.026, 0.022), (0.1, 0.038, 0.022 if not fist else 0.034), (0.7, 0.036, 0.016 if not fist else 0.036), (1.05, 0.02, 0.008 if not fist else 0.022))]), sharp=70)
    limb("skin", [at + a * thumb * 0.028, at + a * thumb * 0.05 + d * 0.03, at + a * thumb * 0.045 + d * 0.06], [0.013, 0.012, 0.007], 5, 2)


# skull by height: (height, centre y, half width, half depth)
SKULL = [(-0.112, -0.042, 0.026, 0.028), (-0.09, -0.024, 0.05, 0.062), (-0.05, -0.006, 0.066, 0.086), (0.0, 0.0, 0.074, 0.096), (0.05, 0.004, 0.077, 0.099), (0.09, 0.008, 0.068, 0.088), (0.118, 0.01, 0.046, 0.06), (0.132, 0.011, 0.016, 0.022)]


def skull(h):
    for a, b in zip(SKULL, SKULL[1:]):
        if h <= b[0]:
            t = max(0, (h - a[0]) / (b[0] - a[0]))
            return [a[i] + (b[i] - a[i]) * t for i in range(1, 4)]
    return SKULL[-1][1:]


def shell(mat, low, d, n=16, rows=5, lift=1.0, sharp=80):
    """Hair or a hat: a skin `d` off the skull, from the edge low(angle) up to the crown. Angle 0 is their left, pi/2 the back."""
    out = []
    for j in range(rows + 2):
        row = []
        for k in range(n):
            t = math.tau * k / n
            h0 = low(t)
            q = max(0, j - 1) / rows
            h = h0 + (0.132 - h0) * (1 - (1 - q) ** 1.6)
            y, rx, ry = skull(h)
            off = -0.004 if j == 0 else d * (1 + 0.25 * math.sin(math.pi * q))
            row.append(V((math.cos(t) * (rx + off), y + math.sin(t) * (ry + off), h + (d * lift * q if j else 0))))
        out.append(row)
    A(mat, loft(out), sharp=sharp)


def back(t):
    """0 at the face, 1 at the back of the head."""
    return max(0.0, min(1.0, (math.sin(t) + 0.35) / 0.8))


def head(z, hair, hat=None, shades=False, beard=False, turn=0.0, shout=False):
    with place(0, -0.012, z, turn):
        A("skin", loft([ring((0, 0.014, -0.18), 0.06, 0.06, 10), ring((0, 0.004, -0.07), 0.05, 0.054, 10)], caps=False), sharp=80)
        # the crown is left out: hair or a hat always covers it
        A("skin", loft([ring((0, y, h), rx, ry, 14, 2.1) for h, y, rx, ry in SKULL[:6]]), sharp=80)
        A("skin", loft([[V((x * k, y, h)) for x, y in ((-0.014, -0.088 - o), (0.014, -0.088 - o), (0.009, -0.09 - o * 1.5), (-0.009, -0.09 - o * 1.5))] for h, o, k in ((0.028, 0.002, 0.7), (-0.012, 0.016, 1.1), (-0.024, 0.006, 1.0))]), sharp=80)
        for s in (-1, 1):
            A("skin", ico((s * 0.078, 0.008, -0.006), 0.021, 1, (0.42, 0.8, 1.25)), sharp=180)
            if not shades:
                A("canvas", ico((s * 0.029, -0.083, 0.016), 0.0105, 1, (1.25, 0.6, 0.7)), sharp=180)
                A("black", ico((s * 0.029, -0.0895, 0.0155), 0.0052, 1), sharp=180)
            A("hair", box((s * 0.03, -0.0935, 0.035), (0.032, 0.008, 0.006), Matrix.Rotation(s * -0.05, 3, "Y")))
        if shout:
            A("black", ico((0, -0.079, -0.056), 0.017, 1, (1.1, 0.6, 0.85)), sharp=180)
            A("canvas", box((0, -0.088, -0.0475), (0.022, 0.004, 0.005)))
        else:
            A("lip", tube([(-0.021, -0.083, -0.05), (-0.01, -0.0885, -0.0545), (0.01, -0.0885, -0.0545), (0.021, -0.083, -0.05)], 0.0035, 4, 2))
        if shades:
            for s in (-1, 1):
                A("glass", box((s * 0.033, -0.095, 0.014), (0.05, 0.012, 0.034)), bevel=0.008, bevel_seg=1)
                bar((s * 0.058, -0.09, 0.018), (s * 0.08, 0.01, 0.014), 0.0035, "black", 4)
            bar((-0.01, -0.099, 0.02), (0.01, -0.099, 0.02), 0.003, "black", 4)
        if beard:
            A("hair", loft([ring((0, y, h), rx, ry, 12, 2.1) for h, y, rx, ry in ((-0.13, -0.043, 0.024, 0.026), (-0.098, -0.026, 0.056, 0.069), (-0.066, -0.01, 0.0685, 0.088), (-0.05, -0.004, 0.066, 0.082))]), sharp=80)
        # hairline: high on the brow, down past the ears, onto the neck
        if hair == "long":
            rows = []
            for h, r, y in ((0.06, 0.092, 0.012), (-0.02, 0.096, 0.016), (-0.12, 0.094, 0.026), (-0.2, 0.1, 0.034), (-0.245, 0.09, 0.036)):
                rows.append([V((math.cos(t) * r, y + math.sin(t) * r * 1.08, h + 0.008 * math.cos(t * 7))) for t in [-0.42 + (math.pi + 0.84) * k / 11 for k in range(12)]])
            A("hair", grid(rows), solid=0.018, sharp=80)
        if hat is None:
            shell("hair", lambda t: 0.062 - 0.135 * back(t) + 0.012 * math.cos(t) ** 2 * (math.sin(t) < 0), 0.013, 18, 5, 1.3)
        else:
            shell("hair", lambda t: 0.055 - 0.125 * back(t), 0.007, 14, 2, 0.2)
        if hat in ("cap", "back"):
            m, f = ("cap", -1) if hat == "cap" else ("tint", 1)
            shell(m, lambda t: 0.042, 0.014, 18, 5, 1.2)
            A(m, grid([[V((math.sin(t) * 0.078 * (1 - 0.12 * q), 0.008 + f * (0.09 + math.cos(t) * 0.02 + q * 0.07 * math.cos(t * 0.8)), 0.047 - 0.02 * q - 0.02 * math.sin(t) ** 2)) for t in [-1.25 + 2.5 * k / 8 for k in range(9)]] for q in (0, 0.5, 1)]), solid=0.006, sharp=80)
            A(m, ico((0, 0.01, 0.15), 0.007, 1), sharp=180)
        if hat == "sun":
            shell("straw", lambda t: 0.044, 0.018, 18, 5, 1.0)
            A("straw", lathe([(0.088, 0.052), (0.15, 0.04), (0.205, 0.055)], (0, 0.008, 0), 24, "z"), solid=0.007, sharp=60)
            A("black", loft([ring((0, 0.006, h), 0.098, 0.12, 18, 2.0) for h in (0.05, 0.068)], caps=False), sharp=60)
        if hat == "beanie":
            shell("cap", lambda t: 0.03 - 0.03 * back(t), 0.017, 18, 5, 1.6)
            A("cap", loft([[V((math.cos(t) * (0.077 + o), 0.004 + math.sin(t) * (0.099 + o), h - 0.03 * back(t))) for t in [math.tau * k / 18 for k in range(18)]] for h, o in ((0.022, 0.014), (0.028, 0.024), (0.052, 0.024), (0.058, 0.014))], caps=False), sharp=60)


COL["cap"] = ("2b2f38", 0.9, 0, "cloth")


def person(name, arms, legs="jeans", top="tee", stance=0.0, **face):
    """arms(side) -> elbow, wrist, hand direction, fist?  Side -1 is their right."""
    hem = 0.83 if top != "hoodie" else 0.87
    for s in (-1, 1):
        hip, knee, ank = V((s * 0.082, 0.008, 0.9)), V((s * (0.104 + stance), -0.022, 0.5)), V((s * (0.114 + stance * 1.6), 0.02, 0.085))
        if legs == "jeans":
            limb("pants", [hip, hip.lerp(knee, 0.5) + V((0, -0.008, 0)), knee, knee.lerp(ank, 0.45) + V((0, 0.012, 0)), ank + V((0, 0, 0.02)), ank - V((0, 0, 0.03))], [0.086, 0.082, 0.065, 0.062, 0.057, 0.062], 9, 2)
        else:
            limb("pants", [hip, hip.lerp(knee, 0.5), knee + V((0, 0, 0.05))], [0.088, 0.092, 0.086], 10, 2)
            limb("skin", [knee + V((0, 0, 0.12)), knee, knee.lerp(ank, 0.35) + V((0, 0.02, 0)), ank + V((0, 0.004, 0.06))], [0.056, 0.049, 0.053, 0.034], 8, 2)
            limb("canvas", [ank + V((0, 0.004, 0.13)), ank + V((0, 0, 0.0))], [0.041, 0.04], 8, 1)
        # shoe: upper, sole, toe-cap
        x = ank.x
        turn = s * 0.16
        with place(x, 0.02, 0, -turn):
            A("shoe", loft([[V((q[0] * w, y + q[1] * 0.0, 0.028 + (q[1] + 1) / 2 * h)) for q in [(math.cos(t), math.sin(t)) for t in [math.tau * k / 10 for k in range(10)]]] for y, w, h in ((0.062, 0.03, 0.07), (0.04, 0.042, 0.1), (-0.02, 0.045, 0.085), (-0.1, 0.049, 0.058), (-0.165, 0.042, 0.046), (-0.195, 0.022, 0.034))]), sharp=60)
            A("canvas", loft([ring((0, -0.066, h), 0.052, 0.136, 14, 2.6) for h in (0.0, 0.03)]), sharp=50)
    A("pants", loft([ring((0, 0.008, z), rx, ry, 14, 2.5) for z, rx, ry in ((0.84, 0.158, 0.104), (0.92, 0.16, 0.108), (0.985, 0.15, 0.104))]), sharp=70)
    w = 1.0 if top != "hoodie" else 1.07
    # hem, waist, chest, then shoulders sloping up to the neck
    body = [(hem, 0.006, 0.183, 0.126, 0.004), (hem + 0.06, 0.004, 0.178, 0.123, 0.006), (1.03, 0.0, 0.166, 0.116, 0.012), (1.15, -0.002, 0.168, 0.115, 0.016), (1.28, 0.0, 0.18, 0.116, 0.02), (1.37, 0.006, 0.182, 0.107, 0.012), (1.42, 0.01, 0.162, 0.094, 0.004), (1.455, 0.012, 0.122, 0.08, 0.0), (1.482, 0.013, 0.08, 0.068, 0.0), (1.492, 0.013, 0.063, 0.061, 0.0)]
    A("shirt", loft([ring((0, y, z), rx * w, ry * w, 16, 2.35, f) for z, y, rx, ry, f in body], caps=False), sharp=75, grain=(0, 0, 1))
    A("shirt", tube([(0.068 * math.cos(t), 0.012 + 0.066 * math.sin(t), 1.489 + 0.008 * math.sin(t)) for t in [math.tau * k / 12 for k in range(12)]], 0.0075, 5, closed=True), sharp=80)
    if top == "hoodie":
        A("shirt", tube([(-0.12, 0.03, 1.47), (-0.1, 0.11, 1.46), (0, 0.145, 1.44), (0.1, 0.11, 1.46), (0.12, 0.03, 1.47)], 0.045, 8, 4), sharp=80)
        for s in (-1, 1):
            bar((s * 0.03, -0.108, 1.45), (s * 0.034, -0.142, 1.29), 0.0045, "canvas", 4)
        A("shirt", loft([ring((0, 0.004, z), 0.189, 0.136, 18, 2.35) for z in (hem - 0.02, hem + 0.035)]), sharp=60)
    if top == "vest":
        A("cap", loft([ring((0, y, z), rx * 1.06, ry * 1.09, 18, 2.35, f) for z, y, rx, ry, f in body[1:6]], caps=False), solid=0.012, sharp=70)
        A("shirt", box((0, -0.147, 1.14), (0.075, 0.02, 0.52)))
    if top == "pack":
        A("cap", loft([ring((0, 0.185, z), rx, ry, 12, 3.2) for z, rx, ry in ((0.98, 0.12, 0.05), (1.02, 0.135, 0.075), (1.3, 0.13, 0.075), (1.4, 0.1, 0.05))]), sharp=60)
        for s in (-1, 1):
            limb("cap", [(s * 0.1, 0.13, 1.4), (s * 0.115, 0.0, 1.475), (s * 0.115, -0.115, 1.36), (s * 0.13, -0.09, 1.12), (s * 0.13, 0.12, 1.03)], [0.016] * 5, 5, 4)
    for s in (-1, 1):
        elbow, wrist, d, fist = arms(s)
        sh, e, h = V((s * 0.168 * w, 0.008, 1.395)), V(elbow), V(wrist)
        long = top == "hoodie"
        # the sleeve grows out of the shoulder line instead of being stuck on
        inner, cap = V((s * 0.105, 0.01, 1.4)), sh.lerp(e, 0.1) + V((s * 0.006, 0, 0.004))
        if long:
            limb("shirt", [inner, cap, sh.lerp(e, 0.55), e, e.lerp(h, 0.5), h.lerp(e, 0.08)], [0.056, 0.07, 0.061, 0.055, 0.05, 0.042], 10, 2)
        else:
            limb("shirt", [inner, cap, sh.lerp(e, 0.42), sh.lerp(e, 0.68)], [0.054, 0.066, 0.06, 0.062], 10, 2)
            limb("skin", [sh.lerp(e, 0.5), e, e.lerp(h, 0.4), h], [0.046, 0.04, 0.041, 0.027], 8, 2)
        hand(h + V(d).normalized() * 0.02, d, -s, fist)
    head(1.655, **face)
    end(name, 0.2)


COL["lip"] = ("8a4a3e", 0.6, 0, "none")
COL["shoe"] = ("3a3d44", 0.7, 0, "none")

person("fan_a", lambda s: ((s * 0.34, -0.06, 1.62), (s * 0.27, -0.12, 1.86), (s * -0.08, -0.05, 1), s < 0), "jeans", "tee", 0.02, hair="short", shout=True)
person("fan_b", lambda s: ((s * 0.25, -0.02, 1.13), (s * 0.045, -0.24, 1.23), (-s * 0.35, -0.3, 0.9), False), "jeans", "tee", 0.0, hair="short", hat="cap", shades=True)
person("fan_c", lambda s: ((0.33, -0.05, 1.63), (0.4, -0.1, 1.89), (0.1, 0, 1), True) if s > 0 else ((-0.24, 0.03, 1.12), (-0.2, -0.17, 0.98), (0.4, -0.7, -0.2), False), "shorts", "vest", 0.03, hair="short", hat="back", beard=True, shout=True)
person("fan_d", lambda s: ((0.27, 0.05, 1.14), (0.15, -0.05, 0.99), (-0.8, -0.3, -0.3), False) if s > 0 else ((-0.27, -0.14, 1.5), (-0.13, -0.24, 1.66), (0.5, 0.05, 0.8), False), "shorts", "tee", -0.01, hair="long", turn=0.25)
# filming on a phone
person("fan_e", lambda s: ((s * 0.23, -0.12, 1.24), (s * 0.06, -0.33, 1.47), (-s * 0.25, -0.15, 1), False), "jeans", "hoodie", 0.0, hair="short", hat="beanie")
person("fan_f", lambda s: ((0.25, 0.02, 1.13), (0.14, -0.24, 1.2), (-0.2, -0.9, 0.3), True) if s > 0 else ((-0.25, 0.03, 1.13), (-0.24, -0.1, 0.9), (0, -0.2, -1), False), "jeans", "pack", 0.01, hair="long", hat="sun", shades=True, turn=-0.2)

lods = ship("people", samples=20, distance=0.5, lo=0.36, crease=75)
if preview_wanted():
    for i, o in enumerate(DONE):
        o.location = (i * 0.95, 0, 0)
    for i, o in enumerate(lods):
        o.location = (i * 0.95, 1.6, 0)
    render("people", (2.4, -7, 1.7), (2.4, 0.4, 1.0), 48, (1700, 760), samples=32)
    render("people_face", (1.9, -2.2, 1.75), (1.4, 0, 1.55), 50, (1200, 560), samples=32)
