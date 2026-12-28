"""Helmet, goggles, peak, boots and gloves, sculpted as distance fields.

Every function returns a list of pieces: dict(slot, bone, p, t, n) per level of detail, in rest-pose metres."""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import numpy as np  # noqa: E402

from sdf import Grid, bisect, bump, decimate, pchip, smax, smin, step  # noqa: E402

HEAD = np.array((0, 0.016, 1.642))  # middle of the helmet


def rbox(x, y, hx, hy, r):
    """Rounded rectangle in two dimensions."""
    a, b = np.abs(x) - (hx - r), np.abs(y) - (hy - r)
    return np.sqrt(np.maximum(a, 0) ** 2 + np.maximum(b, 0) ** 2) + np.minimum(np.maximum(a, b), 0) - r


def poly(x, y, pts):
    """Signed distance to a polygon (negative inside)."""
    pts = np.asarray(pts, float)
    x, y = np.broadcast_arrays(x, y)
    d, inside = np.full(x.shape, 9.0, np.float32), np.zeros(x.shape, bool)
    for (ax, ay), (bx, by) in zip(pts, np.roll(pts, -1, 0)):
        ex, ey, wx, wy = bx - ax, by - ay, x - ax, y - ay
        k = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1)
        d = np.minimum(d, np.hypot(wx - ex * k, wy - ey * k))
        if ey:
            inside ^= ((ay > y) != (by > y)) & (x < ex * (y - ay) / ey + ax)
    return np.where(inside, -d, d)


def line(x, y, pts):
    """Distance to a polyline."""
    d = 9.0
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        ex, ey = bx - ax, by - ay
        k = np.clip(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey), 0, 1)
        d = np.minimum(d, np.hypot(x - ax - ex * k, y - ay - ey * k))
    return d


class Out:
    """Turns fields into pieces."""

    def __init__(self, grid, at, bone):
        self.g, self.at, self.bone, self.pieces = grid, np.asarray(at, float), bone, []

    def add(self, slot, f, hi, lo, shade=None, half=False, **extra):
        """hi, lo: triangles for the full and the light model (0 leaves it out). shade: the field that gives the normals."""
        g = self.g
        f = g.full(f)
        p, t = g.mesh(f)
        if not len(t):
            raise SystemExit(f"empty piece {slot}")
        grads = np.gradient(f if shade is None else g.full(shade), g.h)
        lods = []
        for want in (hi, lo):
            if not want:
                lods.append(None)
                continue
            q, u = decimate(p, t, want)
            if half:  # keep the right side; the caller mirrors it
                q, u = bisect(q, u, (0, 0, 0), (-1, 0, 0), drop=True)
            n = np.stack([g.sample(c, q) for c in grads], 1)
            if half:
                n[np.abs(q[:, 0]) < 1e-5, 0] = 0
            n /= np.maximum(1e-9, np.linalg.norm(n, axis=1, keepdims=True))
            lods.append((q + self.at, u, n))
        self.pieces.append(dict(slot=slot, bone=self.bone, lods=lods, **extra))


def mirrored(pieces):
    """The other half, or the left boot or glove."""
    out = []
    for e in pieces:
        lods = [None if l is None else (l[0] * (-1, 1, 1), l[1][:, ::-1], l[2] * (-1, 1, 1)) for l in e["lods"]]
        out.append({**e, "bone": e["bone"][:-1] + "L" if e["bone"][-1] == "R" and e["bone"] != "head" else e["bone"], "lods": lods, "left": True})
    return out


# ----------------------------------------------------------------------------- helmet

def port_of(g):
    """The opening for the goggles, laid out around the head: arc length and height."""
    u, v = np.arctan2(g.X, g.Y + 0.02) * 0.126, g.Z - 0.007
    p = rbox(u, v + 0.012 * np.abs(u / 0.13) ** 2, 0.139, 0.054, 0.034)
    return u, v, smax(p, -g.Y, 0.004)


