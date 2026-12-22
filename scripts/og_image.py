#!/usr/bin/env python3
"""Generate the batiie Open Graph image (1200x630) with Pillow.

Rendered at 2x and downscaled for smooth anti-aliasing. The snail mark
is drawn from the same geometry as the site's SVG logo component.
"""

import math
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
SS = 2  # supersample factor
W2, H2 = W * SS, H * SS

INK = (5, 7, 14)
BLUE = (46, 107, 255)
BLUE_LIGHT = (91, 140, 255)
CYAN = (79, 216, 232)
LIME = (183, 244, 68)
MUTED = (151, 162, 184)

# ---------------------------------------------------------------- snail mark

# The mark is rendered from the site's actual SVG (public/logo.svg) via the
# browser at 8px/viewBox-unit and stored as a build asset. It is composited
# with a "lighten" blend so the ink background of the asset disappears into
# the poster's glows while the bright mark stays crisp.
OX, OY = 140.0, 170.0
S = 4.0  # viewBox units -> og(2x) px
LOGO_ASSET = "/home/z/my-project/scripts/og_logo.png"


def draw_snail(img):
    from PIL import ImageChops
    logo = Image.open(LOGO_ASSET).convert("RGB")
    lw, lh = int(182 * S), int(88 * S)  # asset is 8px/unit; canvas is 4px/unit
    logo = logo.resize((lw, lh), Image.LANCZOS)
    px, py = int(OX + (-4) * S), int(OY + (-3) * S)
    region = img.crop((px, py, px + lw, py + lh))
    img.paste(ImageChops.lighter(region, logo), (px, py))


# -------------------------------------------------------------------- canvas


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def main():
    img = Image.new("RGB", (W2, H2), INK)

    # --- soft radial glows ---
    glow = Image.new("RGB", (W2, H2), INK)
    gd = ImageDraw.Draw(glow)
    gd.ellipse([120, -520, 1520, 760], fill=(14, 26, 64))
    gd.ellipse([1520, 80, 2800, 1120], fill=(8, 34, 44))
    gd.ellipse([600, 480, 2000, 1440], fill=(10, 16, 38))
    glow = glow.filter(ImageFilter.GaussianBlur(240))
    img = Image.blend(img, glow, 0.85)

    d = ImageDraw.Draw(img)

    # --- concentric shell arcs (top right, subtle) ---
    cx, cy = 2070, 240
    for r in (300, 430, 560):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(24, 33, 56), width=4)
    d.arc([cx - 430, cy - 430, cx + 430, cy + 430], start=-95, end=30, fill=(28, 54, 110), width=8)

    # --- snail logo (left) ---
    draw_snail(img)

    # --- text (all widths measured to fit) ---
    fdir = "/usr/share/fonts/truetype/dejavu/"
    font_bold = ImageFont.truetype(fdir + "DejaVuSans-Bold.ttf", 108 * SS)
    font_med = ImageFont.truetype(fdir + "DejaVuSans-Bold.ttf", 30 * SS)
    font_small = ImageFont.truetype(fdir + "DejaVuSans.ttf", 25 * SS)
    font_tiny = ImageFont.truetype(fdir + "DejaVuSans-Bold.ttf", 25 * SS)

    tx = 590 * SS
    max_w = (W2 - tx - 60 * SS)  # right safety margin

    def fit(text, font):
        assert d.textlength(text, font=font) <= max_w, f"overflow: {text!r} {d.textlength(text, font=font)}/{max_w}"
        return text

    d.text((tx, 200 * SS), fit("batiie", font_bold), font=font_bold, fill=(238, 242, 250))
    d.text((tx, 345 * SS), fit("Slow by name. Fast by nature.", font_med), font=font_med, fill=(126, 168, 255))
    lines = [
        "Multi-connection downloads, pause &",
        "resume, browser integration, video &",
        "audio. No ads, accounts, or tracking.",
    ]
    y = 412 * SS
    for line in lines:
        d.text((tx, y), fit(line, font_small), font=font_small, fill=(118, 128, 150))
        y += 38 * SS

    # chip
    chip_y = 540 * SS
    label = "Free · built for speed"
    tw = d.textlength(label, font=font_tiny)
    pad_x, chip_h = 26 * SS, 48 * SS
    d.rounded_rectangle(
        [tx, chip_y, tx + tw + pad_x * 2 + 14 * SS, chip_y + chip_h],
        radius=chip_h / 2,
        fill=(20, 30, 56),
        outline=(46, 107, 255),
        width=2 * SS,
    )
    cy2 = chip_y + chip_h / 2
    d.ellipse([tx + pad_x - 4 * SS, cy2 - 4 * SS, tx + pad_x + 4 * SS, cy2 + 4 * SS], fill=LIME)
    d.text((tx + pad_x + 14 * SS, chip_y + 10 * SS), label, font=font_tiny, fill=(210, 220, 240))

    # --- downscale for anti-aliasing ---
    img = img.resize((W, H), Image.LANCZOS)
    img.save("/home/z/my-project/public/og.png", "PNG")
    print("saved og.png", img.size)


if __name__ == "__main__":
    main()
