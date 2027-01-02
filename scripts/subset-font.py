"""Regenerate the small web font; the full font remains a CSS fallback."""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
import html
import unicodedata

root = Path(__file__).resolve().parent.parent
source = root / "src"
original = source / "assets/font.woff2"
output = source / "assets/font-subset.woff2"


def characters(paths):
    text = "".join(p.read_text(encoding="utf-8") for p in paths)
    return set(map(ord, unicodedata.normalize("NFC", html.unescape(text))))


# Keep the preload focused on shared pages. New glyphs in long release
# histories, policy pages and recital examples load only when needed.
pages = [p for p in sorted(source.rglob("*"))
         if source / "program" / "editor" not in p.parents
         and p.suffix in {".html", ".css", ".js", ".json", ".svg"}]
secondary = [p for p in pages if p.name in {"program.html", "program-excel.html", "studio-releases.json"}
             or p.name.endswith("privacy.html")]
common = characters(p for p in pages if p not in secondary) | set(range(32, 127))


def build_font(codepoints, output):
    font = TTFont(original, recalcTimestamp=False)
    options = subset.Options()
    options.name_IDs = ["*"]
    options.name_legacy = True
    options.name_languages = ["*"]
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=codepoints)
    subsetter.subset(font)
    # The source reserves the name Pretendard. Give the derived font its own name.
    names = {1: "Ddirori Web", 3: "DdiroriWeb-Regular", 4: "Ddirori Web", 6: "DdiroriWeb-Regular", 16: "Ddirori Web", 25: "DdiroriWeb"}
    for record in font["name"].names:
        if record.nameID in names:
            record.string = names[record.nameID].encode(record.getEncoding())
    font.flavor = "woff2"
    font.save(output)
    print(f"Web font: {original.stat().st_size:,} -> {output.stat().st_size:,} bytes")

build_font(common, output)
build_font(characters(secondary) - common, source / "assets/font-extra.woff2")