def shell_of(g):
    X, Y, Z = g.X, g.Y, g.Z
    s = smin(g.ball((0, -0.014, 0.018), (0.127, 0.152, 0.134)), g.ball((0, -0.045, -0.04), (0.112, 0.122, 0.1)), 0.05)
    s = smin(s, g.ball((0, 0.012, -0.056), (0.119, 0.128, 0.078)), 0.04)
    # chin bar: half an oval ring, taller at the cheeks, drawn out to a point in front
    ry = 0.176 + 0.017 * bump(X, 0.045)
    q = (np.abs(X / 0.108) ** 2.5 + np.abs((Y - 0.01) / ry) ** 2.5) ** 0.4 + 1e-6
    ring = np.hypot(X, Y - 0.01) * (1 - 1 / q)
    f = step(0.02, 0.17, Y)
    bar = rbox(ring + 0.012, Z + 0.068 + 0.022 * f, 0.016, 0.05 - 0.013 * f, 0.013)
    s = smin(s, smax(bar, 0.03 - Y, 0.03), 0.02)
    return smax(s, -(Z + 0.122 + 0.012 * step(0.0, 0.16, Y) - 0.012 * step(-0.02, -0.14, Y)), 0.012), ring


def goggle_shape(g):
    """Outline of the goggles, and the curved surface they lie on."""
    X, Y = g.X, g.Y
    q = (np.abs(X / 0.108) ** 2.3 + np.abs(Y / 0.137) ** 2.3) ** (1 / 2.3) + 1e-6
    face = np.hypot(X, Y) * (1 - 1 / q)
    u, v = np.arctan2(X, Y + 0.01) * 0.122, g.Z - 0.004
    rim = rbox(u, v + 0.006 * (u / 0.1) ** 2, 0.106, 0.0445, 0.03)
    return smax(rim, -(np.hypot(u, v + 0.062) - 0.029), 0.014), face  # less the nose


