"""Generate the wide A4 staff paper PDF and its Poppler preview."""

from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfgen.canvas import Canvas


ASSETS = Path(__file__).resolve().parents[1] / "src" / "assets"
BASENAME = "wide-staff-paper-a4"


def draw_sheet(destination):
    width, height = A4
    paper = Canvas(str(destination), pagesize=A4, invariant=True)
    paper.setTitle("Wide A4 Staff Paper - Ddirori Score")
    paper.setAuthor("MannLab")
    paper.setStrokeGray(0.25)
    paper.setLineWidth(0.20 * mm)

    # Match the standard sheet's horizontal margins and center the wider staves.
    left, right = 15 * mm, width - 15 * mm
    staves, lines_per_staff = 8, 5
    line_gap, staff_step = 3 * mm, 32 * mm
    total_height = (staves - 1) * staff_step + (lines_per_staff - 1) * line_gap
    first_line = (height + total_height) / 2
    for staff in range(staves):
        for line in range(lines_per_staff):
            y = first_line - staff * staff_step - line * line_gap
            paper.line(left, y, right, y)
    paper.showPage()
    paper.save()


def main():
    with TemporaryDirectory() as scratch:
        preview = Path(scratch) / BASENAME
        pdf = preview.with_suffix(".pdf")
        draw_sheet(pdf)
        run(["pdftoppm", "-r", "130", "-singlefile", "-png", str(pdf), str(preview)], check=True)
        for suffix in (".pdf", ".png"):
            (ASSETS / f"{BASENAME}{suffix}").write_bytes(preview.with_suffix(suffix).read_bytes())


if __name__ == "__main__":
    main()
