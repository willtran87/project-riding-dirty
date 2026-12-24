"""Motocross rider: one skinned mesh (body + rigid gear) in a T-pose, facing +Y."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils.bvhtree import BVHTree  # noqa: E402

from lib import *  # noqa: E402,F403

reset()
K = Kit()

BONES = {
    "hips": ((0, 0, 0.95), (0, 0, 1.08)),
    "spine": ((0, 0, 1.08), (0, 0, 1.26)),
    "chest": ((0, 0, 1.26), (0, 0, 1.5)),
    "head": ((0, 0, 1.5), (0, 0, 1.8)),
}
for tag, s in (("R", 1), ("L", -1)):
    BONES |= {
        f"upperArm{tag}": ((0.19 * s, 0, 1.42), (0.46 * s, 0, 1.42)),
        f"foreArm{tag}": ((0.46 * s, 0, 1.42), (0.71 * s, 0, 1.42)),
        f"hand{tag}": ((0.71 * s, 0, 1.42), (0.8 * s, 0, 1.42)),
        f"thigh{tag}": ((0.1 * s, 0, 0.92), (0.105 * s, 0, 0.5)),
        f"shin{tag}": ((0.105 * s, 0, 0.5), (0.105 * s, 0, 0.1)),
        f"foot{tag}": ((0.105 * s, 0, 0.1), (0.105 * s, 0.12, 0.05)),
    }
RADIUS = {"hips": 0.15, "spine": 0.15, "chest": 0.16, "head": 0.06}


def seg_dist(p, a, b):
    a, b = V(a), V(b)
    ab = b - a
    t = max(0.0, min(1.0, (p - a).dot(ab) / ab.length_squared))
    return (p - (a + ab * t)).length


def body_weights(p):
    out = {}
    for name, (a, b) in BONES.items():
        if name.startswith(("hand", "foot")):
            continue
        if name[-1] == "R" and p.x < -0.02 or name[-1] == "L" and p.x > 0.02:
            continue
        r = RADIUS.get(name, 0.07 if "Arm" in name else 0.085)
        out[name] = seg_dist(p, a, b) - r
    if p.z > 1.53:
        return {"head": 1.0}
    lo = min(out.values())
    w = {k: max(0.0, 1 - (d - lo) / 0.075) ** 2 for k, d in out.items()}
    top = sorted(w.items(), key=lambda kv: -kv[1])[:4]
    tot = sum(v for _, v in top)
    return {k: v / tot for k, v in top if v / tot > 0.01}


# ---------------------------------------------------------------- soft body
def body_mesh():
    raw = bmesh.new()

    def join(bm):
        me = bpy.data.meshes.new("t")
        bm.to_mesh(me)
        bm.free()
        raw.from_mesh(me)
        bpy.data.meshes.remove(me)

    torso = []
    for z, y, rx, ry in ((0.86, -0.01, 0.125, 0.1), (0.92, -0.012, 0.165, 0.128), (0.99, -0.006, 0.166, 0.125), (1.07, 0.002, 0.157, 0.115), (1.18, 0.006, 0.168, 0.122),
                         (1.3, 0.004, 0.19, 0.136), (1.39, 0.0, 0.196, 0.13), (1.45, -0.004, 0.165, 0.108), (1.5, -0.004, 0.085, 0.082), (1.6, 0.0, 0.066, 0.068)):
        torso.append(ellipse_ring((0, y, z), rx, ry, 24, "z", 2.35))
    join(loft(torso))
    for s in (-1, 1):
        join(tube([(0.12 * s, 0, 1.415), (0.22 * s, 0, 1.42), (0.34 * s, 0, 1.42), (0.46 * s, -0.004, 1.42)], [0.085, 0.083, 0.071, 0.061], 18, 3))
        join(tube([(0.45 * s, -0.004, 1.42), (0.53 * s, 0, 1.42), (0.63 * s, 0, 1.42), (0.72 * s, 0, 1.42)], [0.061, 0.063, 0.052, 0.041], 18, 3))
        join(tube([(0.085 * s, -0.005, 0.94), (0.1 * s, 0.0, 0.8), (0.105 * s, 0.006, 0.64), (0.105 * s, 0.012, 0.5)], [0.112, 0.108, 0.09, 0.077], 20, 3))
        join(tube([(0.105 * s, 0.012, 0.52), (0.105 * s, 0.006, 0.42), (0.105 * s, -0.004, 0.33), (0.105 * s, 0, 0.2)], [0.078, 0.075, 0.066, 0.05], 20, 3))
        join(ico((0.068 * s, -0.052, 0.93), 0.1, 3))
        join(ico((0.105 * s, 0.04, 0.5), 0.058, 3))
    me = bpy.data.meshes.new("body")
    raw.to_mesh(me)
    raw.free()
    ob = bpy.data.objects.new("body", me)
    bpy.context.scene.collection.objects.link(ob)
    m = ob.modifiers.new("r", "REMESH")
    m.mode = "VOXEL"
    m.voxel_size = 0.0105
    sm = ob.modifiers.new("s", "SMOOTH")
    sm.factor, sm.iterations = 0.5, 7
    dg = bpy.context.evaluated_depsgraph_get()
    out = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    # cloth: folds gather at the elbows, waist, crotch and behind the knees
    out.update()
    nrm = [v.normal.copy() for v in out.vertices]
    for v, n in zip(out.vertices, nrm):
        p = v.co
        k = 0.0045
        k += 0.007 * math.exp(-((abs(p.x) - 0.46) / 0.07) ** 2) * (p.z > 1.3)
        k += 0.006 * math.exp(-((p.z - 1.04) / 0.06) ** 2) * (abs(p.x) < 0.25)
        k += 0.006 * math.exp(-((p.z - 0.47) / 0.07) ** 2)
        arm = abs(p.x) > 0.22 and p.z > 1.25
        q = V((p.x * 26, p.y * 9, p.z * 9)) if arm else V((p.x * 9, p.y * 9, p.z * 24))
        q += V((noise.noise(p * 7), noise.noise(p * 7 + V((9, 1, 4))), 0)) * 1.4
        f = 1 - abs(noise.noise(q)) * 2
        v.co = p + n * (f * k)
    ob.modifiers.clear()
    ob.data = out
    d = ob.modifiers.new("d", "DECIMATE")
    d.ratio = 6400 / max(1, len(out.polygons) * 2)
    dg = bpy.context.evaluated_depsgraph_get()
    fin = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    bpy.data.objects.remove(ob)
    bm = bmesh.new()
    bm.from_mesh(fin)
    for co, no in (((0, 0, 0.985), (0, 0, 1)), ((0.24, 0, 0), (1, 0, 0)), ((-0.24, 0, 0), (1, 0, 0)), ((0.36, 0, 0), (1, 0, 0)), ((-0.36, 0, 0), (1, 0, 0)),
                   ((0, 0, 1.5), (0, 0, 1)), ((0.142, 0, 0), (1, 0, 0)), ((-0.142, 0, 0), (1, 0, 0)), ((0, 0, 0.62), (0, 0, 1)), ((0, 0, 0.545), (0, 0, 1))):
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-4, plane_co=co, plane_no=no)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    return bm


def region(c):
    ax = abs(c.x)
    if c.z > 1.5 and ax < 0.12:
        return "goggle"
    if c.z > 0.985:
        if 0.24 < ax < 0.36:
            return "jersey2"
        return "jersey"
    if 0.545 < c.z < 0.62 or (ax > 0.142 and c.z > 0.62):
        return "pants2"
    return "pants"


src = body_mesh()
bvh = BVHTree.FromBMesh(src)
W = {}


def add_soft(mat, bm, **kw):
    ob = K.add("rider", mat, bm, sharp=180, **kw)
    for v in ob.data.vertices:
        for b, w in body_weights(v.co).items():
            vg = ob.vertex_groups.get(b) or ob.vertex_groups.new(name=b)
            vg.add([v.index], w, "REPLACE")


for mat in ("jersey", "jersey2", "pants", "pants2", "goggle"):
    b = src.copy()
    b.faces.ensure_lookup_table()
    kill = [f for f in b.faces if region(f.calc_center_median()) != mat]
    bmesh.ops.delete(b, geom=kill, context="FACES")
    add_soft(mat, b)


def rigid(bone, mat, bm, **kw):
    return K.add("rider", mat, bm, weights={bone: 1.0}, **kw)


# printed back number, shrink-wrapped to the jersey
rows = []
for i in range(9):
    z = 1.44 - 0.3 * i / 8
    row = []
    for j in range(9):
        x = -0.135 + 0.27 * j / 8
        hit = bvh.ray_cast(V((x, -1, z)), V((0, 1, 0)))
        row.append((hit[0] if hit[0] else V((x, -0.12, z))) + V((0, -0.0065, 0)))
    rows.append(row)
bm = grid(rows)
bm.normal_update()
if sum(f.normal.y for f in bm.faces) > 0:
    bmesh.ops.reverse_faces(bm, faces=bm.faces)
add_soft("plate", bm, uv=lambda p: (0.5 + 0.5 * min(max((p.x + 0.135) / 0.27, 0.004), 0.996), 0.5 * min(max((p.z - 1.14) / 0.3, 0.004), 0.996)))

# neck brace collar
rigid("chest", "boot2", lathe([(0.1, 0.0), (0.135, -0.008), (0.142, 0.018), (0.12, 0.034), (0.096, 0.028)], (0, 0.004, 1.475), 28, "z", closed=True), sub=1)

# ------------------------------------------------------------------- helmet
HC = V((0, 0.012, 1.665))


def shell(az, el, scale=1.0):
    """Helmet skin: az 0 = straight ahead, positive to rider's right."""
    ca, sa, ce, se = math.cos(az), math.sin(az), math.cos(el), math.sin(el)
    x, y, z = sa * ce * 0.13, ca * ce * 0.158, se * 0.142
    front = max(0.0, ca) ** 2.2
    low = math.exp(-(((el + 0.52) / 0.3) ** 2))
    y += 0.072 * front * low  # chin bar
    x *= 1 - 0.16 * front * low
    rear = max(0.0, -ca) ** 2
    y -= 0.022 * rear * math.exp(-(((el - 0.05) / 0.4) ** 2))
    z += 0.01 * rear * max(0.0, se)
    x *= 1 + 0.05 * math.exp(-(((el + 0.35) / 0.25) ** 2))
    return HC + V((x, y, z)) * scale


