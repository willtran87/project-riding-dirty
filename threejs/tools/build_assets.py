"""Rebuild the models in public/models from the scripts in blender/.

    python tools/build_assets.py            everything
    python tools/build_assets.py bike rider only these

Needs Blender 5.x and Node. Set BLENDER to the executable if it is not found by itself.
"""
import glob
import os
import shutil
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KITS = ["bike", "rider", "surfaces", "nature", "props", "buildings", "machines", "people"]


def find_blender():
    places = [os.environ.get("BLENDER"), shutil.which("blender")]
    places += sorted(glob.glob(r"C:\Program Files\Blender Foundation\Blender *\blender.exe"), reverse=True)
    places += ["/Applications/Blender.app/Contents/MacOS/Blender"]
    for p in places:
        if p and os.path.isfile(p):
            return p
    sys.exit("Blender was not found. Install it or set the BLENDER environment variable to its path.")


def build(blender, kit):
    start = time.time()
    run = subprocess.run(
        [blender, "-b", "--factory-startup", "--python-exit-code", "1", "-P", os.path.join("blender", f"{kit}.py")],
        cwd=ROOT, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace",
    )
    print(f"{kit}: {'ok' if run.returncode == 0 else 'FAILED'} in {time.time() - start:.0f} s", flush=True)
    if run.returncode:
        print("\n".join(run.stdout.splitlines()[-25:]))
    return run.returncode == 0


def main():
    want = sys.argv[1:] or KITS
    unknown = [k for k in want if k not in KITS]
    if unknown:
        sys.exit(f"Unknown kit: {', '.join(unknown)}. Choose from {', '.join(KITS)}.")
    blender = find_blender()
    with ThreadPoolExecutor(3) as pool:
        ok = all(list(pool.map(lambda kit: build(blender, kit), want)))
    # Blender leaves full-size files in blender/out; the game downloads the packed ones
    models = [k + end for k in want for end in ("", "_lod") if os.path.isfile(os.path.join(ROOT, "blender", "out", k + end + ".glb"))]
    if ok and models:
        ok = subprocess.run(["node", os.path.join("tools", "pack_models.mjs"), *models], cwd=ROOT).returncode == 0
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
