# /// script
# requires-python = ">=3.11"
# dependencies = ["fonttools[woff]>=4.50"]
# ///
"""
The site's Hindi is one word, so ship only those letters: 120 KB becomes about 5 KB.

    uv run scripts/subset-fonts.py

Add any new Hindi text to TEXT and run this again.
"""

from pathlib import Path

from fontTools import subset

TEXT = "सुरक्षा"
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "node_modules/@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wght-normal.woff2"
OUT = ROOT / "src/fonts/noto-sans-devanagari-subset.woff2"

options = subset.Options(flavor="woff2", layout_features=["*"])
font = subset.load_font(str(SRC), options)
s = subset.Subsetter(options)
s.populate(text=TEXT)
s.subset(font)
OUT.parent.mkdir(parents=True, exist_ok=True)
subset.save_font(font, str(OUT), options)
print(f"{OUT.relative_to(ROOT)}: {OUT.stat().st_size / 1024:.1f} KB")