def helmet():
    g = Grid((-0.15, -0.21, -0.155), (0.15, 0.23, 0.17), 0.0021)
    X, Y, Z = g.X, g.Y, g.Z
    s, ring = shell_of(g)
    plain = s
    side = step(0.035, 0.07, np.abs(X))
    # stepped panels, as pressed into a real shell
    s = s - 0.0045 * step(0.003, -0.003, poly(Y, Z, [(0.085, 0.083), (0.0, 0.06), (-0.09, 0.028), (-0.2, 0.012), (-0.2, 0.06), (-0.1, 0.088), (0.02, 0.118)])) * step(0.05, 0.075, np.abs(X))
    s = s - 0.004 * step(0.003, -0.003, poly(Y, Z, [(0.2, -0.082), (0.09, -0.066), (0.02, -0.06), (-0.07, -0.082), (-0.02, -0.108), (0.1, -0.112), (0.2, -0.12)])) * side
    # two ridges over the crown that end in a lip at the back
    ridge = np.abs(np.abs(X) - 0.034 - 0.014 * step(0.08, -0.12, Y))
    s = s - 0.0045 * step(0.012, 0.003, ridge) * step(0.05, 0.09, Z) - 0.0035 * step(0.026, 0.018, np.abs(X)) * step(0.06, 0.1, Z)
    s = s - 0.009 * bump(Z - 0.004 - 0.02 * bump(X, 0.06), 0.013) * step(-0.09, -0.15, Y)
    s = s + 0.003 * bump(line(Y, Z, [(-0.2, -0.028), (-0.08, -0.034), (0.03, -0.03), (0.07, -0.052)]), 0.003) * side
    # vents
    vents = 9.0
    for k in range(3):
        c = 0.112 + k * 0.022
        vents = np.minimum(vents, poly(Y, Z, [(c, -0.083), (c + 0.013, -0.083), (c + 0.003, -0.104), (c - 0.01, -0.104)]))
    vents = np.maximum(vents, 0.03 - np.abs(X))
    mouth = smax(rbox(X, Z + 0.09, 0.027 - 0.2 * np.clip(-0.09 - Z, 0, 0.05), 0.0125, 0.005), 0.12 - Y, 0.002)
    rear = np.maximum(rbox(np.abs(X) - 0.045, Z - 0.066, 0.017, 0.007, 0.005), Y + 0.06)
    brow = np.maximum(rbox(np.abs(X) - 0.03, Z - 0.093, 0.014, 0.006, 0.004), 0.05 - Y)
    holes = np.minimum(np.minimum(vents, mouth), np.minimum(rear, brow))
    s = smax(s, -np.maximum(holes, -(plain + 0.0095)), 0.0018)
    # hollow inside
    void = smin(g.ball((0, -0.012, 0.012), (0.109, 0.133, 0.116)), g.ball((0, 0.0, -0.075), (0.1, 0.118, 0.1)), 0.03)
    void = np.minimum(void, smax(ring + 0.027, 0.0 - Y, 0.01))
    s = smax(s, -void, 0.004)
    u, v, port = port_of(g)
    s = smax(s, -port, 0.005)
    o = Out(g, HEAD, "head")
    o.add("helmet", s, 4600, 1300, half=True, uv="helmet")
    o.add("goggle", smax(holes - 0.002, np.abs(plain + 0.009) - 0.0025, 0.001), 240, 0)
    # rubber edge around the opening
    o.add("goggle", smax(np.abs(port - 0.0005) - 0.0034, np.abs(plain + 0.0035) - 0.0065, 0.002), 520, 0)
    # padding behind the goggles and under the shell
    pad = smin(g.ball((0, -0.012, 0.01), (0.112, 0.136, 0.119)), g.ball((0, 0.0, -0.06), (0.103, 0.121, 0.075)), 0.03)
    pad = smax(smax(pad, -(Z + 0.108), 0.01), -g.ball((0, -0.01, -0.15), (0.07, 0.08, 0.1)), 0.01)
    o.add("goggle", pad, 320, 120)

    rim, face = goggle_shape(g)
    front = -Y + 0.02
    o.add("helmet2", smax(smax(smax(rim, -(rim + 0.0125), 0.003), np.abs(face + 0.004) - 0.0095, 0.0035), front, 0.002), 820, 220)
    o.add("goggle", smax(smax(smax(rim + 0.0035, -(rim + 0.014), 0.001), np.abs(face - 0.001) - 0.0062, 0.0015), front, 0.002), 380, 0)
    # the lens is a mirror, so it gets an even mesh: long thin triangles would show in it
    for level, h in enumerate((0.0068, 0.016)):
        e = Grid((-0.115, 0.01, -0.06), (0.115, 0.16, 0.07), h)
        r, f = goggle_shape(e)
        p, t = e.mesh(smax(np.maximum(r + 0.0125, np.abs(f + 0.012) - 0.013), 0.025 - e.Y, 0.001))
        n = g.normals(face, p)
        t = t[(n[t].mean(1) * np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]])).sum(1) > 0.2 * h * h]
        used, t = np.unique(t, return_inverse=True)
        lens = lens + [(p[used] + HEAD, t.reshape(-1, 3), n[used])] if level else [(p[used] + HEAD, t.reshape(-1, 3), n[used])]
    o.pieces.append(dict(slot="lens", bone="head", lods=lens))
    # strap with its clips
    mid = Z - 0.004 + 0.016 * step(0.03, -0.12, Y)
    strap = smax(smax(np.abs(plain - 0.0062) - 0.0022, np.abs(mid) - 0.0205, 0.0015), Y - 0.062, 0.001)
    o.add("goggle", strap, 560, 200, half=True, uv="strap")
    o.add("helmet2", smax(smax(np.abs(plain - 0.0055) - 0.005, rbox(Y - 0.072, mid, 0.02, 0.0235, 0.007), 0.0025), 0.04 - np.abs(X), 0.002), 220, 0)
    split = [e for e in o.pieces if e.get("uv")]
    return o.pieces + mirrored(split)


def peak():
    g = Grid((-0.135, -0.01, 0.02), (0.135, 0.28, 0.18), 0.0017)
    X, Y, Z = g.X, g.Y, g.Z
    a = np.abs(X)
    k = np.clip((Y - 0.05) / 0.215, 0, 1)
    top = 0.113 + 0.03 * np.sin(k * 2.2) - 0.012 * k
    wide = 0.103 - 0.028 * k**1.6
    z = top - 0.034 * (1 - 0.25 * k) * (a / wide) ** 2.6 + 0.0065 * step(0.017, 0.008, np.abs(a - 0.04 + 0.01 * k)) - 0.003 * step(0.03, 0.02, a)
    rim = smax(smax(a - wide, Y - 0.262 + 0.9 * (a / 1.0) ** 2 * 2.2, 0.02), 0.06 - 0.9 * a**2 * 3 - Y, 0.006)
    f = smax(np.abs(Z - z) * 0.93 - 0.0021, rim, 0.0016)
    # louvres near the forehead
    for i in range(2):
        f = smax(f, -np.maximum(rbox(a - 0.068, Y - 0.115 - i * 0.03 - (a - 0.068) * 0.5, 0.013, 0.005, 0.0045), np.abs(Z - z) - 0.01), 0.001)
    f = smax(f, -np.maximum(rbox(X, Y - 0.13, 0.013, 0.02, 0.006), np.abs(Z - z) - 0.01), 0.001)
    # arms reaching down to the screws beside the temples
    sh, _ = shell_of(g)
    arm = poly(Y, Z, [(0.1, 0.112), (0.06, 0.1), (0.018, 0.062), (0.022, 0.044), (0.04, 0.042), (0.075, 0.062), (0.125, 0.092)])
    arm = smax(smax(np.abs(sh - 0.0085) - 0.0024, arm, 0.0016), 0.06 - a, 0.002)
    o = Out(g, HEAD, "head")
    o.add("helmet2", smin(f, arm, 0.004), 1500, 360, uv="peak")
    screw = np.maximum(np.hypot(Y - 0.035, Z - 0.054) - 0.0085, np.abs(sh - 0.011) - 0.004)
    o.add("steel", np.maximum(screw, 0.05 - a), 90, 0)
    return o.pieces