NA, EL0, EL1, NE = 40, -0.98, math.pi / 2, 18
bm = bmesh.new()
ring = []
for j in range(NE + 1):
    el = EL0 + (EL1 - EL0) * j / NE
    ring.append([bm.verts.new(shell(math.tau * i / NA - math.pi, el)) for i in range(NA)])
for j in range(NE):
    el = EL0 + (EL1 - EL0) * (j + 0.5) / NE
    for i in range(NA):
        az = math.tau * (i + 0.5) / NA - math.pi
        port = abs(az) < 0.92 and -0.27 < el < 0.46
        corner = abs(az) > 0.8 and (el < -0.18 or el > 0.36)
        if port and not corner:
            continue
        k = (i + 1) % NA
        bm.faces.new((ring[j][i], ring[j][k], ring[j + 1][k], ring[j + 1][i]))
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS")
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
if sum(f.normal.dot(f.calc_center_median() - HC) for f in bm.faces) < 0:  # open shell: recalc can pick inward
    bmesh.ops.reverse_faces(bm, faces=bm.faces)
rigid("head", "helmet", bm, solid=0.012, solid_offset=-1, sub=1)


def patch(mat, f, nu, nv, **kw):
    bm = grid([[f(u / nu, v / nv) for v in range(nv + 1)] for u in range(nu + 1)])
    bm.normal_update()
    if sum(fc.normal.dot(fc.calc_center_median() - HC) for fc in bm.faces) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    rigid("head", mat, bm, **kw)


