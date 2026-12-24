"""Sculpting with distance fields: shapes are arrays of distances on a grid, so they can be blended, hollowed,
offset and cut with soft edges, then turned into meshes with exact normals."""
import bmesh
import bpy
import numpy as np
import openvdb as vdb


def pchip(xs, ys):
    """Smooth curve through points that never overshoots them."""
    x, y = np.asarray(xs, float), np.asarray(ys, float)
    if x[0] > x[-1]:
        x, y = x[::-1], y[::-1]
    h, d = np.diff(x), np.diff(y) / np.diff(x)
    m = np.zeros(len(x))
    m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(x) - 1):
        if d[i - 1] * d[i] > 0:
            a, b = 2 * h[i] + h[i - 1], h[i] + 2 * h[i - 1]
            m[i] = (a + b) / (a / d[i - 1] + b / d[i])

    def f(q):
        q = np.clip(q, x[0], x[-1])
        i = np.clip(np.searchsorted(x, q) - 1, 0, len(x) - 2)
        t = (q - x[i]) / h[i]
        return ((1 + 2 * t) * (1 - t) ** 2 * y[i] + t * (1 - t) ** 2 * h[i] * m[i] + t * t * (3 - 2 * t) * y[i + 1] + t * t * (t - 1) * h[i] * m[i + 1]).astype(np.float32)

    return f


def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def smax(a, b, k):
    return -smin(-a, -b, k)