# ------------------------------------------------------------------------------ boots

def boots():
    """The right boot, x pointing to the outside."""
    g = Grid((-0.082, -0.125, -0.006), (0.092, 0.235, 0.435), 0.002)
    X, Y, Z = g.X, g.Y, g.Z
    leg = g.tower(2, [(0.42, 0, -0.002, 0.066, 0.076), (0.36, 0, -0.008, 0.067, 0.079), (0.3, 0, -0.013, 0.064, 0.078), (0.22, 0, -0.008, 0.054, 0.067), (0.15, 0, -0.001, 0.049, 0.062), (0.08, 0, 0.006, 0.047, 0.062)], 2.4)
    foot = g.tower(1, [(-0.094, 0, 0.058, 0.03, 0.036), (-0.075, 0, 0.066, 0.039, 0.046), (-0.02, 0, 0.082, 0.045, 0.06), (0.05, 0, 0.068, 0.046, 0.046), (0.11, 0.003, 0.054, 0.051, 0.034), (0.17, 0.003, 0.047, 0.048, 0.027), (0.207, 0, 0.044, 0.034, 0.02)], 2.5, 0.014)
    b = smin(leg, foot, 0.034)
    top = g.lin((0, -0.2, 1), (0, 0, 0.392))
    b = smax(smax(b, top, 0.004), 0.024 - Z, 0.004)
    b = g.exact(b, 0.02)
    arc = np.arctan2(X, Y + 0.03) * 0.064
    # creases that let the ankle bend
    flex = 0
    for i in range(4):
        flex = flex + bump(Z - 0.118 - i * 0.017 - 0.24 * (Y - 0.05), 0.0032)
    base = b + 0.0026 * flex * step(0.02, 0.05, Y) * step(0.052, 0.034, np.abs(X))
    base = smax(base, -smax(b + 0.007, 0.3 - Z, 0.006), 0.002)
    o = Out(g, (0.105, 0, 0), "shinR")
    shaft = Z - 0.112 + 0.12 * (Y + 0.02)
    o.add("boot", smax(base, -shaft, 0.002), 760, 220)
    ankle = shaft - 0.012
    f = Out(g, (0.105, 0, 0), "footR")
    f.add("boot", smax(base, ankle, 0.002), 860, 260)

    def over(region, lift, soft=0.0022, extra=0.0):
        """A plate that follows the boot."""
        return smax(np.maximum(b - lift, -(b + 0.004)) + extra, region, soft)

    # shin guard with a raised spine, outer and inner calf guards
    half = pchip((0.1, 0.16, 0.25, 0.36, 0.42), (0.026, 0.03, 0.034, 0.04, 0.036))(Z)
    shin = smax(smax(np.abs(arc) - half, 0.163 - Z, 0.008), g.lin((0, -0.2, 1), (0, 0, 0.402)), 0.008)
    o.add("boot", smax(over(shin, 0.0066 + 0.003 * step(0.012, 0.005, np.abs(arc)) + 0.0012 * step(0.5, 0.9, np.sin(Z * 190))), -Y - 0.01, 0.002), 520, 150)
    calf = poly(Y, Z, [(0.03, 0.375), (-0.09, 0.372), (-0.1, 0.27), (-0.075, 0.17), (-0.03, 0.15), (0.016, 0.2), (0.022, 0.28)])
    o.add("boot2", smax(over(calf, 0.0052 + 0.0014 * step(0.004, 0.0, np.abs((Y * 0.5 + Z) % 0.022 - 0.011) - 0.003) * step(-0.012, -0.02, calf)), 0.012 - np.abs(X), 0.002), 420, 140)
    # soft collar that closes the gap around the trouser leg
    o.add("boot2", smax(smax(np.abs(top + 0.001) - 0.0125, b - 0.003, 0.004), -(b + 0.021), 0.004), 280, 70)
    # hinge: a stepped disc each side
    for sx in (1, -1):
        x0 = 0.049 * sx
        d = np.hypot(Y - 0.0, Z - 0.112)
        f.add("helmet2", smax(d - 0.021, np.abs(X - x0) - 0.0085 + 0.0035 * step(0.0125, 0.0105, d) - 0.0045 * step(0.0065, 0.0045, d), 0.002), 200, 50 if sx > 0 else 0)
    # heel cup and toe guard
    f.add("boot2", over(smax(Y + 0.045 - 0.3 * (Z - 0.05), Z - 0.105, 0.01), 0.0048), 220, 70)
    f.add("boot2", over(smax(0.152 + 0.9 * (Z - 0.05) - Y, Z - 0.07, 0.008), 0.0045), 300, 90)
    # straps over the shin, each with a buckle outside
    for h, t, w in ((0.343, 0.10, 0.0115), (0.283, 0.12, 0.0115), (0.222, 0.16, 0.011)):
        band = Z - h - t * (Y - 0.02)
        reach = smax(np.abs(band) - w, -0.02 - Y, 0.004)
        o.add("goggle", smax(over(smax(reach, -X - 0.05, 0.004), 0.0125), -(b - 0.003), 0.001), 120, 0)
        yb = 0.018
        zb = h + t * (yb - 0.02)
        probe = np.array([[x, yb, zb] for x in np.arange(0.02, 0.09, 0.0005)])
        xb = probe[np.argmin(np.abs(g.sample(b, probe)))][0] + 0.0125
        c, sn = np.cos(np.arctan(t)), np.sin(np.arctan(t))
        rot = np.array(((1, 0, 0), (0, c, -sn), (0, sn, c)))
        o.add("steel", smax(g.box((xb, yb, zb), (0.0055, 0.0175, w + 0.002), 0.0022, rot), -g.box((xb + 0.006, yb, zb), (0.004, 0.0115, w * 0.45), 0.001, rot), 0.001), 84, 12)
    # sole
    wide = pchip((-0.105, -0.095, -0.07, -0.02, 0.05, 0.11, 0.17, 0.2, 0.216), (0.012, 0.027, 0.039, 0.041, 0.043, 0.053, 0.049, 0.036, 0.012))(Y)
    sole = smax(np.abs(X - 0.002) - wide, np.maximum(-0.103 - Y, Y - 0.215), 0.004)
    tread = 0.006 * step(0.2, 0.6, np.sin(Y * 260)) * step(0.014, 0.01, Z) + 0.004 * bump(Y - 0.02, 0.022) * step(0.02, 0.012, Z) * 3
    f.add("boot2", smax(smax(sole, np.abs(Z - 0.0165) - 0.0145, 0.004) + tread * 0.9, sole, 0.001), 420, 110)
    return o.pieces + f.pieces