# graphics: crown stripes and side slashes
for s in (-1, 1):
    def crown(u, v, s=s):
        t = 0.62 + u * 2.5
        off = s * (0.016 + 0.036 * v * (1 - 0.35 * u))
        d = V((off, math.cos(t) * 0.158, math.sin(t) * 0.142))
        az = math.atan2(d.x, d.y)
        return shell(az, math.asin(min(1, d.z / 0.142 / max(1e-6, math.sqrt((d.x / 0.13) ** 2 + (d.y / 0.158) ** 2 + (d.z / 0.142) ** 2)))), 1.012)

    patch("helmet2", crown, 22, 3)
    patch("helmet2", lambda u, v, s=s: shell(s * (0.72 + 1.75 * u), -0.62 + 0.34 * u + v * (0.3 - 0.22 * u), 1.012), 20, 3)
    patch("goggle", lambda u, v, s=s: shell(s * (0.86 + 2.3 * u), 0.02 + 0.24 * v, 1.014), 24, 2)
    # chin vents
    for k in range(3):
        patch("goggle", lambda u, v, s=s, k=k: shell(s * (0.12 + 0.13 * k + 0.08 * u), -0.6 + 0.16 * v, 1.012), 2, 2)
# goggles fill the eye port
patch("goggle", lambda u, v: shell(-0.98 + 1.96 * u, -0.34 + 0.86 * v, 0.945), 22, 8)
patch("lens", lambda u, v: shell(-0.78 + 1.56 * u, -0.05 - 0.05 * math.cos((u - 0.5) * math.pi * 2) + (0.42 + 0.05 * math.cos((u - 0.5) * math.pi * 2)) * v, 0.985), 24, 8)
fr = []
for k in range(32):
    t = math.tau * k / 32
    ct, st = math.cos(t), math.sin(t)
    a = math.copysign(abs(ct) ** 0.55, ct) * 0.8
    e = 0.165 + math.copysign(abs(st) ** 0.6, st) * (0.235 if st > 0 else 0.225 - 0.05 * math.exp(-((a / 0.2) ** 2)))
    fr.append(shell(a, e, 0.985))
