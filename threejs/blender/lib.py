"""Shared modelling helpers for the Riding Dirty asset kit.

Blender is Z-up. Every vehicle/character faces +Y with +X to its right, which
the glTF exporter turns into three.js -Z forward / +X right / +Y up.
"""
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector, noise

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "out"))
SHOTS = os.path.normpath(os.path.join(HERE, "..", ".shots"))
V = Vector

# name: (rgb hex, roughness, metalness). The game remaps "paint*" per rider.
PALETTE = {
    "paint1": ("e4322b", 0.32, 0.0),
    "paint2": ("f4f2ea", 0.36, 0.0),
    "paint3": ("1b2430", 0.4, 0.0),
    "plastic": ("17191d", 0.55, 0.0),
    "rubber": ("1d1c1b", 0.92, 0.0),
    "engine": ("4b4d52", 0.42, 0.75),
    "alloy": ("c3c7cc", 0.3, 0.95),
    "frame": ("9aa0a8", 0.38, 0.85),
    "anodized": ("d59b2a", 0.28, 0.9),
    "steel": ("8d9196", 0.35, 0.95),
    "titanium": ("a08c78", 0.33, 0.9),
    "seat": ("202226", 0.88, 0.0),
    "plate": ("ffffff", 0.45, 0.0),
    "jersey": ("e4322b", 0.86, 0.0),
    "jersey2": ("f4f2ea", 0.86, 0.0),
    "pants": ("23303f", 0.88, 0.0),
    "pants2": ("e4322b", 0.86, 0.0),
    "boot": ("f0eee6", 0.5, 0.0),
    "boot2": ("20242a", 0.6, 0.0),
    "glove": ("1c1f24", 0.8, 0.0),
    "helmet": ("f4f2ea", 0.16, 0.0),
    "helmet2": ("e4322b", 0.16, 0.0),
    "goggle": ("20242a", 0.5, 0.0),
    "lens": ("ff9a2e", 0.06, 0.35),
    "skin": ("b98463", 0.7, 0.0),
}


# Layers of public/textures/surface.webp, painted by surfaces.py, and how many metres one tile covers.
SURF = {
    "none": 1.0, "paint": 1.6, "steel": 0.8, "rust": 1.2, "wood": 1.3, "bark": 1.3, "birch": 1.1, "straw": 0.55,
    "concrete": 1.6, "tin": 0.9, "cloth": 0.62, "rubber": 0.7, "gravel": 1.1, "rock": 2.4, "shingle": 1.5, "rings": 1.0, "cactus": 0.5,
}
# how much separate parts of one material differ in brightness, so planks and logs are not all alike
TONE = {"wood": 0.2, "bark": 0.12, "shingle": 0.06, "straw": 0.1, "rust": 0.1, "rock": 0.12, "steel": 0.08, "concrete": 0.05, "tin": 0.05, "paint": 0.03, "rings": 0.1}


