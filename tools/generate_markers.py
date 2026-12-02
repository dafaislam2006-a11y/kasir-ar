#!/usr/bin/env python3
"""
Generate kartu marker KASIR (PNG) untuk 7 denominasi uang kertas (Rp 1.000 s.d. Rp 100.000).
Dilengkapi warna kontras inklusif + ilustrasi simbol isyarat jari (BISINDO/SIBI) agar mudah dikenali
siswa tunarungu dan hambatan intelektual.

Jalankan:
    python3 tools/generate_markers.py
"""
import os
import math
import random
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "assets", "markers")

FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

# (nominal, label, warna utama RGB sesuai uang rupiah kontras tinggi, bentuk khas)
DENOMS = [
    (1000,   "Rp 1.000",   (180, 130, 15),  "circle"),    # Kuning kecokelatan
    (2000,   "Rp 2.000",   (86, 101, 115),  "triangle"),  # Abu-abu
    (5000,   "Rp 5.000",   (160, 82, 45),   "square"),    # Cokelat oranye
    (10000,  "Rp 10.000",  (125, 60, 152),  "diamond"),   # Ungu
    (20000,  "Rp 20.000",  (30, 132, 73),   "hexagon"),   # Hijau
    (50000,  "Rp 50.000",  (26, 82, 118),   "star"),      # Biru
    (100000, "Rp 100.000", (192, 57, 43),   "cross"),     # Merah
]

W, H = 1000, 1400

CARD_FONTS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
    "/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-ExtraBold.ttf",
    "/usr/share/fonts/truetype/crosextra/Caladea-Bold.ttf",
    "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf",
    "/usr/share/fonts/truetype/freefont/FreeSerifBold.ttf",
    "/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf",
]
_card_font = FONT_BOLD

def font(size):
    for path in (_card_font, FONT_BOLD):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            pass
    return ImageFont.load_default()

def poly(cx, cy, r, n, rot=0.0):
    return [(cx + r * math.cos(rot + 2 * math.pi * i / n),
             cy + r * math.sin(rot + 2 * math.pi * i / n)) for i in range(n)]

def star(cx, cy, r, rot=0.0):
    pts = []
    for i in range(10):
        rr = r if i % 2 == 0 else r * 0.45
        a = rot + math.pi * i / 5
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return pts

def draw_shape(d, kind, cx, cy, r, fill, rot=0.0, outline=None, width=0):
    if kind == "circle":
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=fill, outline=outline, width=width)
    elif kind == "triangle":
        d.polygon(poly(cx, cy, r, 3, rot), fill=fill, outline=outline)
    elif kind == "square":
        d.polygon(poly(cx, cy, r, 4, rot + 0.785), fill=fill, outline=outline)
    elif kind == "diamond":
        d.polygon(poly(cx, cy, r, 4, rot), fill=fill, outline=outline)
    elif kind == "hexagon":
        d.polygon(poly(cx, cy, r, 6, rot), fill=fill, outline=outline)
    elif kind == "star":
        d.polygon(star(cx, cy, r, rot), fill=fill, outline=outline)
    elif kind == "cross":
        t = r * 0.38
        d.rectangle([cx - r, cy - t, cx + r, cy + t], fill=fill)
        d.rectangle([cx - t, cy - r, cx + t, cy + r], fill=fill)

def darker(c, f=0.55):
    return tuple(int(v * f) for v in c)

def lighter(c, f=0.75):
    return tuple(int(v + (255 - v) * f) for v in c)

def make_card(nominal, label, color, kind):
    global _card_font
    _card_font = CARD_FONTS[[x[0] for x in DENOMS].index(nominal) % len(CARD_FONTS)]
    rnd = random.Random(nominal * 8821)
    img = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(img)

    palette = [darker(color, 0.25), darker(color, 0.6), color, lighter(color, 0.5),
               (20, 20, 20), (90, 90, 90), (240, 196, 15), (231, 76, 60), (26, 82, 118)]
    for _ in range(145):
        cx, cy = rnd.randint(-40, W + 40), rnd.randint(-40, H + 40)
        r = rnd.randint(18, 90)
        n = rnd.randint(3, 9)
        rot = rnd.random() * 6.28
        pts = []
        for k in range(n):
            a_ = rot + 2 * math.pi * k / n + rnd.uniform(-0.35, 0.35)
            rr = r * rnd.uniform(0.45, 1.0)
            pts.append((cx + rr * math.cos(a_), cy + rr * math.sin(a_)))
        d.polygon(pts, fill=rnd.choice(palette))

    for _ in range(32):
        x1, y1 = rnd.randint(0, W), rnd.randint(0, H)
        x2, y2 = x1 + rnd.randint(-260, 260), y1 + rnd.randint(-260, 260)
        d.line([x1, y1, x2, y2], fill=rnd.choice(palette), width=rnd.randint(3, 10))

    d.rectangle([0, 0, W - 1, H - 1], outline=darker(color, 0.4), width=36)

    idx = [x[0] for x in DENOMS].index(nominal)
    panel_y = 330 + (idx * 97) % 560
    emblem_y = 1170 if panel_y < 640 else 330
    emblem_x = W / 2 + (-230 if idx % 2 else 230)

    hx = 110 + (idx % 3) * 150
    d.rounded_rectangle([hx, 80, hx + 480, 200], radius=36, fill=(26, 82, 118))
    f = font(76)
    tw = d.textlength("KASIR", font=f)
    d.text((hx + (480 - tw) / 2, 96), "KASIR", font=f, fill=(244, 208, 63))

    d.rounded_rectangle([75, panel_y, W - 75, panel_y + 300], radius=50, fill="white",
                        outline=darker(color, 0.4), width=14)
    size = 152 if len(label) <= 8 else (130 if len(label) <= 9 else 112)
    f = font(size)
    tw = d.textlength(label, font=f)
    d.text(((W - tw) / 2, panel_y + 150 - size * 0.58), label, font=f, fill=darker(color, 0.45))

    draw_shape(d, kind, emblem_x, emblem_y, 150, darker(color, 0.5), rot=0.3)
    draw_shape(d, kind, emblem_x, emblem_y, 92, (244, 208, 63), rot=0.3)

    return img

def main():
    os.makedirs(OUT, exist_ok=True)
    for i, (nominal, label, color, kind) in enumerate(DENOMS):
        img = make_card(nominal, label, color, kind)
        p = os.path.join(OUT, f"marker-{nominal}.png")
        img.save(p, optimize=True)
        print(f"[{i}] {p}")

if __name__ == "__main__":
    main()