def step(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def bump(x, w):
    return np.exp(-((x / w) ** 2))


class Grid:
    """A box of space. X, Y and Z broadcast against each other."""

    def __init__(self, lo, hi, h):
        self.lo, self.h = np.asarray(lo, float), h
        n = np.ceil((np.asarray(hi, float) - self.lo) / h).astype(int) + 1
        ax = [(self.lo[i] + np.arange(n[i]) * h).astype(np.float32) for i in range(3)]
        self.X, self.Y, self.Z = ax[0][:, None, None], ax[1][None, :, None], ax[2][None, None, :]
        self.n = tuple(n)

    def full(self, f):
        return np.array(np.broadcast_to(f, self.n), dtype=np.float32)

    # ---- shapes
    def ball(self, c, r):
        r = np.broadcast_to(np.asarray(r, np.float32), 3)
        a, b, e = (self.X - c[0]) / r[0], (self.Y - c[1]) / r[1], (self.Z - c[2]) / r[2]
        q = np.sqrt(a * a + b * b + e * e) + 1e-6
        rho = np.sqrt((self.X - c[0]) ** 2 + (self.Y - c[1]) ** 2 + (self.Z - c[2]) ** 2)
        return np.where(q > 0.2, rho * (1 - 1 / q), -r.min() * (1 - q))

    def capsule(self, a, b, ra, rb=None):
        rb = ra if rb is None else rb
        a, b = np.asarray(a, np.float32), np.asarray(b, np.float32)
        d = b - a
        px, py, pz = self.X - a[0], self.Y - a[1], self.Z - a[2]
        t = np.clip((px * d[0] + py * d[1] + pz * d[2]) / max(1e-9, float(d @ d)), 0, 1)
        return np.sqrt((px - d[0] * t) ** 2 + (py - d[1] * t) ** 2 + (pz - d[2] * t) ** 2) - (ra + (rb - ra) * t)

    def chain(self, pts, r, k=0.004):
        r = r if isinstance(r, (list, tuple)) else [r] * len(pts)
        out = None
        for i in range(len(pts) - 1):
            c = self.capsule(pts[i], pts[i + 1], r[i], r[i + 1])
            out = c if out is None else smin(out, c, k)
        return out

    def box(self, c, half, r=0.004, rot=None):
        p = [self.X - c[0], self.Y - c[1], self.Z - c[2]]
        if rot is not None:  # columns of rot are the axes of the box
            p = [p[0] * rot[0][i] + p[1] * rot[1][i] + p[2] * rot[2][i] for i in range(3)]
        q = [np.abs(p[i]) - (half[i] - r) for i in range(3)]
        out = np.sqrt(sum(np.maximum(e, 0) ** 2 for e in q))
        return out + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - r

    def tower(self, axis, stations, power=2.3, cap=0.01):
        """Stacked ovals along an axis. stations: (t, centre a, centre b, radius a, radius b)."""
        s = np.array(stations, float)
        ax = [self.X, self.Y, self.Z]
        t = ax.pop(axis)
        ca, cb, ra, rb = (pchip(s[:, 0], s[:, i])(t) for i in range(1, 5))
        a, b = ax[0] - ca, ax[1] - cb
        q = (np.abs(a / ra) ** power + np.abs(b / rb) ** power) ** (1 / power) + 1e-6
        rho = np.sqrt(a * a + b * b)
        d = np.where(q > 0.2, rho * (1 - 1 / q), -np.minimum(ra, rb) * 0.8)
        lo, hi = s[:, 0].min(), s[:, 0].max()
        return smax(d, np.maximum(lo - t, t - hi), cap) if cap else d

    def lin(self, n, c):
        """Signed distance to a plane, positive on the side n points to."""
        n = np.asarray(n, float) / np.linalg.norm(n)
        return ((self.X - c[0]) * n[0] + (self.Y - c[1]) * n[1] + (self.Z - c[2]) * n[2]).astype(np.float32)

    # ---- meshes
    def mesh(self, f, iso=0.0):
        """Points and triangles of a level."""
        g = vdb.FloatGrid(1.0)
        g.copyFromArray(np.ascontiguousarray(self.full(f)))
        p, t, q = g.convertToPolygons(iso, 0.0)
        p = p.astype(float) * self.h + self.lo
        return p, triangles(p, t, q)

    def exact(self, f, band=0.03):
        """The same shape with true distances, so it can be offset evenly. Beyond the band the distance is constant."""
        p, t = self.mesh(f)
        w = int(np.ceil(band / self.h)) + 1
        tr = vdb.createLinearTransform(voxelSize=self.h)
        g = vdb.FloatGrid.createLevelSetFromPolygons((p - self.lo).astype(np.float32), triangles=t.astype(np.uint32), transform=tr, halfWidth=float(w))
        out = np.full(self.n, 1.0, np.float32)
        g.copyToArray(out)
        return out

    def sample(self, f, pts):
        """Trilinear look-up."""
        q = (np.asarray(pts) - self.lo) / self.h
        i = np.clip(np.floor(q).astype(int), 0, np.array(self.n) - 2)
        t = np.clip(q - i, 0, 1)
        out = 0
        for a in (0, 1):
            for b in (0, 1):
                for c in (0, 1):
                    w = (t[:, 0] if a else 1 - t[:, 0]) * (t[:, 1] if b else 1 - t[:, 1]) * (t[:, 2] if c else 1 - t[:, 2])
                    out = out + w * f[i[:, 0] + a, i[:, 1] + b, i[:, 2] + c]
        return out

    def normals(self, f, pts):
        f = self.full(f)
        g = np.gradient(f, self.h)
        n = np.stack([self.sample(c, pts) for c in g], 1)
        return n / np.maximum(1e-9, np.linalg.norm(n, axis=1, keepdims=True))


# ----------------------------------------------------------------- mesh arrays

def triangles(p, t, q):
    """Quads split along their shorter side, facing outwards."""
    if len(q):
        a = np.linalg.norm(p[q[:, 0]] - p[q[:, 2]], axis=1) <= np.linalg.norm(p[q[:, 1]] - p[q[:, 3]], axis=1)
        s, r = q[a], q[~a]
        t = np.concatenate([t.reshape(-1, 3), s[:, [0, 1, 2]], s[:, [0, 2, 3]], r[:, [0, 1, 3]], r[:, [1, 2, 3]]])
    t = t.astype(np.int64)
    c = p - p.mean(0)
    if np.einsum("ij,ij->i", c[t[:, 0]], np.cross(c[t[:, 1]], c[t[:, 2]])).sum() < 0:
        t = t[:, ::-1]
    return t


def to_mesh(name, p, t):
    me = bpy.data.meshes.new(name)
    t = np.asarray(t, np.int32)
    me.vertices.add(len(p))
    me.vertices.foreach_set("co", np.asarray(p, np.float32).ravel())
    me.loops.add(t.size)
    me.loops.foreach_set("vertex_index", t.ravel())
    me.polygons.add(len(t))
    me.polygons.foreach_set("loop_start", np.arange(0, t.size, 3, dtype=np.int32))
    me.update(calc_edges=True)
    return me


def from_mesh(me):
    p = np.empty(len(me.vertices) * 3, np.float32)
    me.vertices.foreach_get("co", p)
    me.calc_loop_triangles()
    t = np.empty(len(me.loop_triangles) * 3, np.int32)
    me.loop_triangles.foreach_get("vertices", t)
    return p.reshape(-1, 3).astype(float), t.reshape(-1, 3)


def object_from(name, p, faces):
    ob = bpy.data.objects.new(name, to_mesh(name, p, faces))
    bpy.context.scene.collection.objects.link(ob)
    return ob


def evaluated(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    return bpy.data.meshes.new_from_object(ob.evaluated_get(dg))


def decimate(p, t, target, carry=None):
    """Fewer triangles, spent where the surface bends. `carry` holds three numbers per point to take along."""
    ob = object_from("dec", p, t)
    if carry is not None:
        for name, c in (("a", carry[:, :2]), ("b", carry[:, 1:])):
            ob.data.uv_layers.new(name=name).data.foreach_set("uv", c[t.ravel()].astype(np.float32).ravel())
    if target < len(t):
        ob.modifiers.new("d", "DECIMATE").ratio = target / len(t)
    me = evaluated(ob)
    bpy.data.objects.remove(ob)
    q, u = from_mesh(me)
    if carry is None:
        return q, u
    at = np.empty(len(me.loops), np.int32)
    me.loops.foreach_get("vertex_index", at)
    got = np.zeros((len(q), 3))
    for name, cols in (("a", (0, 1)), ("b", (1, 2))):
        c = np.empty(len(at) * 2, np.float32)
        me.uv_layers[name].data.foreach_get("uv", c)
        got[at[:, None], cols] = c.reshape(-1, 2)
    return q, u, got


def bisect(p, t, co, no, only=None, drop=False):
    """Cut triangles along a plane. `only` picks the points whose triangles may be cut; `drop` removes the far side."""
    bm = bmesh.new()
    bm.from_mesh(to_mesh("cut", p, t))
    bm.verts.ensure_lookup_table()
    fs = bm.faces[:] if only is None else [f for f in bm.faces if all(only[v.index] for v in f.verts)]
    geom = fs + list({e for f in fs for e in f.edges}) + list({v for f in fs for v in f.verts})
    bmesh.ops.bisect_plane(bm, geom=geom, dist=1e-5, plane_co=co, plane_no=no, clear_outer=drop)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    me = bpy.data.meshes.new("cut")
    bm.to_mesh(me)
    bm.free()
    return from_mesh(me)


def vertex_normals(p, t):
    n = np.zeros_like(p)
    fn = np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]])
    for k in range(3):
        np.add.at(n, t[:, k], fn)
    return n / np.maximum(1e-12, np.linalg.norm(n, axis=1, keepdims=True))


def relax(p, t, rounds=2, k=0.5):
    """Laplacian smoothing."""
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]])
    e = np.unique(np.sort(e, 1), axis=0)
    cnt = np.bincount(e.ravel(), minlength=len(p))[:, None]
    for _ in range(rounds):
        s = np.zeros_like(p)
        np.add.at(s, e[:, 0], p[e[:, 1]])
        np.add.at(s, e[:, 1], p[e[:, 0]])
        p = p + (s / np.maximum(1, cnt) - p) * k
    return p
