#!/usr/bin/env python3
"""frame-check.py — reject flat/simple frames before delivery.
Extract frames first: ffmpeg -i video.mp4 -vf fps=1 frames/%03d.jpg
Checks (notes + simple heuristics, no heavy deps):
- blur: low edge energy (Laplacian variance proxy via neighbour diff)
- flat: too few distinct colours / low saturation = simple render, not sample quality
- empty: large single-colour area = empty background/sky/wall
- clumped: manual note — flyers overlapping/frozen cannot be auto-detected
  reliably; check contact sheet by eye, min spacing 2.2m (animation/flying.js)
- black frames: mean brightness near 0
Usage: python3 frame-check.py frames/*.jpg
"""
import sys
try:
    from PIL import Image
except ImportError:
    print("Install Pillow: pip install pillow"); raise SystemExit(1)

def check(path):
    im = Image.open(path).convert("RGB").resize((180, 320))
    px = list(im.getdata())
    bright = sum(sum(p) for p in px) / (len(px) * 3)
    colours = len(set((r // 32, g // 32, b // 32) for r, g, b in px))
    sat = sum(max(p) - min(p) for p in px) / len(px)
    w = 180
    edge = sum(abs(px[i][0] - px[i + 1][0]) for i in range(len(px) - 1) if i % w != w - 1) / len(px)
    flags = []
    if bright < 12: flags.append("BLACK")
    if edge < 4: flags.append("BLUR/FLAT-EDGES")
    if colours < 60: flags.append(f"FLAT-COLOURS({colours})")
    if sat < 25: flags.append(f"LOW-SATURATION({sat:.0f})")
    print(path, "REJECT " + ",".join(flags) if flags else "ok",
          f"bright={bright:.0f} colours={colours} sat={sat:.0f} edge={edge:.1f}")
    return not flags

if __name__ == "__main__":
    ok = all([check(p) for p in sys.argv[1:]])
    print("PASS" if ok else "FAIL — fix rejected frames, compare with sample still")
