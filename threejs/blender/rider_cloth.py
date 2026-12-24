"""Jersey and trousers: cut loose around a body in the rest pose, then carried into the riding pose by a cloth
simulation, so the folds fall where a rider really bends."""
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import bmesh
import bpy
import numpy as np
import openvdb as vdb

from rider_rig import riding, skin, smoothstep, weights
from sdf import Grid, from_mesh, relax, smax, smin, to_mesh

TORSO_BONES = ("hips", "spine", "chest", "upperArm", "foreArm")
LEG_BONES = ("hips", "spine", "thigh", "shin")


def body(g):
    """The person under the clothes, with knee and elbow guards."""
    t = g.tower(2, [(0.84, 0, -0.012, 0.13, 0.1), (0.92, 0, -0.014, 0.158, 0.122), (0.99, 0, -0.006, 0.152, 0.112), (1.07, 0, 0.0, 0.142, 0.1), (1.18, 0, 0.004, 0.156, 0.112),
                    (1.3, 0, 0.002, 0.18, 0.13), (1.39, 0, -0.004, 0.182, 0.122), (1.44, 0, -0.01, 0.145, 0.096), (1.49, 0, -0.012, 0.074, 0.074), (1.6, 0, 0.0, 0.062, 0.066)], 2.35)
    out = t
    for s in (-1, 1):
        arm = g.tower(0, [(e[0] * s, *e[1:]) for e in ((0.12, 0, 1.385, 0.072, 0.074), (0.2, 0, 1.405, 0.07, 0.068), (0.33, 0, 1.42, 0.055, 0.056), (0.46, -0.004, 1.42, 0.05, 0.05), (0.54, 0, 1.42, 0.05, 0.047), (0.72, 0, 1.42, 0.033, 0.03))], 2)
        out = smin(out, arm, 0.05)
        out = smin(out, g.ball((0.46 * s, -0.018, 1.42), (0.05, 0.044, 0.046)), 0.02)  # elbow guard
        leg = g.tower(2, [(0.12, 0.105 * s, 0.0, 0.04, 0.045), (0.3, 0.105 * s, -0.01, 0.056, 0.062), (0.42, 0.105 * s, 0.004, 0.054, 0.058), (0.5, 0.105 * s, 0.014, 0.06, 0.066), (0.64, 0.105 * s, 0.006, 0.074, 0.08), (0.8, 0.1 * s, -0.002, 0.09, 0.098), (0.93, 0.085 * s, -0.008, 0.09, 0.1)], 2.1)
        out = smin(out, leg, 0.03)
        out = smin(out, g.ball((0.07 * s, -0.052, 0.93), 0.092), 0.04)  # seat
        out = smin(out, g.ball((0.105 * s, 0.046, 0.505), (0.052, 0.036, 0.07)), 0.018)  # knee guard
    return out


def jersey_shape(g):
    t = g.tower(2, [(0.9, 0, -0.008, 0.15, 0.111), (0.975, 0, -0.006, 0.157, 0.117), (1.03, 0, -0.002, 0.178, 0.136), (1.09, 0, 0.0, 0.185, 0.141), (1.18, 0, 0.003, 0.187, 0.142), (1.3, 0, 0.002, 0.196, 0.15), (1.39, 0, -0.004, 0.192, 0.14),
                    (1.44, 0, -0.01, 0.152, 0.112), (1.49, 0, -0.012, 0.082, 0.083), (1.56, 0, -0.01, 0.078, 0.08)], 2.4, 0)
    for s in (-1, 1):
        arm = g.tower(0, [(e[0] * s, *e[1:]) for e in ((0.1, 0, 1.378, 0.09, 0.088), (0.2, 0, 1.4, 0.088, 0.085), (0.34, 0, 1.413, 0.078, 0.077), (0.5, 0, 1.416, 0.071, 0.071), (0.62, 0, 1.418, 0.06, 0.059), (0.69, 0, 1.42, 0.044, 0.042), (0.74, 0, 1.42, 0.04, 0.038))], 2.1, 0)
        arm = np.maximum(arm, 0.08 - g.X * s)
        t = smin(t, arm, 0.045)
    return t


