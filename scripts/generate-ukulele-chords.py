"""Generate the printable ukulele chord guide with ReportLab and fontTools."""

import json
from pathlib import Path
from tempfile import TemporaryDirectory

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as PdfFont
from reportlab.pdfgen.canvas import Canvas


SCRIPTS = Path(__file__).resolve().parent
ASSETS = SCRIPTS.parent / "src" / "assets"
GUIDE_URL = "https://ddirori.com/score/guides/ukulele-chords/"
PAPER_FONT = "Ddirori Ukulele"


def register_font(directory):
    source = TTFont(ASSETS / "font.woff2", recalcTimestamp=False)
    font = instantiateVariableFont(source, {"wght": 500}) if "fvar" in source else source
    names = {
        1: PAPER_FONT,
        3: "DdiroriUkulele-Medium",
        4: PAPER_FONT,
        6: "DdiroriUkulele-Medium",
        16: PAPER_FONT,
        25: "DdiroriUkulele",
    }
    for record in font["name"].names:
        if record.nameID in names:
            record.string = names[record.nameID].encode(record.getEncoding())
    font.flavor = None
    path = directory / "ukulele.ttf"
    font.save(path)
    pdfmetrics.registerFont(PdfFont(PAPER_FONT, path))


def draw_chord(page, chord, left, top):
    page.setLineWidth(0.5)
    page.roundRect(left, top - 66 * mm, 84 * mm, 66 * mm, 3 * mm)
    page.setFont(PAPER_FONT, 20)
    page.drawString(left + 7 * mm, top - 10 * mm, chord["name"])

    xs = [left + (24 + index * 12) * mm for index in range(4)]
    neck_top = top - 28 * mm
    fret_gap = 9 * mm
    page.setFont(PAPER_FONT, 10)
    for x, note in zip(xs, "GCEA"):
        page.drawCentredString(x, top - 17 * mm, note)
        page.line(x, neck_top, x, neck_top - fret_gap * 3)
    for fret in range(4):
        y = neck_top - fret * fret_gap
        page.setLineWidth(1.6 if fret == 0 else 0.5)
        page.line(xs[0], y, xs[-1], y)
    for fret in range(1, 4):
        page.drawRightString(xs[0] - 4 * mm, neck_top - (fret - 0.5) * fret_gap - 3, str(fret))
    for x, (fret, *fingers) in zip(xs, chord["placements"]):
        if fret == 0:
            page.circle(x, neck_top + 5 * mm, 1.6 * mm, stroke=1, fill=0)
        else:
            y = neck_top - (fret - 0.5) * fret_gap
            page.circle(x, y, 3.3 * mm, stroke=0, fill=1)
            page.setFillGray(1)
            page.drawCentredString(x, y - 3.4, str(fingers[0]))
            page.setFillGray(0)


def draw_sheet(chords, destination):
    width, height = A4
    left, right = 17 * mm, width - 17 * mm
    page = Canvas(str(destination), pagesize=A4, invariant=True, pageCompression=True)
    page.setTitle("우쿨렐레 코드표")
    page.setAuthor("MannLab")
    page.setFont(PAPER_FONT, 25)
    page.drawString(left, height - 25 * mm, "우쿨렐레 코드표")
    page.setFont(PAPER_FONT, 11)
    page.drawString(left, height - 35 * mm, "하이 G GCEA 조율 / 왼쪽부터 4번 솔, 3번 도, 2번 미, 1번 라")
    page.drawString(left, height - 42 * mm, "빈 원은 누르지 않고 치는 줄. 원 안의 1은 검지, 2는 중지, 3은 약지.")
    for index, chord in enumerate(chords):
        column, row = index % 2, index // 2
        draw_chord(page, chord, left + column * 92 * mm, height - (52 + row * 75) * mm)

    page.setFont(PAPER_FONT, 15)
    page.drawString(left, height - 211 * mm, "60 BPM으로 코드 바꾸기")
    page.setFont(PAPER_FONT, 12)
    page.drawString(left, height - 222 * mm, "C  -  Am  -  F  -  G7")
    page.setFont(PAPER_FONT, 11)
    page.drawString(left, height - 231 * mm, "한 코드에 네 박. 첫 박에 한 번 치고 다음 첫 박에 코드를 바꿔요.")
    page.drawString(left, height - 240 * mm, "Am에서 F로 갈 때 4번 줄의 중지를 그대로 두세요.")
    page.drawString(left, height - 248 * mm, "F에서 G7로 갈 때 2번 줄의 검지를 그대로 두세요.")

    page.setLineWidth(0.5)
    page.line(left, 28 * mm, right, 28 * mm)
    page.setFont(PAPER_FONT, 10)
    page.drawString(left, 21 * mm, "띠로리 스코어")
    page.drawRightString(right, 21 * mm, GUIDE_URL)
    url_width = pdfmetrics.stringWidth(GUIDE_URL, PAPER_FONT, 10)
    page.linkURL(GUIDE_URL, (right - url_width, 20 * mm, right, 25 * mm), relative=0)
    page.save()


def main():
    chords = json.loads((SCRIPTS / "ukulele-chords.json").read_text(encoding="utf-8"))
    with TemporaryDirectory() as scratch:
        register_font(Path(scratch))
        draw_sheet(chords, ASSETS / "ukulele-chords-a4.pdf")


if __name__ == "__main__":
    main()
