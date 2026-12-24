"""The rider's skeleton, how clothes hang on it, and the riding pose they are draped in."""
import json
import os

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))

# Rest pose: arms straight out. src/render/bikeview.ts relies on these positions.
BONES = {
    "hips": ((0, 0, 0.95), (0, 0, 1.08)),
    "spine": ((0, 0, 1.08), (0, 0, 1.26)),
    "chest": ((0, 0, 1.26), (0, 0, 1.5)),
    "head": ((0, 0, 1.5), (0, 0, 1.8)),
}
for _t, _s in (("R", 1), ("L", -1)):
    BONES |= {
        f"upperArm{_t}": ((0.19 * _s, 0, 1.42), (0.46 * _s, 0, 1.42)),
        f"foreArm{_t}": ((0.46 * _s, 0, 1.42), (0.71 * _s, 0, 1.42)),
        f"hand{_t}": ((0.71 * _s, 0, 1.42), (0.8 * _s, 0, 1.42)),
        f"thigh{_t}": ((0.1 * _s, 0, 0.92), (0.105 * _s, 0, 0.5)),
        f"shin{_t}": ((0.105 * _s, 0, 0.5), (0.105 * _s, 0, 0.1)),
        f"foot{_t}": ((0.105 * _s, 0, 0.1), (0.105 * _s, 0.12, 0.05)),
    }
NAMES = list(BONES)
REST = {n: np.array(a, float) for n, (a, _) in BONES.items()}

# The attack position as the game poses it, written by tools/ride_pose.mjs: position then quaternion (x, y, z, w), y up.
with open(os.path.join(HERE, "ride_pose.json")) as f:
    _raw = json.load(f)
RIDE = {n: (np.array((v[0], -v[2], v[1])), np.array((v[6], v[3], -v[5], v[4]))) for n, v in _raw.items()}


def quat_matrix(q):
    w, x, y, z = q / np.linalg.norm(q)
    return np.array(((1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)), (2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)), (2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y))))


def riding():
    """3x4 matrix per bone, in the order of NAMES, taking rest positions to the riding pose."""
    out = []
    for n in NAMES:
        p, r = RIDE[n][0], quat_matrix(RIDE[n][1])
        out.append(np.concatenate([r, (p - r @ REST[n])[:, None]], 1))
    return np.array(out)


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


RADIUS = {"hips": 0.15, "spine": 0.15, "chest": 0.16, "head": 0.06}


def weights(p, bones, soft=0.075):
    """Bone weights (one column per name in NAMES) from the distance to each bone, for points in the rest pose."""
    d = np.full((len(p), len(NAMES)), 9.0)
    for j, n in enumerate(NAMES):
        if n not in bones and n[:-1] not in bones:
            continue
        a, b = (np.array(e, float) for e in BONES[n])
        ab = b - a
        t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1)
        d[:, j] = np.linalg.norm(p - (a + t[:, None] * ab), axis=1) - RADIUS.get(n, 0.07 if "Arm" in n else 0.085)
    w = np.maximum(0, 1 - (d - d.min(1, keepdims=True)) / soft) ** 2
    for j, n in enumerate(NAMES):  # nothing pulls on the other side of the body
        if n[-1] in "RL":
            w[:, j] *= smoothstep(-0.03, 0.03, p[:, 0] * (1 if n[-1] == "R" else -1))
    cut = np.sort(w, 1)[:, -4][:, None]
    w = np.where(w >= cut, w, 0)
    return w / np.maximum(1e-9, w.sum(1, keepdims=True))


def rigid(n, bone):
    w = np.zeros((n, len(NAMES)))
    w[:, NAMES.index(bone)] = 1
    return w


def skin(p, w, mats):
    m = np.einsum("vb,bij->vij", w, mats)
    return np.einsum("vij,vj->vi", m[:, :, :3], p) + m[:, :, 3]


def unskin(p, w, mats, normals=None):
    """Where a point must sit in the rest pose for the skeleton to carry it to p."""
    m = np.einsum("vb,bij->vij", w, mats)
    inv = np.linalg.inv(m[:, :, :3])
    q = np.einsum("vij,vj->vi", inv, p - m[:, :, 3])
    if normals is None:
        return q
    n = np.einsum("vij,vj->vi", inv, normals)
    return q, n / np.maximum(1e-9, np.linalg.norm(n, axis=1, keepdims=True))
