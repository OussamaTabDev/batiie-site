#!/usr/bin/env python3
"""Detailed scanlines of the snail logo."""

from PIL import Image

img = Image.open("/home/z/my-project/upload/pasted_image_1794294732375.png").convert("RGB")
W, H = img.size
px = img.load()

def is_lit(c, thr=50):
    return c[0] + c[1] + c[2] > thr * 3

def runs_h(y, x0, x1):
    runs, start = [], None
    for x in range(x0, x1):
        l = is_lit(px[x, y])
        if l and start is None: start = x
        elif not l and start is not None:
            mid = (start + x - 1) // 2
            runs.append((start, x - 1, px[mid, y])); start = None
    if start is not None:
        runs.append((start, x1 - 1, px[(start + x1) // 2, y]))
    return runs

def runs_v(x, y0, y1):
    runs, start = [], None
    for y in range(y0, y1):
        l = is_lit(px[x, y])
        if l and start is None: start = y
        elif not l and start is not None:
            mid = (start + y - 1) // 2
            runs.append((start, y - 1, px[x, mid])); start = None
    if start is not None:
        runs.append((start, y1 - 1, px[x, (start + y1) // 2]))
    return runs

print("=== horizontal scanlines (x 340..1300) ===")
for y in (270, 320, 370, 420, 470, 520, 570, 620, 670, 710):
    print(f"y={y}:", [(a, b, c) for a, b, c in runs_h(y, 340, 1300)])

print("\n=== vertical scanlines (y 250..750) ===")
for x in (380, 460, 540, 620, 700, 780, 860, 920):
    print(f"x={x}:", [(a, b, c) for a, b, c in runs_v(x, 250, 750)])

print("\n=== antenna region detail (y 250..420, x 1050..1290) ===")
for y in (270, 300, 330, 360, 390, 410):
    print(f"y={y}:", [(a, b, c) for a, b, c in runs_h(y, 1050, 1290)])

print("\n=== tail region (x 340..520, y 620..740) ===")
for y in (640, 660, 680, 700, 720, 735):
    print(f"y={y}:", [(a, b, c) for a, b, c in runs_h(y, 340, 560)])
