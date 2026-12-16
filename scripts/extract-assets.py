# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "python-pptx>=1.0",
#   "pymupdf>=1.24",
#   "pillow>=11.3",
#   "numpy>=2",
#   "opencv-python-headless>=4.10",
# ]
# ///
"""
Build every image and video the site uses from the client originals in source/.

    uv run scripts/extract-assets.py

Two rules shape this file:

1. Raw exports never reach public/. They contain staff and owner names, a mobile
   number, the State Emblem and utility-company logos. They go to .work/ (git-ignored);
   only the cropped, redacted files written by publish() are committed.
2. Redaction removes information, it never invents any. Names become blank space or a
   grey bar, and the tail of a plate becomes dots. No fictional data is drawn in.
"""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np
import pymupdf
from PIL import Image, ImageDraw, ImageFilter
from pptx import Presentation

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source"
WORK = ROOT / ".work"
OUT = ROOT / "public" / "assets"
MANIFEST: dict[str, dict] = {}


# ---------------------------------------------------------------- raw exports


def export_pptx() -> Path:
    out = WORK / "pptx"
    out.mkdir(parents=True, exist_ok=True)

    def pictures(shapes):
        for shape in shapes:
            if shape.shape_type == 13:
                yield shape
            elif shape.shape_type == 6:
                yield from pictures(shape.shapes)

    for n, slide in enumerate(Presentation(SRC / "walkthrough.pptx").slides, 1):
        for i, shape in enumerate(pictures(slide.shapes), 1):
            (out / f"pptx-slide{n}-{i}.{shape.image.ext}").write_bytes(shape.image.blob)
    return out


def export_pdf() -> Path:
    out = WORK / "pdf"
    out.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(SRC / "user-guide.pdf")
    seen: set[int] = set()
    for n, page in enumerate(doc, 1):
        for i, ref in enumerate(page.get_images(full=True), 1):
            if ref[0] in seen:
                continue
            seen.add(ref[0])
            img = doc.extract_image(ref[0])
            (out / f"pdf-p{n}-{i}.{img['ext']}").write_bytes(img["image"])
    return out


def load(folder: Path, stem: str) -> Image.Image:
    return Image.open(next(folder.glob(f"{stem}.*"))).convert("RGB")


# ------------------------------------------------------------------ redaction


def erase(img: Image.Image, *boxes: tuple[int, int, int, int]) -> Image.Image:
    """Remove whatever is in each box, continuing the surrounding background."""
    arr = cv2.cvtColor(np.asarray(img), cv2.COLOR_RGB2BGR)
    mask = np.zeros(arr.shape[:2], np.uint8)
    for x0, y0, x1, y1 in boxes:
        mask[y0:y1, x0:x1] = 255
    arr = cv2.inpaint(arr, mask, 5, cv2.INPAINT_TELEA)
    return Image.fromarray(cv2.cvtColor(arr, cv2.COLOR_BGR2RGB))


def flat(img: Image.Image, *boxes: tuple[int, int, int, int]) -> Image.Image:
    """Cover boxes that sit on one flat colour. No smear from nearby letters."""
    d = ImageDraw.Draw(img)
    for x0, y0, x1, y1 in boxes:
        px = np.asarray(img.crop((x0, y0, x1, y1))).reshape(-1, 3)
        values, counts = np.unique(px, axis=0, return_counts=True)
        d.rectangle([x0, y0, x1 - 1, y1 - 1], fill=tuple(int(v) for v in values[counts.argmax()]))
    return img


def dots(img, box, n=4, colour=(17, 17, 17)):
    """Cover the tail of a number and show that characters were removed."""
    img = flat(img, box)
    x0, y0, x1, y1 = box
    d = ImageDraw.Draw(img)
    step = (x1 - x0) / n
    r = max(2.0, min(step * 0.24, (y1 - y0) * 0.16))
    cy = (y0 + y1) / 2
    for i in range(n):
        cx = x0 + step * (i + 0.5)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=colour)
    return img


