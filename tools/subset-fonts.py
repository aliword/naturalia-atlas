"""Regenerate local WOFF2 subsets after editing titles. Requires fonttools and brotli."""
from pathlib import Path
from tempfile import TemporaryDirectory
from fontTools import subset
from fontTools.merge import Merger
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
FONTS = ROOT / "node_modules/@fontsource/noto-serif-sc/files"
OUTPUT = SRC / "fonts"


def characters(files):
    return {ord(c) for f in files for c in f.read_text("utf-8") if c.isprintable()}


def generate(name, codes):
    # 简体包没有收全生物名称，从同一字重的分片中补字。
    missing = codes.copy()
    files = [FONTS / "noto-serif-sc-chinese-simplified-700-normal.woff2",
             FONTS / "noto-serif-sc-latin-700-normal.woff2",
             *sorted(FONTS.glob("noto-serif-sc-[0-9]*-700-normal.woff2"))]
    with TemporaryDirectory() as tmp:
        parts = []
        for file in files:
            if not missing:
                break
            font = TTFont(file, recalcTimestamp=False)
            found = missing.intersection(font.getBestCmap())
            if not found:
                continue
            cut = subset.Subsetter()
            cut.populate(unicodes=found)
            cut.subset(font)
            part = str(Path(tmp) / f"{len(parts)}.ttf")
            font.flavor = None
            font.save(part)
            parts.append(part)
            missing -= found
        result = Merger().merge(parts) if len(parts) > 1 else TTFont(parts[0])
        result.recalcTimestamp = False
        result.flavor = "woff2"
        result.save(OUTPUT / (name + ".woff2"))
        print(name, len(result.getBestCmap()), "system fallback:", [f"U+{c:04X}" for c in sorted(missing)])


OUTPUT.mkdir(exist_ok=True)
home = characters([SRC / "main.tsx", SRC / "pages/Home.tsx", SRC / "data/channels.ts"])
generate("atlas-home", home)
generate("atlas-catalog", characters(SRC.rglob("*.ts*")) - home)