def srgb(hexstr):
    out = []
    for i in (0, 2, 4):
        c = int(hexstr[i : i + 2], 16) / 255.0
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return out


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def material(name, color=None, rough=None, metal=None, emissive=None, double=False):
    m = bpy.data.materials.get(name)
    if m:
        return m
    if color is None:
        color, rough, metal = PALETTE[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    rgb = srgb(color)
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    bsdf.inputs["Roughness"].default_value = 0.6 if rough is None else rough
    bsdf.inputs["Metallic"].default_value = 0.0 if metal is None else metal
    if emissive:
        bsdf.inputs["Emission Color"].default_value = (*srgb(emissive), 1)
        bsdf.inputs["Emission Strength"].default_value = 1.0
    m.use_backface_culling = not double
    m.diffuse_color = (*rgb, 1)
    return m


# --------------------------------------------------------------- primitives

def _verts(bm, pts):
    return [bm.verts.new(p) for p in pts]


def box(center, size, rot=None, taper=1.0, taper_axis=2):
    """Box; `taper` scales the +taper_axis end face."""
    bm = bmesh.new()
    sx, sy, sz = (s * 0.5 for s in size)
    pts = []
    for x in (-1, 1):
        for y in (-1, 1):
            for z in (-1, 1):
                p = [x * sx, y * sy, z * sz]
                if (x, y, z)[taper_axis] > 0:
                    for a in range(3):
                        if a != taper_axis:
                            p[a] *= taper
                pts.append(V(p))
    m = rot.to_matrix() if hasattr(rot, "to_matrix") else (rot or Matrix.Identity(3))
    vs = _verts(bm, [m @ p + V(center) for p in pts])
    for f in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)):
        bm.faces.new([vs[i] for i in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def frame_from(d):
    d = d.normalized()
    ref = V((0, 0, 1)) if abs(d.z) < 0.92 else V((0, 1, 0))
    a = d.cross(ref).normalized()
    return a, a.cross(d).normalized()


def smooth_path(pts, per=6):
    pts = [V(p) for p in pts]
    if len(pts) < 3 or per <= 1:
        return pts
    out = []
    for i in range(len(pts) - 1):
        p0, p1, p2, p3 = pts[max(i - 1, 0)], pts[i], pts[i + 1], pts[min(i + 2, len(pts) - 1)]
        for k in range(per):
            t = k / per
            out.append(
                0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3)
            )
    out.append(pts[-1])
    return out


def tube(points, r, seg=10, per=1, closed=False, square=None, caps=True):
    """Sweep a circle (or `square`=(w,h) section) along points with parallel transport."""
    pts = smooth_path(points, per)
    n = len(pts)
    bm = bmesh.new()
    rings = []
    a = b = None
    for i, p in enumerate(pts):
        if closed:
            d = pts[(i + 1) % n] - pts[i - 1]
        else:
            d = pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]
        d.normalize()
        if a is None:
            a, b = frame_from(d)
        else:
            a = (a - d * a.dot(d)).normalized()
            b = a.cross(d).normalized()
        rr = r[min(int(i * (len(r) - 1) / max(n - 1, 1) + 0.5), len(r) - 1)] if isinstance(r, (list, tuple)) else r
        if square:
            w, h = square[0] * 0.5, square[1] * 0.5
            ring = [p + a * (x * w) + b * (y * h) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        else:
            ring = [p + (a * math.cos(t) + b * math.sin(t)) * rr for t in (math.tau * k / seg for k in range(seg))]
        rings.append(_verts(bm, ring))
    m = len(rings[0])
    wrap = None if square else _wrap(bm)
    s, big = 0.0, max(r) if isinstance(r, (list, tuple)) else r
    for i in range(n if closed else n - 1):
        r0, r1 = rings[i], rings[(i + 1) % n]
        step = (pts[(i + 1) % n] - pts[i]).length
        for k in range(m):
            f = bm.faces.new((r0[k], r0[(k + 1) % m], r1[(k + 1) % m], r1[k]))
            if wrap:
                _lay(f, wrap, ((s, k / m), (s, (k + 1) / m), (s + step, (k + 1) / m), (s + step, k / m)), math.tau * big)
        s += step
    if caps and not closed:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def _wrap(bm):
    """Loop layers that remember metres along and turns around a swept shape (see surface_uv)."""
    return bm.loops.layers.uv.new("along"), bm.loops.layers.uv.new("around")


def _lay(f, wrap, uv, circ):
    for l, q in zip(f.loops, uv):
        l[wrap[0]].uv = q
        l[wrap[1]].uv = (circ, 1)


def cyl(p0, p1, r0, r1=None, seg=16):
    return tube([p0, p1], [r0, r0 if r1 is None else r1], seg)


def lathe(profile, center=(0, 0, 0), seg=32, axis="x", closed=False):
    """profile: [(radius, offset along axis)]"""
    bm = bmesh.new()
    c = V(center)
    rings = []
    for k in range(seg):
        t = math.tau * k / seg
        ct, st = math.cos(t), math.sin(t)
        ring = []
        for rad, off in profile:
            if axis == "x":
                p = V((off, rad * ct, rad * st))
            elif axis == "y":
                p = V((rad * ct, off, rad * st))
            else:
                p = V((rad * ct, rad * st, off))
            ring.append(bm.verts.new(p + c))
        rings.append(ring)
    n = len(profile)
    wrap = _wrap(bm)
    s = [0.0]
    for i in range(n):
        s.append(s[-1] + math.dist(profile[i], profile[(i + 1) % n]))
    circ = math.tau * max(p[0] for p in profile)
    for k in range(seg):
        a, b = rings[k], rings[(k + 1) % seg]
        for i in range(n if closed else n - 1):
            j = (i + 1) % n
            f = bm.faces.new((a[i], a[j], b[j], b[i]))
            _lay(f, wrap, ((s[i], k / seg), (s[i + 1], k / seg), (s[i + 1], (k + 1) / seg), (s[i], (k + 1) / seg)), circ)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def loft(sections, caps=True):
    """Skin closed rings that all have the same vertex count."""
    bm = bmesh.new()
    rings = [_verts(bm, s) for s in sections]
    m = len(rings[0])
    wrap = _wrap(bm) if m > 8 else None  # boxy shapes are textured panel by panel instead
    s, circ = 0.0, max(sum((V(q[k]) - V(q[k - 1])).length for k in range(m)) for q in sections)
    for a, b, p, q in zip(rings, rings[1:], sections, sections[1:]):
        step = (sum((V(c) for c in q), V()) / m - sum((V(c) for c in p), V()) / m).length
        for k in range(m):
            f = bm.faces.new((a[k], a[(k + 1) % m], b[(k + 1) % m], b[k]))
            if wrap:
                _lay(f, wrap, ((s, k / m), (s, (k + 1) / m), (s + step, (k + 1) / m), (s + step, k / m)), circ)
        s += step
    if caps:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def ellipse_ring(c, rx, rz, n=12, normal="y", power=2.0, flat_bottom=None):
    """Super-ellipse ring in the plane perpendicular to `normal`."""
    out = []
    for k in range(n):
        t = math.tau * k / n
        ct, st = math.cos(t), math.sin(t)
        x = math.copysign(abs(ct) ** (2 / power), ct) * rx
        z = math.copysign(abs(st) ** (2 / power), st) * rz
        if flat_bottom is not None:
            z = max(z, flat_bottom)
        p = {"y": (x, 0, z), "z": (x, z, 0), "x": (0, x, z)}[normal]
        out.append(V(c) + V(p))
    return out


def grid(rows):
    """Open sheet from a 2D array of points."""
    bm = bmesh.new()
    vs = [_verts(bm, r) for r in rows]
    for a, b in zip(vs, vs[1:]):
        for k in range(len(a) - 1):
            bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))
    return bm