def bar(img, *boxes, colour=(221, 225, 229)):
    """Replace a name in a table with a neutral grey bar."""
    for x0, y0, x1, y1 in boxes:
        img = flat(img, (x0, y0, x1, y1))
        h = round((y1 - y0) * 0.5)
        top = y0 + (y1 - y0 - h) // 2
        ImageDraw.Draw(img).rounded_rectangle([x0 + 2, top, x1 - 8, top + h], h // 2, fill=colour)
    return img


def blur(img, *boxes, k=13):
    """Make a plate in a photograph unreadable."""
    for x0, y0, x1, y1 in boxes:
        patch = img.crop((x0, y0, x1, y1))
        small = patch.resize((max(1, patch.width // 14), max(1, patch.height // 10)), Image.BILINEAR)
        patch = small.resize(patch.size, Image.BICUBIC)
        m = Image.new("L", patch.size, 0)
        ImageDraw.Draw(m).rounded_rectangle([2, 2, patch.width - 3, patch.height - 3], 5, fill=255)
        img.paste(patch, (x0, y0), m.filter(ImageFilter.GaussianBlur(2)))
    return img


# -------------------------------------------------------------------- output


def publish(img: Image.Image, name: str, base_width: int, *, quality=80) -> None:
    """Write 1x and 2x WebP + AVIF and record the intrinsic size for the site."""
    target = OUT / name
    target.parent.mkdir(parents=True, exist_ok=True)
    widths = sorted({min(base_width, img.width), min(base_width * 2, img.width)})
    for w in widths:
        h = round(img.height * w / img.width)
        r = img if w == img.width else img.resize((w, h), Image.LANCZOS)
        r.save(f"{target}-{w}.webp", quality=quality, method=6)
        r.save(f"{target}-{w}.avif", quality=max(quality - 18, 45), speed=4)
    MANIFEST[name] = {"w": img.width, "h": img.height, "widths": widths}
    print(f"  {name:28s} {img.width}x{img.height}  -> {widths}")


def screens(pptx: Path, pdf: Path) -> None:
    print("app and portal screens")
    shutil.rmtree(OUT / "app", ignore_errors=True)
    s = lambda stem: load(pptx, stem)  # noqa: E731

    publish(s("pptx-slide32-1"), "app/login", 360)

    # Queue, with all three states on screen. Attendant and station lines removed;
    # the vehicle that is not compliant is not identifiable.
    q = flat(s("pptx-slide37-1"), (22, 233, 560, 264),
              *[(470, y - 18, 694, y + 17) for y in (562, 751, 932, 1121)])
    for y in (789, 1158):
        q = dots(q, (116, y - 16, 180, y + 16))
    publish(q, "app/dashboard-queue", 360)
    publish(q.crop((18, 296, 614, 406)), "app/kpi-counts", 596)

    p = flat(s("pptx-slide36-1"), (22, 233, 560, 264), (470, 544, 694, 579))
    p = dots(p, (134, 584, 196, 616))
    publish(p, "app/queue-processing", 360)

    # One real truck, followed from plate to verdict.
    shot = s("pptx-slide9-1")
    # A file name showing in the viewfinder, and a phone number on a sticker.
    shot = erase(shot, (0, 149, 555, 177), (524, 170, 555, 206))
    shot = blur(shot, (0, 606, 98, 676))
    ImageDraw.Draw(shot).line([(43, 600), (43, 668)], fill=(250, 250, 250), width=4)
    publish(shot, "app/anpr-capture", 360)
    publish(s("pptx-slide9-2"), "app/verify-plate", 360)
    publish(s("pptx-slide9-5"), "app/rc-details", 360)
    publish(s("pptx-slide10-2"), "app/peso-report", 360)
    publish(s("pptx-slide9-3"), "app/compliant-badge", 360)
    publish(s("pptx-slide9-3").crop((0, 748, 555, 1156)), "app/sticker-button", 555)

    n = dots(s("pptx-slide15-2"), (477, 772, 528, 801))
    publish(n, "app/non-compliant-badge", 360)

    g = load(pdf, "pdf-p11-4").crop((0, 74, 1884, 812))
    g = erase(g, (1718, 134, 1780, 164))
    publish(g, "app/portal-filters", 942)
    publish(g.crop((990, 576, 1862, 706)), "app/portal-export", 872)

    t = load(pdf, "pdf-p12-4").crop((0, 71, 1898, 921))
    t = erase(t, (1718, 134, 1780, 164))
    t = bar(t, *[(564, y, 704, y + 26) for y in (367, 394, 486, 513, 605, 632)])
    t = dots(t, (808, 606, 862, 632), colour=(17, 24, 39))
    publish(t, "app/portal-table", 949)

    publish(load(pdf, "pdf-p10-4"), "app/peso-certificate", 595)

    # Inspection record: exact address, coordinates and owner removed.
    r = s("pptx-slide20-1").crop((515, 42, 2118, 384))
    r = bar(r, (42, 148, 366, 172), (434, 148, 656, 174), (1218, 148, 1466, 174))
    publish(r, "app/audit-trail", 801)


# --------------------------------------------------------------------- logos


def key_flat(img: Image.Image, bg: tuple[int, int, int], lo: float, hi: float) -> Image.Image:
    """Lift artwork off a flat background without redrawing it."""
    a = np.asarray(img, np.float32)
    b = np.array(bg, np.float32)
    lab = cv2.cvtColor((a / 255).astype(np.float32), cv2.COLOR_RGB2LAB)
    labb = cv2.cvtColor((b / 255).reshape(1, 1, 3).astype(np.float32), cv2.COLOR_RGB2LAB)
    dist = np.linalg.norm(lab - labb, axis=2)
    alpha = np.clip((dist - lo) / (hi - lo), 0, 1)
    safe = np.maximum(alpha, 0.06)[..., None]
    colour = np.clip((a - (1 - alpha[..., None]) * b) / safe, 0, 255)
    rgba = np.dstack([colour, alpha * 255]).astype(np.uint8)
    out = Image.fromarray(rgba, "RGBA")
    return out.crop(out.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox())


def logos(pptx: Path) -> None:
    print("logos")
    out = OUT / "brand"
    out.mkdir(parents=True, exist_ok=True)

    # Largest clean copy of the mark: the app's own sign-in screen, on flat yellow.
    src = load(pptx, "pptx-slide13-1").crop((130, 272, 600, 396))
    bg = tuple(int(v) for v in np.median(np.asarray(src)[:6].reshape(-1, 3), axis=0))
    mark = key_flat(src, bg, 7, 30)
    mark.save(out / "suraksha-plus.png", optimize=True)
    mark.save(out / "suraksha-plus.webp", quality=92, method=6)
    MANIFEST["brand/suraksha-plus"] = {"w": mark.width, "h": mark.height}

    # The emblem alone, for the favicon and tight spaces.
    px = np.asarray(mark.crop((0, 0, 196, mark.height))).copy()
    px[px[..., 0].astype(int) > px[..., 1].astype(int) + 8, 3] = 0  # stray red from the tagline
    px[:, 193:, 3] = 0
    emblem = Image.fromarray(px, "RGBA")
    emblem = emblem.crop(emblem.getchannel("A").getbbox())
    emblem.save(out / "emblem.png", optimize=True)
    MANIFEST["brand/emblem"] = {"w": emblem.width, "h": emblem.height}

    ap = key_flat(load(pptx, "pptx-slide6-1"), (255, 255, 255), 6, 34)
    ap.save(out / "assetplus.png", optimize=True)
    ap.save(out / "assetplus.webp", quality=92, method=6)
    MANIFEST["brand/assetplus"] = {"w": ap.width, "h": ap.height}
    print("  suraksha", mark.size, "emblem", emblem.size, "assetplus", ap.size)


# --------------------------------------------------------------------- video


def ffmpeg(*args: str) -> None:
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def between(a: np.ndarray, b: np.ndarray, dis) -> np.ndarray:
    """The frame halfway between two frames, along the measured motion."""
    ga, gb = (cv2.cvtColor(x, cv2.COLOR_BGR2GRAY) for x in (a, b))
    h, w = ga.shape
    gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    ab, ba = dis.calc(ga, gb, None), dis.calc(gb, ga, None)
    wa = cv2.remap(a, gx - ab[..., 0] * 0.5, gy - ab[..., 1] * 0.5, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    wb = cv2.remap(b, gx - ba[..., 0] * 0.5, gy - ba[..., 1] * 0.5, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    return cv2.addWeighted(wa, 0.5, wb, 0.5, 0)


def hero_sequence() -> None:
    print("hero sequence")
    raw = WORK / "video" / "aerial"
    shutil.rmtree(raw, ignore_errors=True)
    raw.mkdir(parents=True)
    ffmpeg("-ss", "2.9", "-t", "2.2", "-i", str(SRC / "promo.mp4"), "-fps_mode", "passthrough", str(raw / "%04d.png"))

    # The file is 60 fps but the shot was made at 24: drop the repeats.
    frames: list[np.ndarray] = []
    for f in sorted(raw.glob("*.png")):
        img = cv2.imread(str(f))
        if not frames or np.abs(img.astype(int) - frames[-1].astype(int)).mean() > 1.5:
            frames.append(img)

    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    seq: list[np.ndarray] = []
    for a, b in zip(frames, frames[1:]):
        seq += [a, between(a, b, dis)]
    seq.append(frames[-1])
    print(f"  {len(frames)} distinct frames -> {len(seq)} with motion-interpolated in-betweens")

    for kind, scale in (("desktop", 2), ("mobile", 1)):
        out = OUT / "hero-seq" / kind
        shutil.rmtree(out, ignore_errors=True)
        out.mkdir(parents=True)
        total = 0
        for i, fr in enumerate(seq, 1):
            img = Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
            if scale > 1:
                img = img.resize((img.width * scale, img.height * scale), Image.LANCZOS)
                img = img.filter(ImageFilter.UnsharpMask(1.4, 55, 2))
            dst = out / f"{i:04d}.webp"
            img.save(dst, quality=72, method=6)
            total += dst.stat().st_size
        print(f"  {kind}: {img.size} {total / 1e6:.1f} MB")
        MANIFEST[f"hero-seq/{kind}"] = {"w": img.width, "h": img.height, "count": len(seq)}


STILLS = {
    "attendant-cylinder": (11.2, []),
    "plate-aim": (12.5, []),
    "plate-verdict": (14.2, []),
    "attendant-queue": (15.0, []),
    "family-car": (19.0, []),
    "field-scan": (61.0, [(262, 396, 368, 436)]),
    "field-phone": (145.2, [(124, 94, 172, 196)]),
}


def stills_and_loop() -> None:
    print("stills and loop")
    shutil.rmtree(OUT / "stills", ignore_errors=True)
    for name, (t, plates) in STILLS.items():
        tmp = WORK / "video" / f"still-{name}.png"
        ffmpeg("-ss", str(t), "-i", str(SRC / "promo.mp4"), "-frames:v", "1", str(tmp))
        img = blur(Image.open(tmp).convert("RGB"), *plates)
        img = img.crop((2, 6, img.width - 2, img.height - 6))  # thin black edge in the field clips
        big = img.resize((img.width * 2, img.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.4, 50, 2))
        publish(big, f"stills/{name}", 368, quality=78)

    # Only clips with no names, numbers or real plates in them.
    cuts = [(2.95, 5.05), (11.35, 14.48), (14.58, 15.82), (17.9, 19.8)]
    chain = "".join(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps=30[v{i}];" for i, (a, b) in enumerate(cuts))
    chain += "".join(f"[v{i}]" for i in range(len(cuts))) + f"concat=n={len(cuts)}:v=1[v]"
    vid = OUT / "video"
    vid.mkdir(parents=True, exist_ok=True)
    ffmpeg("-i", str(SRC / "promo.mp4"), "-filter_complex", chain, "-map", "[v]", "-an", "-c:v", "libx264",
           "-preset", "veryfast", "-crf", "26", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(vid / "promo-loop.mp4"))
    tmp = WORK / "video" / "poster.png"
    ffmpeg("-ss", "12.5", "-i", str(SRC / "promo.mp4"), "-frames:v", "1", str(tmp))
    Image.open(tmp).convert("RGB").save(vid / "poster.webp", quality=80, method=6)


# ---------------------------------------------------------------------- main


def main() -> None:
    missing = [n for n in ("walkthrough.pptx", "user-guide.pdf", "promo.mp4") if not (SRC / n).exists()]
    if missing:
        sys.exit(f"source/ is missing: {', '.join(missing)}")
    pptx, pdf = export_pptx(), export_pdf()
    target = ROOT / "src" / "content" / "assets.json"
    if target.exists():
        MANIFEST.update(json.loads(target.read_text()))
    screens(pptx, pdf)
    logos(pptx)
    if "--images-only" not in sys.argv:
        hero_sequence()
    stills_and_loop()
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(MANIFEST, indent=2) + "\n")
    print(f"manifest: {len(MANIFEST)} entries")


if __name__ == "__main__":
    main()
