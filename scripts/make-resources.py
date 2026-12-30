"""Builds the downloadable PDFs in public/resources from the same text the web pages use.

Run from the project folder after changing the audit checklist items or the care plan prompts:
    python3 scripts/make-resources.py
Needs: pip install reportlab
"""
import re
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "resources"
INK, BODY, TEAL, LINE = HexColor("#101828"), HexColor("#344054"), HexColor("#0B6E5F"), HexColor("#DCEAE6")

h1 = ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=18, leading=22, textColor=INK, spaceAfter=6)
h2 = ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=12.5, leading=16, textColor=TEAL, spaceBefore=12, spaceAfter=6, keepWithNext=1)
body = ParagraphStyle("body", fontName="Helvetica", fontSize=10, leading=14, textColor=BODY)
small = ParagraphStyle("small", fontName="Helvetica", fontSize=8.5, leading=11, textColor=BODY)


def tickbox():
    # An empty square to tick by hand.
    return Table([[""]], colWidths=[9], rowHeights=[9], style=TableStyle([("BOX", (0, 0), (-1, -1), 0.8, BODY)]))


def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(BODY)
    canvas.drawString(0.75 * inch, 0.5 * inch, "Perfect CCM  |  www.perfectccm.com  |  Not legal, clinical or billing advice. Check current CMS rules.")
    canvas.drawRightString(7.75 * inch, 0.5 * inch, f"Page {doc.page}")
    canvas.restoreState()


def checklist():
    source = (ROOT / "app" / "ccm-audit-checklist" / "page.tsx").read_text()
    block = source[source.index("const sections"):source.index("];", source.index("const sections"))]
    story = [Paragraph("CCM audit checklist", h1), Paragraph("For one patient and one billed month. Tick each item, or note what is missing. Based on CMS Chronic Care Management Services guidance, checked 31 December 2026.", body), Spacer(1, 6)]
    story.append(Table([["Patient (initials or ID only)", "", "Month", "", "Reviewer", ""]], colWidths=[1.7 * inch, 1.3 * inch, 0.6 * inch, 1.0 * inch, 0.8 * inch, 1.6 * inch],
                       style=TableStyle([("FONT", (0, 0), (-1, -1), "Helvetica", 9), ("TEXTCOLOR", (0, 0), (-1, -1), BODY), ("LINEBELOW", (1, 0), (1, 0), 0.6, LINE), ("LINEBELOW", (3, 0), (3, 0), 0.6, LINE), ("LINEBELOW", (5, 0), (5, 0), 0.6, LINE)])))
    for heading, items in re.findall(r'heading: "([^"]+)", items: \[(.*?)\] \}', block, re.S):
        story.append(Paragraph(heading, h2))
        rows = [[tickbox(), Paragraph(item, body)] for item in re.findall(r'"((?:[^"\\]|\\.)*)"', items)]
        story.append(Table(rows, colWidths=[0.3 * inch, 6.7 * inch], style=TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("BOTTOMPADDING", (0, 0), (-1, -1), 5), ("LINEBELOW", (0, 0), (-1, -1), 0.4, LINE)])))
    story += [Spacer(1, 10), Paragraph("Source: CMS, Chronic Care Management Services, https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/chronic-care-management-services", small)]
    SimpleDocTemplate(str(OUT / "ccm-audit-checklist.pdf"), pagesize=letter, leftMargin=0.75 * inch, rightMargin=0.75 * inch, topMargin=0.7 * inch, bottomMargin=0.8 * inch,
                      title="CCM audit checklist", author="Perfect CCM").build(story, onFirstPage=footer, onLaterPages=footer)


def care_plan():
    prompts = ["Chronic condition", "Expected outcome and prognosis", "Measurable goal and target date", "Symptoms to watch and what to do", "Planned interventions (who, what, how often)", "Medications and allergies (from the reconciled list)", "Functional and cognitive notes", "Home, transport and caregiver support", "Other providers and community resources", "Next review (date or trigger)"]
    story = [Paragraph("CCM care plan template", h1), Paragraph("Blank template for one chronic condition; copy the page for each condition. The clinician completes every field for the individual patient. Do not use this sample for real patient data outside your secure record.", body), Spacer(1, 8)]
    story.append(Table([["Patient (initials or ID)", "", "Billing practitioner", ""], ["Plan date", "", "Copy given to patient or caregiver on", ""]], colWidths=[1.6 * inch, 1.9 * inch, 2.0 * inch, 1.5 * inch],
                       style=TableStyle([("FONT", (0, 0), (-1, -1), "Helvetica", 9), ("TEXTCOLOR", (0, 0), (-1, -1), BODY), ("LINEBELOW", (1, 0), (1, -1), 0.6, LINE), ("LINEBELOW", (3, 0), (3, -1), 0.6, LINE), ("BOTTOMPADDING", (0, 0), (-1, -1), 8)])))
    story.append(Spacer(1, 10))
    rows = [[Paragraph(f"<b>{prompt}</b>", body), ""] for prompt in prompts]
    story.append(Table(rows, colWidths=[2.3 * inch, 4.7 * inch], rowHeights=[0.62 * inch] * len(rows),
                       style=TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("GRID", (0, 0), (-1, -1), 0.5, LINE), ("BACKGROUND", (0, 0), (0, -1), HexColor("#EEF5F3")), ("TOPPADDING", (0, 0), (-1, -1), 6)])))
    story += [Spacer(1, 10), Paragraph("Elements follow the typical comprehensive care plan elements described by CMS for chronic care management.", small)]
    SimpleDocTemplate(str(OUT / "ccm-care-plan-template.pdf"), pagesize=letter, leftMargin=0.75 * inch, rightMargin=0.75 * inch, topMargin=0.7 * inch, bottomMargin=0.8 * inch,
                      title="CCM care plan template", author="Perfect CCM").build(story, onFirstPage=footer, onLaterPages=footer)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    checklist()
    care_plan()
    print("Wrote", *sorted(p.name for p in OUT.glob("*.pdf")))
