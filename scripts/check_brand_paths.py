#!/usr/bin/env python3
"""Verify the brand paths were copied digit-perfect into logo.tsx and icon.svg."""
import re, pathlib

up = pathlib.Path("/home/z/my-project/upload/image.svg").read_text()
logo = pathlib.Path("/home/z/my-project/src/components/batiie/logo.tsx").read_text()
icon = pathlib.Path("/home/z/my-project/src/app/icon.svg").read_text()

def paths(s):
    return [re.sub(r"\s+", "", m) for m in re.findall(r'd="([^"]+)"', s)]

def strlits(s):
    """long M... string constants (logo.tsx path constants)."""
    return [re.sub(r"\s+", "", m) for m in re.findall(r'"(M[0-9][^"]{800,})"', s)]

up_paths = [p for p in paths(up) if p.startswith("M")]  # skip streak H paths
logo_paths = strlits(logo)
icon_paths = [p for p in paths(icon) if len(p) > 1000]

print("upload paths:", len(up_paths), "| logo.tsx:", len(logo_paths), "| icon.svg:", len(icon_paths))
for i, ref in enumerate(up_paths):
    ok_logo = any(ref in p or p in ref for p in logo_paths) and ref in logo_paths or ref == next((p for p in logo_paths if p[:80] == ref[:80]), None)
    exact_logo = ref in logo_paths
    exact_icon = ref in icon_paths
    print(f"path{i}: len={len(ref)} exact-in-logo={exact_logo} exact-in-icon={exact_icon}")
# also confirm prefix match to catch trailing truncation
for name, coll in (("logo", logo_paths), ("icon", icon_paths)):
    for i, ref in enumerate(up_paths):
        best = next((p for p in coll if p[:120] == ref[:120]), None)
        if best and best != ref:
            # find first divergence
            for j, (a, b) in enumerate(zip(ref, best)):
                if a != b:
                    print(f"{name} path{i}: DIVERGES at {j}: ...{ref[j-40:j]}|{ref[j:j+40]} vs ...{best[j-40:j]}|{best[j:j+40]}")
                    break
            else:
                print(f"{name} path{i}: prefix equal, length differs ({len(ref)} vs {len(best)})")