# ----------------------------------------------------------------------------- gloves

def gloves():
    """The right hand, closed around a grip that runs along y at (0.085, -0.028)."""
    g = Grid((-0.062, -0.062, -0.082), (0.142, 0.08, 0.044), 0.0014)
    X, Y, Z = g.X, g.Y, g.Z
    palm = g.box((0.045, -0.001, 0.001), (0.046, 0.041, 0.0175), 0.015)
    wrist = g.tower(0, [(-0.05, 0, 0, 0.034, 0.031), (-0.02, 0, 0, 0.033, 0.029), (0.02, 0, 0, 0.034, 0.024)], 2.3)
    b = smin(palm, wrist, 0.02)
    fingers = 9.0
    for i in range(4):
        y = -0.0325 + i * 0.0212
        r = (0.0104, 0.0116, 0.0118, 0.0112)[i]
        k = (0.96, 1.0, 1.02, 0.98)[i]
        fingers = smin(fingers, g.chain([(0.072, y, 0.004), (0.085 + 0.027 * k, y, -0.002), (0.085 + 0.035 * k, y, -0.03), (0.1, y, -0.0565), (0.072, y, -0.053)], [r * 1.08, r * 1.06, r, r * 0.94, r * 0.86], 0.003), 0.0025)
    b = smin(b, fingers, 0.008)
    b = smin(b, g.chain([(0.02, 0.028, -0.004), (0.046, 0.05, -0.022), (0.07, 0.052, -0.045), (0.09, 0.034, -0.062)], [0.0165, 0.0142, 0.0128, 0.0108], 0.004), 0.009)
    # seams between the backs of the hand panels, and wrinkles at the joints
    b = b + 0.0016 * bump(np.abs(Y + 0.001) - 0.0105, 0.0016) * step(0.0, 0.012, Z) * step(0.07, 0.06, X) * step(0.005, 0.015, X)
    o = Out(g, (0.71, 0, 1.42), "handR")
    o.add("glove", smax(b, -(X + 0.032), 0.002), 1500, 360)
    # knuckle guard: one ribbed plate and a pad on every finger
    plate = smax(rbox(X - 0.066, Y + 0.001, 0.0125, 0.037, 0.006), -(Z - 0.004), 0.002)
    o.add("helmet2", smax(np.maximum(b - 0.0036 - 0.0016 * step(0.0, 0.5, np.cos(Y * 296 + 0.3)), -(b + 0.003)), plate, 0.0018), 240, 60)
    for i in range(4):
        y = -0.0325 + i * 0.0212
        f = g.box((0.1, y, 0.006), (0.0085, 0.0062, 0.02), 0.003, np.array(((0.95, 0, 0.3), (0, 1, 0), (-0.3, 0, 0.95))))
        o.add("helmet2", smax(np.maximum(b - 0.0026, -(b + 0.003)), f, 0.0015), 44, 0)
    # cuff and its tab
    cuff = g.tower(0, [(-0.056, 0, 0, 0.04, 0.0385), (-0.03, 0, 0, 0.0385, 0.036), (-0.012, 0, 0, 0.037, 0.0325)], 2.3, 0.003)
    o.add("goggle", smax(cuff + 0.0008 * (1 + np.sin(X * 900)), -(cuff + 0.0045), 0.001), 240, 70)
    o.add("helmet2", smax(np.maximum(cuff - 0.0028, -(cuff + 0.002)), rbox(X + 0.033, Y, 0.0095, 0.022, 0.004) + 9 * (Z < 0), 0.0015), 60, 0)
    return o.pieces


