#!/usr/bin/env python3
"""Build batiie.ico (16–256 px) from the generated tile PNGs (Pillow)."""

import os
from PIL import Image

SRC = "/home/z/my-project/download/brand-assets/app-icons"
OUT = os.path.join(SRC, "batiie.ico")

SIZES = [16, 24, 32, 48, 64, 128, 256]

# Use the largest tile as the master and downscale with LANCZOS;
# for 16–48 px swap in the shell-glyph tiles (already designed for small sizes).
master = Image.open(os.path.join(SRC, "batiie-tile-1024.png")).convert("RGBA")

frames = []
for s in SIZES:
    if s <= 48:
        src = Image.open(os.path.join(SRC, f"batiie-tile-{s}.png")).convert("RGBA")
        img = src if src.size == (s, s) else src.resize((s, s), Image.LANCZOS)
    else:
        img = master.resize((s, s), Image.LANCZOS)
    frames.append(img)

master256 = frames[-1]
master256.save(
    OUT,
    format="ICO",
    append_images=frames[:-1],
)
print("saved", OUT, os.path.getsize(OUT), "bytes")