def plate(outline, thickness, axis="x", offset=0.0):
    """Extrude a 2D polygon. axis x: outline is (y,z); axis y: (x,z); axis z: (x,y)."""
    bm = bmesh.new()

    def pt(u, v, w):
        return {"x": (w, u, v), "y": (u, w, v), "z": (u, v, w)}[axis]

    a = _verts(bm, [pt(u, v, offset - thickness / 2) for u, v in outline])
    b = _verts(bm, [pt(u, v, offset + thickness / 2) for u, v in outline])
    n = len(outline)
    bm.faces.new(a)
    bm.faces.new(list(reversed(b)))
    for i in range(n):
        bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def ico(center, r, sub=2, scale=(1, 1, 1)):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    for v in bm.verts:
        v.co = V((v.co.x * scale[0], v.co.y * scale[1], v.co.z * scale[2])) + V(center)
    return bm


def surface_uv(b2, uvl, surf, grain=None, seed=0):
    """Lay the surface texture over a part in real metres, with its grain (texture x) along the part."""
    T = SURF[surf]
    R = random.Random(seed)
    ou, ov = R.random(), R.random()
    along, around = b2.loops.layers.uv.get("along"), b2.loops.layers.uv.get("around")
    if grain is None:
        cos = [v.co for v in b2.verts]
        ext = [max(c[i] for c in cos) - min(c[i] for c in cos) for i in range(3)]
        far = max(range(3), key=lambda i: ext[i])
        g = V((0, 0, 0))
        g[far] = 1
        # follow a part that lies at an angle: use its longest edge direction
        e = max(b2.edges, key=lambda e: e.calc_length(), default=None)
        if e is not None and e.calc_length() > 0.6 * V(ext).length:
            g = (e.verts[1].co - e.verts[0].co).normalized()
    else:
        g = V(grain).normalized()
    a, b = frame_from(g)
    for f in b2.faces:
        n = f.normal
        k = max(range(3), key=lambda i: abs(n.dot((g, a, b)[i])))
        pu, pv = ((b, a), (g, b), (g, a))[k]
        for l in f.loops:
            if along and l[around].uv.x > 0:
                l[uvl].uv = (l[along].uv.x / T + ou, l[along].uv.y * max(1, round(l[around].uv.x / T)) + ov)
            else:
                l[uvl].uv = (l.vert.co.dot(pu) / T + ou, l.vert.co.dot(pv) / T + ov)