rigid("head", "helmet2", tube(fr, 0.0095, 6, closed=True))
# peak
rows = []
for i in range(6):
    u = i / 5
    row = []
    for j in range(9):
        w = (j / 8 - 0.5) * 2
        hw = 0.108 - 0.03 * u
        droop = 0.032 * abs(w) ** 2.4
        ridge = 0.007 * math.exp(-(((abs(w) - 0.34) / 0.13) ** 2))
        row.append(HC + V((w * hw, 0.095 + 0.165 * u - 0.03 * w * w * (1 - u) - 0.022 * w * w * u, 0.102 + 0.03 * math.sin(u * 1.9) - droop + ridge)))
    rows.append(row)
rigid("head", "helmet2", grid(rows), solid=0.005, sub=1, crisp=True)

# ------------------------------------------------------------ gloves + boots
for tag, s in (("R", 1), ("L", -1)):
    hx = lambda x, y, z, s=s: V(((0.71 + x) * s, y, 1.42 + z))  # noqa: E731
    h = f"hand{tag}"
    rigid(h, "glove", loft([[hx(x, y * w, z * t + dz) for y, z in ((-1, -0.6), (-0.6, -1), (0.6, -1), (1, -0.6), (1, 0.6), (0.6, 1), (-0.6, 1), (-1, 0.6))]
                            for x, w, t, dz in ((-0.035, 0.035, 0.034, 0), (0.0, 0.034, 0.03, 0), (0.04, 0.041, 0.022, 0.003), (0.085, 0.043, 0.018, 0.004), (0.1, 0.04, 0.013, 0.002))]), sub=1)
    rigid(h, "jersey2", loft([[hx(x, y * w, z * t) for y, z in ((-1, -0.6), (-0.6, -1), (0.6, -1), (1, -0.6), (1, 0.6), (0.6, 1), (-0.6, 1), (-1, 0.6))]
                              for x, w, t in ((-0.045, 0.043, 0.043), (-0.02, 0.042, 0.042))]), sub=1)
    for i in range(4):
        y = -0.033 + i * 0.0218
        r = 0.0115 if i in (1, 2) else 0.0105
        rigid(h, "glove", tube([hx(0.084, y, 0.004), hx(0.112, y, -0.004), hx(0.12, y, -0.032), hx(0.1, y, -0.054), hx(0.074, y, -0.05)], [r * 1.1, r * 1.12, r, r, r * 0.9], 6, 1))
        rigid(h, "jersey2", box(hx(0.092, y, 0.0165), (0.03, 0.015, 0.008), taper=0.7))
    rigid(h, "glove", tube([hx(0.03, 0.034, -0.008), hx(0.055, 0.056, -0.028), hx(0.082, 0.05, -0.052), hx(0.1, 0.03, -0.058)], [0.016, 0.0135, 0.012, 0.0105], 6, 1))

    c = 0.105 * s
    shin, foot = f"shin{tag}", f"foot{tag}"
    rigid(shin, "boot", loft([ellipse_ring((c, y, z), rx, ry, 18, "z", 2.5) for z, y, rx, ry in
                              ((0.385, 0.004, 0.078, 0.086), (0.375, 0.004, 0.082, 0.09), (0.31, -0.004, 0.077, 0.085), (0.22, -0.006, 0.063, 0.074), (0.14, 0.0, 0.058, 0.071), (0.075, 0.004, 0.05, 0.066))]), sub=1)
    rows = []
    for z, w, y in ((0.378, 0.05, 0.1), (0.29, 0.052, 0.094), (0.2, 0.045, 0.082), (0.12, 0.042, 0.084)):
        rows.append([V((c - w, y - 0.032, z)), V((c - w * 0.5, y, z)), V((c + w * 0.5, y, z)), V((c + w, y - 0.032, z))])
    rigid(shin, "boot2", grid(rows), solid=0.007, sub=1, crisp=True)
    for z, rx, ry in ((0.335, 0.083, 0.09), (0.27, 0.074, 0.084), (0.205, 0.065, 0.078)):
        rigid(shin, "boot2", tube(ellipse_ring((c, -0.002, z), rx, ry, 16, "z", 2.4), 0.006, 4, closed=True))
        rigid(shin, "steel", box((c + s * (rx + 0.004), 0.012, z), (0.009, 0.034, 0.02)), bevel=0.003)
    rigid(foot, "boot", loft([ellipse_ring((c, y, z), rx, rz, 16, "y", 2.8) for y, z, rx, rz in
                              ((-0.098, 0.06, 0.028, 0.034), (-0.085, 0.064, 0.041, 0.044), (-0.03, 0.074, 0.049, 0.054), (0.04, 0.066, 0.05, 0.047), (0.11, 0.053, 0.053, 0.034), (0.175, 0.048, 0.047, 0.027), (0.2, 0.046, 0.032, 0.018))]), sub=1)
    rigid(foot, "boot2", plate([(c + x, y) for x, y in ((-0.036, -0.1), (0.036, -0.1), (0.05, -0.05), (0.047, 0.03), (0.058, 0.11), (0.05, 0.18), (0.028, 0.212), (-0.028, 0.212), (-0.05, 0.18), (-0.056, 0.11), (-0.047, 0.03), (-0.05, -0.05))], 0.026, "z", 0.014), bevel=0.005)
    rigid(foot, "boot2", loft([ellipse_ring((c, y, z), rx, rz, 14, "y", 2.8) for y, z, rx, rz in ((0.135, 0.05, 0.0545, 0.036), (0.18, 0.048, 0.049, 0.031), (0.207, 0.046, 0.034, 0.021))]), sub=1)
    rigid(foot, "steel", box((c + s * 0.05, 0.03, 0.09), (0.009, 0.034, 0.02)), bevel=0.003)