KIND = {"helmet": helmet, "peak": peak, "boots": lambda: (b := boots()) + mirrored(b), "gloves": lambda: (h := gloves()) + mirrored(h)}


def save_gear(path, pieces):
    """Persist sculpted gear pieces safely as NumPy arrays + UTF-8 JSON metadata (no pickle)."""
    meta = []
    arrays = {}
    for i, e in enumerate(pieces):
        entry = {k: v for k, v in e.items() if k != "lods"}
        lod_flags = []
        for level, lod in enumerate(e["lods"]):
            if lod is None:
                lod_flags.append(False)
            else:
                lod_flags.append(True)
                p, t, n = lod
                arrays[f"p_{i}_{level}"] = np.asarray(p)
                arrays[f"t_{i}_{level}"] = np.asarray(t)
                arrays[f"n_{i}_{level}"] = np.asarray(n)
        entry["lods"] = lod_flags
        meta.append(entry)
    arrays["meta"] = np.frombuffer(json.dumps(meta).encode("utf-8"), dtype=np.uint8)
    np.savez(path, **arrays)


def load_gear(path):
    """Load sculpted gear pieces from a safe .npz archive without enabling pickle."""
    with np.load(path, allow_pickle=False) as z:
        meta = json.loads(z["meta"].tobytes().decode("utf-8"))
        pieces = []
        for i, entry in enumerate(meta):
            piece = {k: v for k, v in entry.items() if k != "lods"}
            piece["lods"] = [
                (z[f"p_{i}_{level}"], z[f"t_{i}_{level}"], z[f"n_{i}_{level}"]) if has_lod else None
                for level, has_lod in enumerate(entry["lods"])
            ]
            pieces.append(piece)
        return pieces


if __name__ == "__main__":  # run by rider.py, one process per kind
    save_gear(os.path.join(HERE, "out", f"gear_{sys.argv[-1]}.npz"), KIND[sys.argv[-1]]())