def xform(bm, m):
    bm.transform(m)
    return bm


# ----------------------------------------------------------------- scene kit

class Kit:
    """Collects parts into named groups, then joins + exports them."""

    def __init__(self):
        self.groups = {}
        self.parts = 0

    def add(self, group, mat, bm, *, bevel=0.0, bevel_seg=2, sub=0, solid=0.0, mirror=False, sharp=38, solid_offset=0.0, weights=None, uv=None, crisp=False, surf=None, grain=None, tone=None):
        me = bpy.data.meshes.new(group)
        bm.to_mesh(me)
        bm.free()
        plain = not (sub or solid or bevel)
        if not plain:
            ob = bpy.data.objects.new(group, me)
            bpy.context.scene.collection.objects.link(ob)
        if crisp and sub:  # subdivide the open sheet first so panel corners stay sharp
            ss = ob.modifiers.new("ss", "SUBSURF")
            ss.levels = ss.render_levels = sub
            ss.boundary_smooth = "PRESERVE_CORNERS"
            sub = 0
        if solid:
            s = ob.modifiers.new("s", "SOLIDIFY")
            s.thickness = solid
            s.offset = solid_offset
        if bevel:
            b = ob.modifiers.new("b", "BEVEL")
            b.width = bevel
            b.segments = bevel_seg
            b.limit_method = "ANGLE"
            b.angle_limit = math.radians(32)
        if sub:
            ss = ob.modifiers.new("ss", "SUBSURF")
            ss.levels = ss.render_levels = sub
        if plain:
            new = me
        else:
            dg = bpy.context.evaluated_depsgraph_get()
            new = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
            bpy.data.objects.remove(ob)
        b2 = bmesh.new()
        b2.from_mesh(new)
        if mirror:
            geom = bmesh.ops.duplicate(b2, geom=b2.verts[:] + b2.edges[:] + b2.faces[:])["geom"]
            for g in geom:
                if isinstance(g, bmesh.types.BMVert):
                    g.co.x = -g.co.x
            bmesh.ops.reverse_faces(b2, faces=[g for g in geom if isinstance(g, bmesh.types.BMFace)])
        lim = math.radians(sharp)
        for e in b2.edges:
            e.smooth = not (len(e.link_faces) == 2 and e.calc_face_angle(0) > lim)
        for f in b2.faces:
            f.smooth = True
        uvl = b2.loops.layers.uv.new("UVMap")
        if uv:
            for f in b2.faces:
                for l in f.loops:
                    l[uvl].uv = uv(l.vert.co)
        elif surf:
            surface_uv(b2, uvl, surf, grain, self.parts)
        for extra in ("along", "around"):
            if b2.loops.layers.uv.get(extra):
                b2.loops.layers.uv.remove(b2.loops.layers.uv[extra])
        if surf:
            # brightness of this part, multiplied into the baked shading later
            t = b2.verts.layers.float.new("tone")
            j = TONE.get(surf, 0)
            base = random.Random(self.parts * 7 + 1).uniform(1 - j, 1 + j * 0.6)
            for v in b2.verts:
                v[t] = base * (tone(v.co) if callable(tone) else 1 if tone is None else tone)
        self.parts += 1
        b2.to_mesh(new)
        b2.free()
        new.materials.clear()
        new.materials.append(material(mat) if isinstance(mat, str) else mat)
        # joins the scene in join(): thousands of loose parts there would slow every later one down
        ob = bpy.data.objects.new(group, new)
        if weights:
            for bone, fn in weights.items():
                vg = ob.vertex_groups.new(name=bone)
                for v in new.vertices:
                    w = fn(v.co) if callable(fn) else fn
                    if w > 0:
                        vg.add([v.index], w, "REPLACE")
        self.groups.setdefault(group, []).append(ob)
        return ob

    def join(self, group, name=None, matrix=None):
        obs = self.groups.pop(group)
        bpy.ops.object.select_all(action="DESELECT")
        for o in obs:
            if not o.users_collection:
                bpy.context.scene.collection.objects.link(o)
            o.select_set(True)
        bpy.context.view_layer.objects.active = obs[0]
        if len(obs) > 1:
            bpy.ops.object.join()
        ob = bpy.context.view_layer.objects.active
        ob.name = name or group
        ob.data.name = ob.name
        if matrix is not None:
            ob.data.transform(matrix.inverted())
            ob.matrix_world = matrix
        return ob