def pants_shape(g):
    t = g.tower(2, [(0.82, 0, -0.014, 0.15, 0.12), (0.9, 0, -0.014, 0.184, 0.146), (0.95, 0, -0.01, 0.176, 0.136), (0.985, 0, -0.006, 0.164, 0.124), (1.06, 0, -0.002, 0.16, 0.12)], 2.4, 0.03)
    for s in (-1, 1):
        leg = g.tower(2, [(0.3, 0.105 * s, -0.008, 0.058, 0.064), (0.37, 0.105 * s, -0.004, 0.064, 0.07), (0.43, 0.105 * s, 0.006, 0.08, 0.088), (0.52, 0.106 * s, 0.014, 0.087, 0.098), (0.66, 0.108 * s, 0.004, 0.099, 0.108), (0.8, 0.103 * s, -0.004, 0.112, 0.122), (0.92, 0.088 * s, -0.01, 0.112, 0.122)], 2.2, 0)
        leg = np.maximum(leg, g.Z - 0.95)
        t = smin(t, leg, 0.022)
        t = smin(t, g.ball((0.07 * s, -0.06, 0.93), 0.104), 0.04)
    return t


# openings: plane point and the direction that is cut away
JERSEY_CUTS = [((0.705, 0, 0), (1, 0, 0)), ((-0.705, 0, 0), (-1, 0, 0)), ((0, 0, 0.955), (0, 0, -1)), ((0, 0, 1.482), (0, 0.36, 0.93))]
PANTS_CUTS = [((0, 0, 0.345), (0, 0, -1)), ((0, 0, 1.0), (0, 0, 1))]


def garment(name, shape, cuts, h):
    g = Grid((-0.8, -0.24, 0.26), (0.8, 0.24, 1.6), h)
    p, t = g.mesh(shape(g))
    bm = bmesh.new()
    me = to_mesh(name, p, t)
    bm.from_mesh(me)
    for co, no in cuts:
        fs = [f for f in bm.faces if co[2] < 1.4 or max(abs(v.co.x) for v in f.verts) < 0.12]  # the collar must not cut the shoulders
        geom = fs + list({e for f in fs for e in f.edges}) + list({v for f in fs for v in f.verts})
        bmesh.ops.bisect_plane(bm, geom=geom, dist=h * 0.12, plane_co=co, plane_no=no, clear_outer=True)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    p, t = from_mesh(me)
    # flowing triangles rather than grid lines, but leave the openings where they are
    keep = np.zeros(len(p), bool)
    for co, no in cuts:
        keep |= (np.abs((p - np.array(co)) @ (np.array(no) / np.linalg.norm(no))) < h * 0.2) & ((co[2] < 1.4) | (np.abs(p[:, 0]) < 0.12))
    for _ in range(4):
        r = relax(p, t, 1, 0.5)
        p = np.where(keep[:, None], p, r)
    return p, t


def hang(p, bones):
    """Clothes move with the part of the body right under them."""
    g = Grid((-0.86, -0.34, 0.06), (0.86, 0.34, 1.66), 0.014)
    f = body(g)
    q = p.copy()
    for _ in range(6):
        d = g.sample(f, q)
        q -= g.normals(f, q) * np.clip(d, 0, 0.03)[:, None] * 0.9
    return weights(q, bones)


KIND = {"jersey": (jersey_shape, JERSEY_CUTS, TORSO_BONES), "pants": (pants_shape, PANTS_CUTS, LEG_BONES)}


def colours(pairs, n):
    """Split pairs into groups that never share a point, so each group can be solved at once."""
    left, out = np.arange(len(pairs)), []
    rnd = np.random.default_rng(1)
    while len(left):
        # repeatedly keep the pairs that hold the lowest ticket at both of their ends
        free, got = left, []
        used = np.zeros(n, bool)
        for _ in range(6):
            if not len(free):
                break
            t = rnd.permutation(len(free))
            low = np.full(n, len(free))
            np.minimum.at(low, pairs[free].ravel(), np.repeat(t, 2))
            win = (low[pairs[free, 0]] == t) & (low[pairs[free, 1]] == t)
            got.append(free[win])
            used[pairs[free[win]].ravel()] = True
            free = free[~win]
            free = free[~used[pairs[free, 0]] & ~used[pairs[free, 1]]]
        got = np.concatenate(got)
        out.append(got)
        left = np.setdiff1d(left, got, assume_unique=True)
    return out


