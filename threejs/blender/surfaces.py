"""Paint the shared surface textures: wood, bark, rust, straw, rock and so on.

Tiling layers stacked in one picture. Left half: colour multiplier (0.707 leaves a colour as it is, stored as a
square root). Right half: height, which the game turns into relief. Texture x runs along the grain.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np  # noqa: E402

from lib import HERE, SURF, bpy, math  # noqa: E402

N = 512
Y, X = np.mgrid[0:N, 0:N] / N


def step(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    return a + (b - a) * t


def noise(seed, beta=1.2, sx=1.0, sy=1.0, lo=1, hi=N):
    """Tiling noise with spectrum 1/f^beta; sx > 1 stretches it along x. Mean 0.5, mostly within 0..1."""
    w = np.fft.fft2(np.random.default_rng(seed).standard_normal((N, N)))
    fx, fy = np.fft.fftfreq(N) * N * sx, (np.fft.fftfreq(N) * N * sy)[:, None]
    f = np.sqrt(fx * fx + fy * fy)
    amp = np.where((f >= lo) & (f <= hi), np.maximum(f, 1) ** -beta, 0)
    n = np.fft.ifft2(w * amp).real
    return np.clip(0.5 + (n - n.mean()) / (n.std() * 5), 0, 1)


def pull(im, dx, dy):
    """Sample a tiling image at an offset, in tiles."""
    x, y = (X + dx) * N, (Y + dy) * N
    i, j = np.floor(x).astype(int), np.floor(y).astype(int)
    fx, fy = x - i, y - j
    a = lambda q, p: im[q % N, p % N]
    return mix(mix(a(j, i), a(j, i + 1), fx), mix(a(j + 1, i), a(j + 1, i + 1), fx), fy)


def cells(gx, gy, seed, warp=0.0, jitter=0.9):
    """Tiling cell pattern: nearest and second distance (in cells), a random number per cell, and offsets to its centre."""
    R = np.random.default_rng(seed)
    px, py, rid = (R.random((gy, gx)) for _ in range(3))
    u, v = X * gx, Y * gy
    if warp:
        u, v = u + (noise(seed + 1, 1.6) - 0.5) * warp * gx, v + (noise(seed + 2, 1.6) - 0.5) * warp * gy
    i, j = np.floor(u).astype(int), np.floor(v).astype(int)
    d1, d2, who = np.full((N, N), 9.0), np.full((N, N), 9.0), np.zeros((N, N))
    ox, oy = np.zeros((N, N)), np.zeros((N, N))
    for b in (-1, 0, 1):
        for a in (-1, 0, 1):
            ci, cj = (i + a) % gx, (j + b) % gy
            x = i + a + 0.5 + (px[cj, ci] - 0.5) * jitter - u
            y = j + b + 0.5 + (py[cj, ci] - 0.5) * jitter - v
            d = np.sqrt(x * x + y * y)
            near = d < d1
            d2 = np.where(near, d1, np.minimum(d2, d))
            ox, oy, who = np.where(near, x, ox), np.where(near, y, oy), np.where(near, rid[cj, ci], who)
            d1 = np.where(near, d, d1)
    return d1, d2, who, ox, oy


def strokes(n, ln, wd, seed, spread=0.3, angle=0.0, bow=0.0):
    """Lay n round strokes over each other. Returns height (later ones on top), a random number each, and cover."""
    R = np.random.default_rng(seed)
    H, W, C = np.zeros((N, N)), np.full((N, N), 0.5), np.zeros((N, N))
    for k in range(n):
        cx, cy, a = R.random() * N, R.random() * N, angle + R.normal(0, spread)
        l, w = R.uniform(*ln) * N / 2, R.uniform(*wd) * N / 2
        ex, ey = int(abs(math.cos(a)) * l + abs(math.sin(a)) * w + abs(bow) * l + 3), int(abs(math.sin(a)) * l + abs(math.cos(a)) * w + abs(bow) * l + 3)
        gy, gx = np.mgrid[-ey : ey + 1, -ex : ex + 1]
        p, q = gx * math.cos(a) + gy * math.sin(a), -gx * math.sin(a) + gy * math.cos(a)
        q = q + bow * R.uniform(-1, 1) * (p * p / l)
        r = 1 - (q / w) ** 2
        m = (r > 0) & (np.abs(p) < l)
        iy, ix = (gy[m] + int(cy)) % N, (gx[m] + int(cx)) % N
        H[iy, ix] = 0.35 * k / n + 0.6 * np.sqrt(r[m])
        W[iy, ix] = R.random()
        C[iy, ix] = 1
    return H, W, C


def rgb(*c):
    return np.array(c, dtype=float)[None, None, :]


def tint(t, a, b):
    """Blend two colour multipliers by a mask."""
    return mix(rgb(*a), rgb(*b), t[..., None])


def flat(k):
    return np.repeat(np.asarray(k)[..., None], 3, -1)


def s_none():
    n = noise(1, 1.4)
    return flat(0.93 + 0.14 * n), 0.5 + 0.06 * (noise(2, 0.6) - 0.5)


def s_paint():
    fade, fine = noise(3, 1.7), noise(4, 0.7)
    c = flat(0.86 + 0.24 * fade + 0.06 * (fine - 0.5))
    # chips down to rusty metal, gathered in patches, and thin scratches
    chip = step(0.785, 0.805, noise(5, 1.15) * 0.72 + noise(6, 1.8, lo=2) * 0.42 - 0.02)
    rim = step(0.75, 0.8, noise(5, 1.15) * 0.72 + noise(6, 1.8, lo=2) * 0.42 - 0.02)
    c = mix(c, tint(noise(7, 1.0), (0.42, 0.26, 0.2), (0.7, 0.42, 0.26)), chip[..., None])
    _, w, s = strokes(70, (0.04, 0.3), (0.002, 0.004), 8, 0.5)
    c = c * (1 + (s * (w - 0.35) * 0.35)[..., None])
    grime = step(0.5, 0.82, noise(9, 1.5, sx=0.4))
    c = c * mix(rgb(1, 1, 1), rgb(0.72, 0.66, 0.58), grime[..., None] * 0.55)
    return c, 0.62 - 0.2 * chip - 0.06 * rim + 0.02 * fine - 0.03 * s


def s_steel():
    d1, d2, k, _, _ = cells(13, 13, 11, 0.02)
    brush = noise(12, 0.5, sx=14)
    c = 0.84 + 0.2 * k + 0.16 * (brush - 0.5) - 0.1 * step(0.5, 0.8, noise(13, 1.5))
    spots = step(0.76, 0.84, noise(14, 1.1))
    return mix(flat(c), tint(noise(15, 1), (0.62, 0.45, 0.33), (0.9, 0.66, 0.48)), spots[..., None] * 0.8), 0.5 + 0.05 * (brush - 0.5) - 0.05 * spots


def s_rust():
    a, b = noise(21, 1.3), noise(22, 0.9)
    m = step(0.32, 0.68, a * 0.65 + b * 0.35)
    c = tint(m, (0.55, 0.46, 0.44), (1.4, 1.05, 0.72)) * flat(0.85 + 0.3 * noise(23, 0.5))
    run = step(0.55, 0.85, noise(24, 1.2, sx=9))
    c = c * mix(rgb(1, 1, 1), rgb(0.62, 0.5, 0.42), run[..., None] * 0.6)
    return c, 0.4 + 0.3 * m + 0.25 * (b - 0.5)


def s_wood():
    # growth rings drawn as wavy lines, bent round a few knots
    wob = (noise(31, 1.8, sx=5) - 0.5) * 0.34
    knots, bend = np.zeros((N, N)), np.zeros((N, N))
    R = np.random.default_rng(33)
    for kx, ky in R.random((4, 2)):
        x, y = (X - kx + 0.5) % 1 - 0.5, (Y - ky + 0.5) % 1 - 0.5
        r = np.sqrt((x * 0.62) ** 2 + y * y)
        bend += np.sign(y) * 0.05 * np.exp(-((r / 0.075) ** 2)) * (1 - np.exp(-((y / 0.012) ** 2)))
        knots = np.maximum(knots, 1 - step(0.018, 0.03, r + 0.008 * (noise(34, 1.0) - 0.5)))
    q = Y + wob - bend
    ring = 0.5 + 0.5 * np.cos(math.tau * (q * 17 + 0.9 * (noise(35, 1.5, sx=4) - 0.5)))
    fib = noise(36, 0.55, sx=22)
    late = ring ** 5
    crack, _, cc = strokes(34, (0.12, 0.6), (0.003, 0.007), 37, 0.02, bow=0.01)
    grey = step(0.35, 0.75, noise(38, 1.6, sx=3))
    c = tint(late, (1.12, 1.08, 1.02), (0.68, 0.6, 0.52)) * flat(0.76 + 0.48 * fib)
    c = mix(c, flat(c.mean(-1) * 0.98), grey[..., None] * 0.55)
    c = mix(c, rgb(0.3, 0.24, 0.2) * np.ones((N, N, 1)), knots[..., None] * 0.8)
    c = mix(c, rgb(0.26, 0.22, 0.2) * np.ones((N, N, 1)), cc[..., None] * 0.85)
    return c, 0.62 - 0.12 * late + 0.22 * (fib - 0.5) - 0.34 * cc - 0.06 * knots


def s_bark():
    # ridges braided along the trunk (x), broken across into plates, each plate flaking
    vein = lambda seed, sx, lo, hi, w: step(0.0, w, np.abs(noise(seed, 0.9, sx=sx, lo=lo, hi=hi) - 0.5))
    furrow = vein(41, 4.5, 9, 60, 0.1) * mix(1, vein(42, 4.0, 20, 110, 0.07), 0.6)
    across = mix(1, vein(43, 0.55, 7, 40, 0.045), step(0.45, 0.7, noise(44, 1.4)) * 0.8)
    plate = furrow * across
    b = cells(9, 30, 45, 0.06)
    flake = step(0.0, 0.2, b[1] - b[0])
    fine = noise(46, 0.55, sx=4)
    c = tint(plate, (0.4, 0.34, 0.31), (1.04, 1.0, 0.96)) * flat(0.74 + 0.22 * b[2] * flake + 0.5 * (fine - 0.5) + 0.3 * (noise(47, 1.6, sx=2) - 0.5))
    moss = step(0.6, 0.8, noise(48, 1.6)) * plate
    c = c * mix(rgb(1, 1, 1), rgb(0.9, 1.0, 0.78), moss[..., None] * 0.6)
    return c, 0.12 + 0.56 * plate + 0.1 * flake * (0.4 + b[2]) + 0.2 * (fine - 0.5)


def s_birch():
    base = 0.9 + 0.2 * (noise(51, 1.4, sy=3) - 0.5) + 0.1 * (noise(52, 0.8) - 0.5)
    _, w, m = strokes(150, (0.02, 0.14), (0.004, 0.011), 53, 0.05, math.pi / 2)
    c = mix(flat(base), rgb(0.2, 0.18, 0.17) * np.ones((N, N, 1)), (m * (0.35 + 0.65 * w))[..., None])
    scar = np.zeros((N, N))
    for sx, sy, r in ((0.23, 0.3, 0.05), (0.62, 0.74, 0.06), (0.86, 0.12, 0.035), (0.45, 0.02, 0.028)):
        x, y = (X - sx + 0.5) % 1 - 0.5, (Y - sy + 0.5) % 1 - 0.5
        e = np.sqrt((x / r) ** 2 + (y / (r * 1.9)) ** 2) + 0.55 * (noise(54, 1.1) - 0.5)
        scar = np.maximum(scar, 1 - step(0.72, 1.02, e))
    c = mix(c, rgb(0.13, 0.12, 0.12) * np.ones((N, N, 1)), scar[..., None] * 0.94)
    dirt = step(0.55, 0.85, noise(55, 1.6))
    c = c * mix(rgb(1, 1, 1), rgb(0.86, 0.84, 0.7), dirt[..., None])
    return c, 0.6 - 0.16 * m - 0.24 * scar + 0.08 * (noise(56, 0.7, sy=2) - 0.5)


def s_straw():
    h, w, cov = strokes(2600, (0.12, 0.42), (0.008, 0.017), 61, 0.42, bow=0.12)
    c = tint(w, (0.7, 0.62, 0.5), (1.3, 1.26, 1.14)) * flat(0.3 + 0.95 * h) * flat(0.8 + 0.4 * noise(62, 1.5))
    green = step(0.95, 0.97, w)
    return c * mix(rgb(1, 1, 1), rgb(0.86, 1.0, 0.72), green[..., None]), h * cov


def s_concrete():
    a, b = noise(71, 1.7), noise(72, 0.55)
    d1, _, k, _, _ = cells(30, 30, 73)
    pit = (1 - step(0.1, 0.24, d1)) * (k > 0.7)
    stain = step(0.5, 0.85, noise(74, 1.4, sx=0.35))
    c = flat(0.84 + 0.26 * a + 0.18 * (b - 0.5) - 0.35 * pit) * mix(rgb(1, 1, 1), rgb(0.72, 0.68, 0.62), stain[..., None] * 0.6)
    return c, 0.6 + 0.14 * (b - 0.5) + 0.1 * (a - 0.5) - 0.35 * pit


def s_tin():
    # folded sheet: ribs run along x, sheets overlap once a tile, screws on the ribs
    rib = 0.5 + 0.5 * np.cos(math.tau * Y * 9)
    prof = step(0.2, 0.8, rib)
    lap = np.exp(-((X / 0.008) ** 2)) + np.exp(-(((X - 1) / 0.008) ** 2))
    a = noise(81, 1.5)
    streak = step(0.52, 0.8, noise(82, 1.0, sx=10)) * step(0.35, 0.7, noise(83, 1.6))
    c = flat((0.76 + 0.3 * prof) * (0.9 + 0.2 * a)) * (1 - 0.5 * lap[..., None])
    c = c * mix(rgb(1, 1, 1), rgb(0.86, 0.58, 0.4), streak[..., None] * 0.75)
    x, y = (X - 0.06), ((Y * 9 + 0.5) % 1 - 0.5) / 9
    screw = 1 - step(0.008, 0.012, np.sqrt(x * x + y * y))
    return mix(c, flat(np.full((N, N), 0.5)), screw[..., None] * 0.7), 0.16 + 0.66 * prof + 0.12 * screw - 0.2 * lap


def s_cloth():
    # soft folds plus a fine weave
    f = 0.6 * noise(91, 1.5, sx=2.2, lo=2, hi=9) + 0.4 * noise(92, 1.2, sx=0.8, lo=5, hi=18)
    big = noise(93, 2.0, lo=1, hi=5)
    weave = 0.5 + 0.25 * (np.cos(math.tau * X * 110) + np.cos(math.tau * Y * 110))
    c = flat(0.62 + 0.62 * f + 0.2 * (big - 0.5) + 0.05 * (weave - 0.5))
    return c, 0.95 * f + 0.03 * weave


def s_rubber():
    a, b = noise(101, 1.4), noise(102, 0.6)
    dust = step(0.45, 1.0, a * 0.7 + b * 0.35)
    c = tint(dust, (0.86, 0.86, 0.88), (1.6, 1.45, 1.25)) * flat(0.85 + 0.3 * b)
    return c, 0.5 + 0.12 * (b - 0.5)


def s_gravel():
    h, c = np.zeros((N, N)), np.zeros((N, N, 3))
    for g, seed, top in ((34, 111, 0.45), (17, 112, 0.75), (8, 113, 1.0)):
        d1, d2, k, _, _ = cells(g, g, seed, 0.04)
        lump = np.clip(1 - (d1 / (0.42 + 0.22 * k)) ** 2, 0, 1) ** 0.5 * top * (1 if g > 30 else k > 0.45)
        col = tint(k, (0.62, 0.6, 0.6), (1.28, 1.16, 1.02)) * flat(0.5 + 0.6 * lump)
        over = lump > h
        h, c = np.where(over, lump, h), np.where(over[..., None], col, c)
    c = np.maximum(c, 0.3)
    return c * flat(0.85 + 0.3 * noise(114, 0.6)), 0.1 + 0.8 * h


def s_rock():
    # broken faces: each cell is a slightly tipped plane, cut by cracks, with mineral grain and lichen
    big, mid, small = cells(4, 4, 121, 0.16), cells(11, 11, 122, 0.1), cells(29, 29, 123, 0.05)
    tip = lambda c, k: c[3] * (((c[2] * 7.3) % 1) - 0.5) * k + c[4] * (((c[2] * 13.7) % 1) - 0.5) * k
    crack = step(0.0, 0.06, big[1] - big[0] + 0.12 * step(0.42, 0.62, noise(119, 1.7)))
    hair = step(0.0, 0.05, mid[1] - mid[0] + 0.3 * step(0.45, 0.6, noise(124, 1.6)))
    n, g = noise(125, 1.3), noise(126, 0.45)
    h = 0.5 + tip(big, 0.42) + tip(mid, 0.2) + tip(small, 0.09) + 0.24 * (n - 0.5) + 0.2 * (g - 0.5) - 0.2 * (1 - crack) - 0.1 * (1 - hair)
    c = flat(0.78 + 0.16 * big[2] + 0.14 * mid[2] + 0.36 * (n - 0.5) + 0.6 * (g - 0.5) + 0.4 * (h - 0.5))
    c = c * mix(rgb(0.62, 0.58, 0.55), rgb(1, 1, 1), crack[..., None]) * mix(rgb(0.84, 0.82, 0.8), rgb(1, 1, 1), hair[..., None])
    iron = step(0.52, 0.78, noise(127, 1.7))
    c = c * mix(rgb(1, 1, 1), rgb(1.16, 0.96, 0.78), iron[..., None] * 0.7)
    d1, _, k, _, _ = cells(16, 16, 128, 0.05)
    lichen = (1 - step(0.2, 0.42, d1 + 0.5 * (noise(129, 0.8) - 0.5))) * (k > 0.74) * step(0.45, 0.6, noise(130, 1.8))
    return mix(c, rgb(1.32, 1.34, 1.12) * np.ones((N, N, 1)), lichen[..., None] * 0.55), h


def s_shingle():
    # split shakes in overlapping rows; x runs down the slope
    rows, R = 7, np.random.default_rng(131)
    h, c = np.zeros((N, N)), np.zeros((N, N, 3))
    fib = noise(132, 0.6, sx=16)
    for r in range(rows):
        edges = np.sort((np.arange(9) + R.uniform(-0.28, 0.28, 9)) / 9 + R.random()) % 1
        edges = np.sort(edges)
        band = np.floor(X * rows).astype(int) == r
        col = (np.searchsorted(edges, Y) - 1) % 9
        gap = np.min([np.abs((Y - e + 0.5) % 1 - 0.5) for e in edges], 0)
        t = X * rows - r
        t2 = t + (R.random(9)[col] - 0.5) * 0.12
        tone = 0.72 + 0.5 * R.random(9)[col]
        slot = step(0.002, 0.006, gap)
        hh = (0.25 + 0.6 * np.clip(t2, 0, 1)) * mix(0.35, 1, slot) + 0.1 * (fib - 0.5)
        cc = flat(tone * (0.45 + 0.55 * step(0.0, 0.16, t2)) * (0.8 + 0.4 * fib) * mix(0.4, 1, slot))
        h, c = np.where(band, hh, h), np.where(band[..., None], cc, c)
    moss = step(0.6, 0.8, noise(133, 1.5))
    return c * mix(rgb(1, 1, 1), rgb(0.8, 1.0, 0.62), moss[..., None] * 0.6), h


def s_rings():
    x, y = X - 0.5 + 0.03, Y - 0.5 - 0.02
    r = np.sqrt(x * x + y * y) + 0.035 * (noise(141, 1.8) - 0.5)
    ring = 0.5 + 0.5 * np.cos(math.tau * r * 26)
    a = np.arctan2(y, x)
    split = np.zeros((N, N))
    for k, w, l in ((0.4, 0.03, 0.42), (2.3, 0.05, 0.46), (-1.4, 0.035, 0.36), (-2.7, 0.022, 0.3)):
        d = np.abs((a - k + 0.25 * (noise(142, 1.5) - 0.5) + math.pi) % math.tau - math.pi) * r
        split = np.maximum(split, (1 - step(0.002, 0.006 + w * 0.08, d)) * (r < l))
    c = tint(ring ** 4, (1.08, 1.04, 0.98), (0.72, 0.6, 0.48)) * flat(0.82 + 0.36 * noise(143, 0.5))
    c = c * mix(rgb(1, 1, 1), rgb(0.86, 0.66, 0.5), (1 - step(0.05, 0.3, r))[..., None])
    c = mix(c, rgb(0.24, 0.18, 0.15) * np.ones((N, N, 1)), np.maximum(split, step(0.455, 0.475, r))[..., None])
    return c, 0.6 - 0.1 * ring ** 4 - 0.4 * split


def s_cactus():
    # four ribs to a tile, each crest lined with star clusters of pale spines
    w = np.abs((Y * 4) % 1 - 0.5) * 2  # 0 on the crest, 1 in the groove
    rib = np.cos(w * math.pi / 2) ** 0.8
    c = tint(rib, (0.42, 0.44, 0.4), (1.12, 1.1, 1.0)) * flat(0.88 + 0.24 * noise(151, 1.2, sx=2))
    R, star = np.random.default_rng(152), np.zeros((N, N))
    for r in range(4):
        for k in range(9):
            cx, cy = (k + 0.5 * (r % 2) + R.uniform(-0.1, 0.1)) / 9, (r + 0.5) / 4
            x, y = (X - cx + 0.5) % 1 - 0.5, (Y - cy + 0.5) % 1 - 0.5
            d, a = np.sqrt(x * x + y * y), np.arctan2(y, x)
            spine = np.abs(np.cos(a * 4 + R.random() * 6)) > 0.965
            star = np.maximum(star, np.where(d < 0.009, 1, np.where(spine & (d < 0.052), 1 - d / 0.07, 0)))
    return mix(c, rgb(1.95, 1.8, 1.45) * np.ones((N, N, 1)), star[..., None] * 0.85), 0.1 + 0.75 * rib + 0.1 * star


def main():
    sheet = np.ones((N * len(SURF), N * 2, 4), dtype=np.float32)
    for i, name in enumerate(SURF):
        c, h = globals()["s_" + name]()
        c = np.sqrt(np.clip(c, 0, 2) / 2)
        sheet[i * N : (i + 1) * N, :N, :3] = c
        sheet[i * N : (i + 1) * N, N:, :3] = np.clip(h, 0, 1)[..., None]
        print("SURFACE", name, "mean", (c * c * 2).mean((0, 1)).round(2), "height", h.min().round(2), h.max().round(2))
    # Blender stores pictures bottom row first
    im = bpy.data.images.new("surface", N * 2, N * len(SURF), alpha=False, is_data=True)
    im.pixels.foreach_set(sheet[::-1].ravel())
    path = os.path.normpath(os.path.join(HERE, "..", "public", "textures", "surface.webp"))
    im.filepath_raw = path
    im.file_format = "WEBP"
    im.save(quality=86)
    print("EXPORTED surface", round(os.path.getsize(path) / 1024), "KB")


main()