def tri_count(obs):
    dg = bpy.context.evaluated_depsgraph_get()
    t = 0
    for o in obs:
        me = o.evaluated_get(dg).data
        me.calc_loop_triangles()
        t += len(me.loop_triangles)
    return t


def decimated(objects, ratios):
    """Replace meshes in place with collapsed copies (used for rival LODs)."""
    for ob in objects:
        m = ob.modifiers.new("dec", "DECIMATE")
        m.ratio = ratios.get(ob.name, 0.3)
        dg = bpy.context.evaluated_depsgraph_get()
        me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
        ob.modifiers.clear()
        ob.data = me


def crisp_normals(obs):
    """Flat panels stay flat and only the bevels catch the light."""
    for o in obs:
        m = o.modifiers.new("wn", "WEIGHTED_NORMAL")
        m.keep_sharp = True
        m.weight = 90


def light_copy(ob, ratio, name=None, crease=50):
    """A decimated twin for the distance. Call after the shading is baked."""
    c = ob.copy()
    c.data = ob.data.copy()
    c.modifiers.clear()
    c.name = c.data.name = name or ob.name + "_lod"
    bpy.context.scene.collection.objects.link(c)
    m = c.modifiers.new("dec", "DECIMATE")
    m.ratio = ratio
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(c.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    c.modifiers.clear()
    c.data = me
    me.name = c.name
    # collapsing edges loses the creases, so find them again
    b = bmesh.new()
    b.from_mesh(me)
    for e in b.edges:
        e.smooth = not (len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(crease))
    b.to_mesh(me)
    b.free()
    return c


def use_gpu():
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons.get("cycles")
    try:
        prefs.preferences.compute_device_type = "OPTIX"
        prefs.preferences.get_devices()
        for d in prefs.preferences.devices:
            d.use = d.type != "CPU"
        sc.cycles.device = "GPU"
    except Exception:  # any machine without OptiX still works, just slower
        sc.cycles.device = "CPU"


def bake_ao(objects, samples=24, distance=0.6, lo=0.28, isolate=True, ground=False):
    """Bake ambient occlusion into a vertex colour attribute named COLOR_0."""
    sc = bpy.context.scene
    use_gpu()
    sc.cycles.samples = samples
    if sc.world is None:
        sc.world = bpy.data.worlds.new("w")
    sc.world.light_settings.distance = distance
    floor = None
    if ground:
        me = bpy.data.meshes.new("floor")
        b = box((0, 0, -0.05), (200, 200, 0.1))
        b.to_mesh(me)
        b.free()
        floor = bpy.data.objects.new("floor", me)
        sc.collection.objects.link(floor)
    vis = {o: o.hide_render for o in sc.objects}
    for ob in objects:
        if isolate:
            for o in sc.objects:
                if o.type == "MESH":
                    o.hide_render = o is not ob and o is not floor
        me = ob.data
        while me.color_attributes:
            me.color_attributes.remove(me.color_attributes[0])
        ca = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
        me.color_attributes.active_color = ca
        me.color_attributes.render_color_index = 0
        bpy.ops.object.select_all(action="DESELECT")
        ob.select_set(True)
        bpy.context.view_layer.objects.active = ob
        bpy.ops.object.bake(type="AO", target="VERTEX_COLORS")
        tone = me.attributes.get("tone")
        for i, d in enumerate(ca.data):
            c = lo + (1 - lo) * min(1.0, d.color[0] * 1.08)
            if tone:
                c = min(1.0, c * tone.data[i].value)
            d.color = (c, c, c, 1)
        if tone:
            me.attributes.remove(tone)
    for o, h in vis.items():
        o.hide_render = h
    if floor:
        bpy.data.objects.remove(floor)


def export(name, objects=None, skins=False):
    os.makedirs(OUT, exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    for o in objects or bpy.context.scene.objects:
        o.select_set(True)
    path = os.path.join(OUT, name + ".glb")
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_apply=not skins,
        export_yup=True,
        export_vertex_color="ACTIVE",
        export_all_vertex_colors=False,
        export_active_vertex_color_when_no_material=True,
        export_animations=False,
        export_skins=skins,
        export_materials="EXPORT",
        export_cameras=False,
        export_lights=False,
    )
    print("EXPORTED", name, round(os.path.getsize(path) / 1024), "KB")


def render(name, cam, target, lens=50, res=(900, 640), sun=(-0.5, 0.35, 0.8), samples=24, ground=True, world=(0.55, 0.62, 0.72)):
    """Quick Cycles contact-sheet frame for visual review (not shipped)."""
    os.makedirs(SHOTS, exist_ok=True)
    sc = bpy.context.scene
    if sc.camera is None:
        cd = bpy.data.cameras.new("c")
        sc.camera = bpy.data.objects.new("c", cd)
        sc.collection.objects.link(sc.camera)
        ld = bpy.data.lights.new("sun", "SUN")
        ld.energy = 3.6
        ld.angle = 0.05
        lo = bpy.data.objects.new("sun", ld)
        lo.rotation_euler = V(sun).to_track_quat("Z", "Y").to_euler()
        sc.collection.objects.link(lo)
        sc.world = sc.world or bpy.data.worlds.new("w")
        sc.world.use_nodes = True
        bg = sc.world.node_tree.nodes.get("Background")
        if bg:
            bg.inputs[0].default_value = (*world, 1)
            bg.inputs[1].default_value = 0.8
        if ground:
            me = bpy.data.meshes.new("previewground")
            b = box((0, 0, -0.05), (400, 400, 0.1))
            b.to_mesh(me)
            b.free()
            me.materials.append(material("previewground", "8a6748", 0.95, 0))
            sc.collection.objects.link(bpy.data.objects.new("previewground", me))
    c = sc.camera
    c.data.lens = lens
    c.data.clip_end = 2000
    c.location = cam
    c.rotation_euler = (V(target) - V(cam)).to_track_quat("-Z", "Y").to_euler()
    use_gpu()
    sc.cycles.samples = samples
    sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.image_settings.file_format = "PNG"
    sc.render.filepath = os.path.join(SHOTS, name + ".png")
    bpy.ops.render.render(write_still=True)


def fbm(p, octaves=4, scale=1.0):
    return noise.fractal(V(p) * scale, 1.0, 2.0, octaves)


def preview_wanted():
    return "--preview" in sys.argv


def rng(seed):
    return random.Random(seed)
