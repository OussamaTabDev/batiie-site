#!/usr/bin/env python3
"""Sample the uploaded snail logo to extract geometry + colors (scaled coords)."""

from PIL import Image

img = Image.open("/home/z/my-project/upload/pasted_image_1794294732375.png").convert("RGB")
W, H = img.size
px = img.load()
S = 1536 / 880.0  # preview -> actual scale

def is_lit(c, thr=60):
    return c[0] + c[1] + c[2] > thr * 3

def X(v): return int(v * S)
def Y(v): return int(v * S)

# horizontal scan through shell center
for y8 in (265, 275, 285):
    y = Y(y8)
    runs = []
    start = None
    for x in range(X(200), X(640)):
        lit = is_lit(px[x, y])
        if lit and start is None:
            start = x
        elif not lit and start is not None:
            runs.append((start, x - 1, px[(start + x - 1) // 2, y]))
            start = None
    print(f"y8={y8} (y={y}) runs:", [(a, b, b - a + 1, c) for a, b, c in runs])

# vertical scan through shell center
for x8 in (420, 435, 450):
    x = X(x8)
    runs = []
    start = None
    for y in range(Y(120), Y(460)):
        lit = is_lit(px[x, y])
        if lit and start is None:
            start = y
        elif not lit and start is not None:
            runs.append((start, y - 1, px[x, (start + y - 1) // 2]))
            start = None
    print(f"x8={x8} (x={x}) runs:", [(a, b, b - a + 1, c) for a, b, c in runs])

# key color samples (880-space coords scaled)
samples = {
    "ring top-left": (330, 195),
    "ring left": (292, 272),
    "ring bottom": (420, 378),
    "ring top-right": (515, 200),
    "spiral top": (440, 218),
    "spiral right": (500, 275),
    "spiral lime tip": (498, 328),
    "center blob": (432, 282),
    "body head top": (640, 265),
    "body face": (672, 300),
    "body chest": (650, 360),
    "body foot": (500, 415),
    "body tail": (250, 405),
    "antenna line": (640, 210),
    "antenna dot 1": (652, 155),
    "antenna dot 2": (700, 182),
    "speed line top L": (180, 240),
    "speed line top R": (250, 240),
    "speed line mid L": (160, 287),
    "speed line mid R": (250, 287),
    "speed line bot R": (250, 333),
}
for name, (x8, y8) in samples.items():
    x, y = X(x8), Y(y8)
    print(f"{name:20s} 880({x8},{y8}) = {px[x, y]}")

# speed line rows: scan region left of shell
print("\nspeed line rows (880 x 130..262, y 200..360):")
prev = False
for y8 in range(200, 360):
    y = Y(y8)
    row = [x for x in range(X(130), X(262)) if is_lit(px[x, y])]
    cur = bool(row)
    if cur and not prev:
        y_start = y8
        row_start = row
    if prev and not cur:
        print(f"  band y8 {y_start}..{y8-1}: x8 {min(row_start)/S:.0f}..{max(row_start)/S:.0f} sample={px[(min(row_start)+max(row_start))//2, Y(y_start + (y8-y_start)//2)]}")
    prev = cur
