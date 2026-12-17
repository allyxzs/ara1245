#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real supplier-wallet UI: dark navy background, silver-blue
accent, folder-tab supplier cards ranked by score with indicator rows
and process chips, alert pills. Deterministic: fixed fictional demo
values (same as `bin/ara1245 demo`), no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (6, 11, 20)
PANEL = (18, 30, 48)
LINE = (39, 64, 95)
SILVER = (199, 210, 224)
BLUE = (56, 189, 248)
SKY = (125, 211, 252)
TEXT = (234, 242, 251)
MUTED = (147, 169, 196)
RED = (248, 113, 113)
ORANGE = (251, 146, 60)
YELLOW = (250, 204, 21)

# (id, category tab, name, score, band, on-time, quality, share, chips)
# — same ranked values as the demo.
SUPPLIERS = [
    ("F7", "PRINTING", "PrintHouse Studio", 94, "Preferred", 97, 96, "3.6%", [("1/1 done", SKY)]),
    ("F1", "LOGISTICS", "Northline Logistics", 93.3, "Preferred", 96, 98, "15.9%", [("1/2 done", SKY)]),
    ("F2", "PACKAGING", "Silverpack", 91.8, "Preferred", 93, 95, "9.8%", [("0/2 done", SKY)]),
    ("F5", "IT SERVICES", "BlueDesk IT Services", 87.2, "Preferred", 90, 94, "11.7%", [("0/1 done", SKY)]),
    ("F3", "ELECTRONICS", "CircuitWorks", 85.6, "Preferred", 88, 92, "23.1%", [("1 blocked", ORANGE)]),
    ("F4", "RAW MATERIALS", "Atlas Raw Materials", 81.9, "Approved", 81, 89, "20.4%", [("1 overdue", RED)]),
    ("F6", "LOGISTICS", "Harbor Freight Co", 78.6, "Approved", 72, 84, "6.8%",
     [("1 overdue", RED), ("1 blocked", ORANGE)]),
    ("F8", "ELECTRONICS", "OldMill Components", 66.7, "Watch", 63, 71, "8.7%", [("1 overdue", RED)]),
]
ALERTS = [
    ("CRITICAL", "F8 · Overdue process", RED),
    ("CRITICAL", "F8 · Late deliveries", RED),
    ("HIGH", "F6 · Blocked process", ORANGE),
    ("MEDIUM", "F4 · Overdue process", YELLOW),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, sweep=0.0, pulse=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    # ambient glows
    d.ellipse([w - 520, -260, w + 160, 300], fill=(18, 50, 90, 90))
    d.ellipse([-260, 300, 320, 760], fill=(13, 32, 56, 80))
    # wallet mark with folder tab + clasp
    rounded(d, [60, 30, 104, 52], 7, fill=(56, 189, 248, 70), outline=SILVER, width=3)
    rounded(d, [48, 46, 124, 106], 12, fill=(24, 40, 62, 220), outline=SILVER, width=3)
    rounded(d, [96, 66, 124, 86], 6, fill=(10, 22, 38), outline=BLUE, width=3)
    d.ellipse([103, 72, 111, 80], fill=BLUE)
    d.text((142, 42), "ARA 1245 · Supplier Manager", font=font(40, True), fill=TEXT)
    d.text((144, 92), "Supplier wallet: score, punctuality, quality, cost, processes and deadlines",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=BLUE)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(8, 20, 38))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # summary stats (demo values)
    stats = [("85/100", "Spend-weighted score"), ("2,645,000", "Total annual spend"),
             ("8", "Suppliers in the wallet"), ("10", "Active alerts")]
    sw = (w - 96 - 3 * 16) // 4
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 146, x + sw, 238], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 162), v, font=font(36, True), fill=BLUE)
        d.text((x + 20, 208), k, font=font(16), fill=MUTED)
    # folder-tab supplier cards 4x2
    cw = (w - 96 - 3 * 16) // 4
    for i, (sid, tab, name, score, band, ontime, quality, share, chips) in enumerate(SUPPLIERS):
        x = 48 + (i % 4) * (cw + 16)
        y = 276 + (i // 4) * 196
        # tab
        tw = int(d.textlength(tab, font=font(12, True))) + 24
        rounded(d, [x, y - 16, x + tw, y + 8], 8, fill=(38, 64, 95), outline=LINE, width=2)
        d.text((x + 12, y - 12), tab, font=font(12, True), fill=SILVER)
        rounded(d, [x, y, x + cw, y + 172], 18, fill=(22, 37, 58), outline=LINE, width=2)
        d.text((x + 18, y + 12), sid, font=font(15, True), fill=BLUE)
        d.text((x + 18, y + 32), name, font=font(18, True), fill=TEXT)
        d.text((x + 18, y + 58), f"{score:g}", font=font(40, True), fill=TEXT)
        sx = x + 18 + int(d.textlength(f"{score:g}", font=font(40, True))) + 10
        d.text((sx, y + 84), "/100", font=font(14), fill=MUTED)
        bw = int(d.textlength(band, font=font(13, True))) + 20
        rounded(d, [x + cw - 18 - bw, y + 66, x + cw - 18, y + 92], 13, outline=LINE, width=2)
        d.text((x + cw - 8 - bw, y + 71), band, font=font(13, True),
               fill=SKY if band == "Preferred" else BLUE if band == "Approved" else YELLOW)
        # score meter (silver -> blue approximated in segments)
        rounded(d, [x + 18, y + 108, x + cw - 18, y + 118], 5, fill=(11, 26, 46))
        mw = (cw - 36) * score / 100
        for k in range(int(mw)):
            f = k / max(mw, 1)
            c = tuple(int(SILVER[j] + (BLUE[j] - SILVER[j]) * f) for j in range(3))
            d.line([x + 18 + k, y + 109, x + 18 + k, y + 117], fill=c)
        d.text((x + 18, y + 126),
               f"On-time {ontime}% · Quality {quality}% · {share}",
               font=font(14), fill=MUTED)
        cx = x + 18
        for label, color in chips:
            chw = int(d.textlength(label, font=font(12, True))) + 20
            rounded(d, [cx, y + 146, cx + chw, y + 166], 10, outline=color, width=1)
            d.text((cx + 10, y + 149), label, font=font(12, True), fill=color)
            cx += chw + 8
        if sid == "F8" and pulse:
            r = 8 + pulse * 4
            d.ellipse([x + cw - 30 - r, y + 20 - r, x + cw - 30 + r, y + 20 + r],
                      outline=RED, width=3)
    # silver sweep across the wallet (demo.gif motion)
    if sweep > 0:
        sx = 48 + sweep * (w - 96)
        d.line([sx, 260, sx, 660], fill=(125, 211, 252, 110), width=3)
    # alerts row
    y = 676
    x = 48
    for sev, label, color in ALERTS:
        label_full = f"{sev}  {label}"
        tw = int(d.textlength(label_full, font=font(15, True))) + 36
        if x + tw > w - 48:
            break
        rounded(d, [x, y, x + tw, y + 42], 14, fill=PANEL, outline=LINE, width=2)
        d.rectangle([x, y + 6, x + 6, y + 36], fill=color)
        d.text((x + 18, y + 11), label_full, font=font(15, True), fill=TEXT)
        x += tw + 14
    d.text((48, 738), "Local only · 127.0.0.1:12450 · fictional demo suppliers · does not replace professional/legal contract evaluation",
           font=font(15), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: sweep crosses the wallet, F8 pulses
        frames.append(draw_frame(sweep=i / 23, pulse=i % 3).resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
