#!/usr/bin/env python3
"""Ray-cast from shell center to map spiral band radii per angle."""

from PIL import Image
import math

img = Image.open("/home/z/my-project/upload/pasted_image_1794294732375.png").convert("RGB")
px = img.load()

CX, CY = 751.0, 505.0

def is_lit(x, y):
    c = px[int(x), int(y)]
    return c[0] + c[1] + c[2] > 150

def ray_runs(theta_deg, r_max=260):
    """returns list of (r_start, r_end, mid_color) lit runs along the ray"""
    t = math.radians(theta_deg)
    dx, dy = math.cos(t), math.sin(t)
    runs, start = [], None
    r = 0.0
    while r < r_max:
        x, y = CX + dx * r, CY + dy * r
        l = 0 <= x < 1536 and 0 <= y < 1024 and is_lit(x, y)
        if l and start is None:
            start = r
        elif not l and start is not None:
            rm = (start + r) / 2
            c = px[int(CX + dx * rm), int(CY + dy * rm)]
            runs.append((round(start), round(r), c))
            start = None
        r += 1.5
    if start is not None:
        runs.append((round(start), round(r_max), None))
    return runs

# screen angle: 0=right, 90=down, 180=left, 270=up
for a in range(0, 360, 20):
    print(f"θ={a:3d} ({'R' if a==0 else 'D' if a==90 else 'L' if a==180 else 'U' if a==270 else ''}):", ray_runs(a))