rider = K.join("rider")
print("TRIS rider", tri_count([rider]))
bake_ao([rider], samples=20, distance=0.22, lo=0.38)

arm = bpy.data.armatures.new("rig")
rig = bpy.data.objects.new("rig", arm)
bpy.context.scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="EDIT")
for name, (a, b) in BONES.items():
    e = arm.edit_bones.new(name)
    e.head, e.tail = a, b
bpy.ops.object.mode_set(mode="OBJECT")
rider.parent = rig
mod = rider.modifiers.new("arm", "ARMATURE")
mod.object = rig
if preview_wanted():
    render("rider_f", (-1.4, 3.1, 1.5), (0, 0, 0.98), 55)
    render("rider_b", (1.6, -2.9, 1.7), (0, 0, 0.98), 55)
    render("rider_h", (-0.55, 0.95, 1.75), (0, 0.03, 1.64), 60)
export("rider", [rig, rider], skins=True)

# LOD: same rig, a third of the triangles
rider.modifiers.clear()
d = rider.modifiers.new("dec", "DECIMATE")
d.ratio = 0.24
bpy.context.view_layer.objects.active = rider
bpy.ops.object.modifier_apply(modifier="dec")
rider.modifiers.new("arm", "ARMATURE").object = rig
print("LOD TRIS rider", tri_count([rider]))
export("rider_lod", [rig, rider], skins=True)
