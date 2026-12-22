#!/usr/bin/env python3
"""Connected-component analysis of the snail logo."""

from PIL import Image
import sys
sys.setrecursionlimit(10000)

img = Image.open("/home/z/my-project/upload/pasted_image_1794294732375.png").convert("RGB")
W, H = img.size
px = img.load()

# mask of lit pixels
lit = [[(px[x, y][0] + px[x, y][1] + px[x, y][2]) > 150 for x in range(W)] for y in range(H)]

# BFS labeling
from collections import deque
label = [[-1] * W for _ in range(H)]
comps = []
for sy in range(H):
    for sx in range(W):
        if lit[sy][sx] and label[sy][sx] == -1:
            cid = len(comps)
            q = deque([(sx, sy)])
            label[sy][sx] = cid
            minx, maxx, miny, maxy, n = sx, sx, sy, sy, 0
            sumx = sumy = 0
            cols = {}
            while q:
                x, y = q.popleft()
                n += 1
                minx, maxx = min(minx, x), max(maxx, x)
                miny, maxy = min(miny, y), max(maxy, y)
                sumx += x; sumy += y
                c = px[x, y]
                key = (c[0] // 64, c[1] // 64, c[2] // 64)
                cols[key] = cols.get(key, 0) + 1
                for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < W and 0 <= ny < H and lit[ny][nx] and label[ny][nx] == -1:
                        label[ny][nx] = cid
                        q.append((nx, ny))
            comps.append(dict(id=cid, bbox=(minx, miny, maxx, maxy), n=n,
                              centroid=(sumx // n, sumy // n), cols=cols))

comps.sort(key=lambda c: -c["n"])
print(f"total components: {len(comps)}")
for c in comps[:14]:
    minx, miny, maxx, maxy = c["bbox"]
    w, h = maxx - minx + 1, maxy - miny + 1
    top_cols = sorted(c["cols"].items(), key=lambda kv: -kv[1])[:3]
    print(f"comp {c['id']}: bbox=({minx},{miny})-({maxx},{maxy}) {w}x{h} n={c['n']} centroid={c['centroid']} cols={top_cols}")