def drape(name, h=0.0095, steps=1100):
    """Rest points, triangles, and points in the riding pose.

    A small cloth solver: springs along edges keep the size the garment was cut to, springs across them resist
    sharp creases, and the distance field of the posed body keeps everything outside it."""
    start = time.time()
    shape, cuts, bones = KIND[name]
    ride = riding()
    g = Grid((-0.8, -0.24, 0.06), (0.8, 0.24, 1.66), 0.01)
    p, t = g.mesh(body(g))
    p = skin(relax(p, t, 3), weights(p, TORSO_BONES + LEG_BONES), ride)
    lo, hi = p.min(0) - 0.13, p.max(0) + 0.13
    b = Grid(lo, hi, 0.01)
    lv = vdb.FloatGrid.createLevelSetFromPolygons((p - b.lo).astype(np.float32), triangles=t.astype(np.uint32), transform=vdb.createLinearTransform(voxelSize=b.h), halfWidth=12.0)
    field = np.zeros(b.n, np.float32)
    lv.copyToArray(field)
    slope = np.stack(np.gradient(field, b.h), -1)

    p, t = garment(name, shape, cuts, h)
    w = hang(p, bones)
    x = skin(p, w, ride).astype(np.float32)
    first = x.copy()
    deep = b.sample(field, x) < -0.004
    ax, z = np.abs(p[:, 0]), p[:, 2]
    # the ends are held by the wrists, collar, belt and boots
    if name == "jersey":
        held = np.maximum.reduce([smoothstep(0.668, 0.69, ax), smoothstep(0.99, 0.972, z) * (ax < 0.3), smoothstep(-0.034, -0.008, (z - 1.482) * 0.93 + p[:, 1] * 0.36) * (ax < 0.16)])
    else:
        held = np.maximum(smoothstep(0.4, 0.375, z), smoothstep(0.95, 0.975, z))
    im = (held < 0.98).astype(float)

    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]])
    far = np.concatenate([t[:, 2], t[:, 0], t[:, 1]])
    key = np.sort(e, 1)
    order = np.lexsort((key[:, 1], key[:, 0]))
    key, far = key[order], far[order]
    same = np.flatnonzero((key[1:] == key[:-1]).all(1))
    across = np.stack([far[same], far[same + 1]], 1)
    edges = np.unique(key, axis=0)
    ease, bend = (1.1, 0.035) if name == "jersey" else (1.035, 0.12)  # how loose, and how stiff
    groups = []
    for pairs, grow, pull, push in ((edges, ease, 1.0, 0.35), (across, ease, bend * 0.3, bend)):
        size = np.linalg.norm(p[pairs[:, 0]] - p[pairs[:, 1]], axis=1) * grow
        for c in colours(pairs, len(p)):
            i, j = pairs[c, 0], pairs[c, 1]
            m = im[i] + im[j]
            m = np.stack([im[i], im[j]]) / np.maximum(m, 1)
            groups.append((i, j, size[c].astype(np.float32), m[0].astype(np.float32)[:, None], m[1].astype(np.float32)[:, None], np.float32(pull), np.float32(push)))
    dt = 1 / 600
    fall = np.array((0, 0, -9.0), np.float32) * np.float32(dt * dt)
    move = im.astype(np.float32)[:, None]
    old = x.copy()
    for n in range(steps):
        v = (x - old) * np.float32(0.985)
        old = x.copy()
        x = x + (v + fall) * move
        for i, j, size, a, c, pull, push in groups:
            pi, pj = x.take(i, 0), x.take(j, 0)
            d = pj - pi
            s = 1 - size / np.sqrt(np.einsum("ij,ij->i", d, d) + np.float32(1e-12))
            s *= np.where(s > 0, pull, push)
            d *= s[:, None]
            x[i] = pi + d * a
            x[j] = pj - d * c
        f = b.sample(field, x) - 0.004
        hit = np.flatnonzero((f < 0) & (im > 0))
        if len(hit):
            k = np.stack([b.sample(slope[..., c], x[hit]) for c in range(3)], 1)
            k /= np.maximum(1e-6, np.linalg.norm(k, axis=1, keepdims=True))
            k = k.astype(np.float32)
            x[hit] -= k * f[hit][:, None].astype(np.float32)
            # cloth lying on the body hardly slides
            m = x[hit] - old[hit]
            old[hit] += (m - k * (m * k).sum(1, keepdims=True)) * 0.35
        soft = (held > 0) & (im > 0)
        x[soft] += (first[soft] - x[soft]) * (held[soft] * 0.1)[:, None].astype(np.float32)
    gone = np.linalg.norm(x - first, axis=1)
    l = np.linalg.norm(x[edges[:, 0]] - x[edges[:, 1]], axis=1) / np.linalg.norm(p[edges[:, 0]] - p[edges[:, 1]], axis=1)
    print(f"CLOTH {name}: {len(p)} points, {deep.sum()} began inside the body, moved {gone.mean() * 1000:.0f} mm on average, {gone.max() * 1000:.0f} at most, stretch {np.percentile(l, 1):.2f} to {np.percentile(l, 99):.2f}, speed {np.abs(v).max() / dt:.2f} m/s, {time.time() - start:.0f} s")
    return p, t, x


if __name__ == "__main__":  # run by rider.py, one process per garment
    kind = sys.argv[-1]
    P, T, X = drape(kind)
    np.savez(os.path.join(HERE, "out", f"cloth_{kind}.npz"), p=P, t=T, r=X)
