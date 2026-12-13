"""Generate the A4 guitar TAB PDF and its preview with ReportLab, fontTools and Poppler."""
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as PdfFont
from reportlab.pdfgen.canvas import Canvas


ASSETS = Path(__file__).resolve().parents[1] / "src" / "assets"
BASENAME = "guitar-tab-paper-a4"
PITCHES = ("E4", "B3", "G3", "D3", "A2", "E2")
FONT_FAMILY = "Ddirori Paper"


def register_font(directory, weight):
    source = TTFont(ASSETS / "font.woff2", recalcTimestamp=False)
    font = instantiateVariableFont(source, {"wght": weight}) if "fvar" in source else source
    names = {
        1: FONT_FAMILY,
        3: f"DdiroriPaper-{weight}",
        4: f"{FONT_FAMILY} {weight}",
        6: f"DdiroriPaper-{weight}",
        16: FONT_FAMILY,
        25: "DdiroriPaper",
    }
    for record in font["name"].names:
        if record.nameID in names:
            record.string = names[record.nameID].encode(record.getEncoding())
    font.flavor = None
    path = directory / f"paper-{weight}.ttf"
    font.save(path)
    pdfmetrics.registerFont(PdfFont(str(weight), path))


def draw_sheet(path):
    width, height = A4
    page = Canvas(str(path), pagesize=A4, invariant=True, pageCompression=True)
    page.setTitle("기타 타브 악보 용지")
    page.setAuthor("MannLab")

    left, right = 16 * mm, width - 16 * mm
    page.setFont("700", 21)
    page.drawString(left, height - 24 * mm, "기타 타브 악보 용지")
    page.setFont("400", 9)
    page.drawRightString(right, height - 24 * mm, "6현 표준 조율")
    page.setFont("400", 10)
    field_y = height - 38 * mm
    page.drawString(left, field_y, "곡 제목")
    page.drawString(138 * mm, field_y, "날짜")
    page.setLineWidth(0.45)
    page.line(33 * mm, field_y - 1, 125 * mm, field_y - 1)
    page.line(150 * mm, field_y - 1, right, field_y - 1)

    page.setFont("400", 8)
    for system in range(8):
        top = height - (53 + 30 * system) * mm
        for string, pitch in enumerate(PITCHES, start=1):
            line_y = top - (string - 1) * 2.7 * mm
            page.drawString(left, line_y - 2.25, f"{string}  {pitch}")
            page.line(28 * mm, line_y, right, line_y)
    page.save()


def main():
    with TemporaryDirectory() as scratch:
        directory = Path(scratch)
        for weight in (400, 700):
            register_font(directory, weight)
        pdf = directory / f"{BASENAME}.pdf"
        draw_sheet(pdf)
        preview = directory / BASENAME
        run(["pdftoppm", "-r", "130", "-singlefile", "-png", str(pdf), str(preview)], check=True)
        for suffix in (".pdf", ".png"):
            (ASSETS / f"{BASENAME}{suffix}").write_bytes(preview.with_suffix(suffix).read_bytes())


if __name__ == "__main__":
    main()
