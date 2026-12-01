# -*- coding: utf-8 -*-
"""Gera o PDF "Apostila CFO PMBA/CBMBA" a partir dos arquivos de conteúdo em content/*.txt.

Formato dos arquivos de conteúdo (uma diretiva por linha):
  @D titulo | cor_hex | subtitulo            -> nova disciplina (capítulo)
  @A titulo | estrelas(1-5) | nota            -> novo assunto
  @H titulo                                   -> subtítulo dentro do assunto
  - texto                                     -> item de lista
  T| c1 | c2 | c3                             -> linha de tabela (1ª linha = cabeçalho)
  !> texto                                    -> caixa "pegadinha / atenção"
  *> texto                                    -> caixa "como a banca cobra"
  $> texto                                    -> caixa "resumo / memorize"
  Q: [fonte] enunciado                        -> questão
  A) .. E)                                    -> alternativas
  G: letra | comentário                       -> gabarito comentado
  @PB                                         -> quebra de página
  linha comum                                 -> parágrafo (linhas seguidas são unidas)
"""
import glob
import os
import re

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import cm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, CondPageBreak, Frame, KeepTogether,
                                NextPageTemplate, PageBreak, PageTemplate, Paragraph,
                                Spacer, Table, TableStyle)
from reportlab.platypus.tableofcontents import TableOfContents

HERE = os.path.dirname(os.path.abspath(__file__))
FD = "/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("Sans", FD + "DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("Sans-B", FD + "DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("Sans-I", FD + "DejaVuSans-Oblique.ttf"))
pdfmetrics.registerFont(TTFont("Sans-BI", FD + "DejaVuSans-BoldOblique.ttf"))
pdfmetrics.registerFont(TTFont("Cond", FD + "DejaVuSansCondensed.ttf"))
pdfmetrics.registerFont(TTFont("Cond-B", FD + "DejaVuSansCondensed-Bold.ttf"))
pdfmetrics.registerFontFamily("Sans", normal="Sans", bold="Sans-B", italic="Sans-I", boldItalic="Sans-BI")
pdfmetrics.registerFontFamily("Cond", normal="Cond", bold="Cond-B", italic="Sans-I", boldItalic="Sans-BI")

INK = colors.HexColor("#1d2433")
MUTED = colors.HexColor("#5b6475")
NAVY = colors.HexColor("#14213d")
GOLD = colors.HexColor("#c9a227")
LINE = colors.HexColor("#d9dde5")

ss = {}
ss["body"] = ParagraphStyle("body", fontName="Sans", fontSize=9.4, leading=13.6, textColor=INK,
                            alignment=TA_JUSTIFY, spaceAfter=5)
ss["bullet"] = ParagraphStyle("bullet", parent=ss["body"], leftIndent=13, bulletIndent=3, spaceAfter=2.5,
                              alignment=TA_LEFT)
ss["h1"] = ParagraphStyle("h1", fontName="Sans-B", fontSize=24, leading=29, textColor=colors.white)
ss["h1sub"] = ParagraphStyle("h1sub", fontName="Sans", fontSize=10.5, leading=15, textColor=colors.white)
ss["h2"] = ParagraphStyle("h2", fontName="Sans-B", fontSize=13, leading=16.5, textColor=colors.white)
ss["h2note"] = ParagraphStyle("h2note", fontName="Sans", fontSize=8.2, leading=10.5, textColor=colors.white)
ss["h3"] = ParagraphStyle("h3", fontName="Sans-B", fontSize=10.6, leading=14, textColor=NAVY,
                          spaceBefore=6, spaceAfter=3)
ss["box"] = ParagraphStyle("box", parent=ss["body"], fontSize=8.9, leading=12.6, spaceAfter=0, alignment=TA_LEFT)
ss["cell"] = ParagraphStyle("cell", fontName="Cond", fontSize=8.3, leading=10.6, textColor=INK)
ss["cellh"] = ParagraphStyle("cellh", fontName="Cond-B", fontSize=8.4, leading=10.6, textColor=colors.white)
ss["qhead"] = ParagraphStyle("qhead", fontName="Sans-B", fontSize=11, leading=14, textColor=NAVY,
                             spaceBefore=8, spaceAfter=4)
ss["q"] = ParagraphStyle("q", parent=ss["body"], fontSize=9.1, leading=12.9, spaceAfter=2.5)
ss["opt"] = ParagraphStyle("opt", parent=ss["body"], fontSize=8.9, leading=12.2, leftIndent=17,
                           firstLineIndent=-13, spaceAfter=1.2, alignment=TA_LEFT)
ss["gab"] = ParagraphStyle("gab", parent=ss["body"], fontName="Cond", fontSize=8.3, leading=11.3,
                           spaceAfter=2.2, alignment=TA_LEFT)
ss["toc0"] = ParagraphStyle("toc0", fontName="Sans-B", fontSize=10.5, leading=15, textColor=NAVY,
                            leftIndent=0, spaceBefore=5)
ss["toc1"] = ParagraphStyle("toc1", fontName="Cond", fontSize=8.6, leading=11.2, textColor=INK, leftIndent=14)

TAGS = r"(/?(b|i|u|sub|super|br|font|strike)(\s[^>]*)?/?)"


def esc(text):
    text = re.sub(r"&(?!(amp|lt|gt|quot|#\d+);)", "&amp;", text)
    text = re.sub(r"<(?!" + TAGS + ">)", "&lt;", text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
    return text


def stars(n):
    n = max(0, min(5, int(n)))
    return "★" * n + "☆" * (5 - n)


class Doc(BaseDocTemplate):
    def __init__(self, path, **kw):
        super().__init__(path, pagesize=A4, leftMargin=1.9 * cm, rightMargin=1.9 * cm,
                         topMargin=2.1 * cm, bottomMargin=1.8 * cm, **kw)
        w, h = A4
        fr = Frame(self.leftMargin, self.bottomMargin, w - self.leftMargin - self.rightMargin,
                   h - self.topMargin - self.bottomMargin, id="f")
        cover = Frame(0, 0, w, h, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0, id="c")
        self.addPageTemplates([PageTemplate("cover", [cover], onPage=draw_cover),
                               PageTemplate("normal", [fr], onPage=draw_page)])
        self.cur_chapter = ""
        self.cur_color = NAVY

    def afterFlowable(self, fl):
        if hasattr(fl, "toc_level"):
            key = getattr(fl, "toc_key", None)
            self.notify("TOCEntry", (fl.toc_level, fl.toc_text, self.page, key))
            if key:
                self.canv.bookmarkPage(key)
                self.canv.addOutlineEntry(fl.toc_text, key, level=fl.toc_level, closed=fl.toc_level == 0)
        if hasattr(fl, "chapter_name"):
            self.cur_chapter = fl.chapter_name
            self.cur_color = fl.chapter_color


def draw_cover(c, doc):
    w, h = A4
    c.saveState()
    c.setFillColor(NAVY)
    c.rect(0, 0, w, h, fill=1, stroke=0)
    c.setFillColor(colors.HexColor("#1f2f52"))
    for i in range(14):
        c.rect(0, h - 40 - i * 58, w, 2, fill=1, stroke=0)
    c.setFillColor(GOLD)
    c.rect(0, h * 0.44, w, 5, fill=1, stroke=0)
    c.setFillColor(colors.white)
    c.setFont("Sans-B", 13)
    c.drawString(2.2 * cm, h - 3.2 * cm, "CURSO PREPARATÓRIO")
    c.setFont("Sans-B", 40)
    c.drawString(2.2 * cm, h - 6.2 * cm, "CFO PMBA")
    c.setFont("Sans-B", 27)
    c.drawString(2.2 * cm, h - 7.7 * cm, "& CFO CBMBA")
    c.setFont("Sans", 14)
    c.drawString(2.2 * cm, h - 9.3 * cm, "Apostila completa por incidência")
    c.setFillColor(GOLD)
    c.setFont("Sans-B", 12)
    c.drawString(2.2 * cm, h - 10.4 * cm, "Polícia Militar da Bahia · Corpo de Bombeiros Militar da Bahia")
    c.setFillColor(colors.white)
    c.setFont("Sans", 10.5)
    y = h * 0.44 - 1.4 * cm
    for line in ["Regras do edital, pesos e cláusulas de eliminação",
                 "Ranking de incidência montado sobre as provas oficiais (2019 · 2022 · 2025)",
                 "Teoria de todos os assuntos do edital, com foco no que mais cai",
                 "Questões oficiais UNEB 2025 + questões no estilo da banca, com gabarito comentado",
                 "Redação nota máxima · Plano de estudos · Referências para mais questões"]:
        c.drawString(2.2 * cm, y, "▸  " + line)
        y -= 0.72 * cm
    c.setFillColor(colors.HexColor("#9aa5bd"))
    c.setFont("Sans", 8.5)
    c.drawString(2.2 * cm, 2.2 * cm, "Base: Edital PM/BM nº 001-CG/2024 (DOE 29/11/2024, banca UNEB) e editais 2019 e 2022.")
    c.drawString(2.2 * cm, 1.7 * cm, "Material de estudo independente. Confira sempre o edital oficial do próximo concurso.")
    c.restoreState()


def draw_page(c, doc):
    w, h = A4
    c.saveState()
    col = getattr(doc, "cur_color", NAVY)
    c.setFillColor(col)
    c.rect(0, h - 0.55 * cm, w, 0.55 * cm, fill=1, stroke=0)
    c.setFillColor(MUTED)
    c.setFont("Sans", 7.6)
    c.drawString(1.9 * cm, h - 1.25 * cm, "APOSTILA CFO PMBA · CBMBA")
    c.drawRightString(w - 1.9 * cm, h - 1.25 * cm, getattr(doc, "cur_chapter", ""))
    c.setStrokeColor(LINE)
    c.setLineWidth(0.6)
    c.line(1.9 * cm, h - 1.42 * cm, w - 1.9 * cm, h - 1.42 * cm)
    c.line(1.9 * cm, 1.25 * cm, w - 1.9 * cm, 1.25 * cm)
    c.setFont("Sans-B", 8)
    c.setFillColor(col)
    c.drawRightString(w - 1.9 * cm, 0.8 * cm, str(doc.page))
    c.setFont("Sans", 7)
    c.setFillColor(MUTED)
    c.drawString(1.9 * cm, 0.8 * cm, "Estude pela incidência: ★★★★★ = cai em toda prova · ★ = raramente cobrado")
    c.restoreState()


class ChapterMark(Spacer):
    def __init__(self, name, color):
        super().__init__(0, 0)
        self.chapter_name = name
        self.chapter_color = color


def chapter_header(title, sub, color, key):
    t = Table([[Paragraph(esc(title), ss["h1"])], [Paragraph(esc(sub), ss["h1sub"])]],
              colWidths=[17.2 * cm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), color),
                           ("LEFTPADDING", (0, 0), (-1, -1), 14), ("RIGHTPADDING", (0, 0), (-1, -1), 14),
                           ("TOPPADDING", (0, 0), (-1, 0), 16), ("BOTTOMPADDING", (0, -1), (-1, -1), 14),
                           ("LINEBELOW", (0, -1), (-1, -1), 4, GOLD)]))
    t.toc_level = 0
    t.toc_text = re.sub("<[^>]+>", "", title)
    t.toc_key = key
    return t


def topic_header(title, nstars, note, color, key):
    right = Paragraph(stars(nstars) if nstars else "", ParagraphStyle(
        "st", fontName="Sans", fontSize=11, leading=14, textColor=GOLD, alignment=2))
    rows = [[Paragraph(esc(title), ss["h2"]), right]]
    if note:
        rows.append([Paragraph(esc(note), ss["h2note"]), ""])
    t = Table(rows, colWidths=[13.4 * cm, 3.8 * cm])
    st = [("BACKGROUND", (0, 0), (-1, -1), color), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
          ("LEFTPADDING", (0, 0), (-1, -1), 10), ("RIGHTPADDING", (0, 0), (-1, -1), 10),
          ("TOPPADDING", (0, 0), (-1, 0), 7), ("BOTTOMPADDING", (0, -1), (-1, -1), 7)]
    if note:
        st.append(("SPAN", (0, 1), (1, 1)))
        st.append(("TOPPADDING", (0, 1), (-1, 1), 1))
    t.setStyle(TableStyle(st))
    t.toc_level = 1
    t.toc_text = re.sub("<[^>]+>", "", title) + ("   " + stars(nstars) if nstars else "")
    t.toc_key = key
    return t


BOXES = {"!>": ("ATENÇÃO / PEGADINHA", "#fdecec", "#c0392b"),
         "*>": ("COMO A BANCA COBRA", "#eaf2fb", "#1f5fa8"),
         "$>": ("MEMORIZE", "#fff7e0", "#b7860b")}


def box(kind, text):
    label, bg, fg = BOXES[kind]
    p = Paragraph('<font name="Sans-B" color="%s">%s  </font>%s' % (fg, label, esc(text)), ss["box"])
    t = Table([[p]], colWidths=[17.2 * cm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), colors.HexColor(bg)),
                           ("LINEBEFORE", (0, 0), (0, -1), 3, colors.HexColor(fg)),
                           ("LEFTPADDING", (0, 0), (-1, -1), 9), ("RIGHTPADDING", (0, 0), (-1, -1), 9),
                           ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6)]))
    return [Spacer(1, 3), t, Spacer(1, 5)]


def table(rows, color):
    n = max(len(r) for r in rows)
    rows = [r + [""] * (n - len(r)) for r in rows]
    data = [[Paragraph(esc(c), ss["cellh"]) for c in rows[0]]]
    data += [[Paragraph(esc(c), ss["cell"]) for c in r] for r in rows[1:]]
    # larguras proporcionais ao tamanho médio do texto
    lens = [max(6, sum(len(r[i]) for r in rows) / len(rows)) for i in range(n)]
    tot = sum(lens)
    widths = [max(2.2 * cm, 17.2 * cm * l / tot) for l in lens]
    k = 17.2 * cm / sum(widths)
    widths = [w * k for w in widths]
    t = Table(data, colWidths=widths, repeatRows=1)
    st = [("BACKGROUND", (0, 0), (-1, 0), color), ("VALIGN", (0, 0), (-1, -1), "TOP"),
          ("GRID", (0, 0), (-1, -1), 0.4, LINE), ("LEFTPADDING", (0, 0), (-1, -1), 4),
          ("RIGHTPADDING", (0, 0), (-1, -1), 4), ("TOPPADDING", (0, 0), (-1, -1), 2.5),
          ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]
    for i in range(1, len(data)):
        if i % 2 == 0:
            st.append(("BACKGROUND", (0, i), (-1, i), colors.HexColor("#f4f6fa")))
    t.setStyle(TableStyle(st))
    return [Spacer(1, 2), t, Spacer(1, 7)]


class Builder:
    def __init__(self):
        self.story = []
        self.color = NAVY
        self.para = []
        self.tbl = []
        self.qs = []
        self.cur_q = None
        self.key_n = 0
        self.qcount = 0
        self.qofficial = 0

    def key(self):
        self.key_n += 1
        return "k%d" % self.key_n

    def flush_para(self):
        if self.para:
            self.story.append(Paragraph(esc(" ".join(self.para)), ss["body"]))
            self.para = []

    def flush_tbl(self):
        if self.tbl:
            self.story += table(self.tbl, self.color)
            self.tbl = []

    def flush_q(self):
        if self.cur_q:
            self.qs.append(self.cur_q)
            self.cur_q = None

    def flush_questions(self):
        self.flush_q()
        if not self.qs:
            return
        self.story.append(CondPageBreak(4 * cm))
        self.story.append(Paragraph("✎  Questões de fixação", ss["qhead"]))
        for i, q in enumerate(self.qs, 1):
            self.qcount += 1
            src = q["src"]
            official = "UNEB" in src or "oficial" in src.lower()
            if official and "estilo" not in src.lower():
                self.qofficial += 1
            tag_col = "#1f7a4d" if official and "estilo" not in src.lower() else "#7a5c00"
            head = '<font name="Sans-B">%d.</font> <font name="Sans-B" size="7.6" color="%s">[%s]</font> %s' % (
                i, tag_col, esc(src), esc(q["stem"]))
            block = [Paragraph(head, ss["q"])]
            for o in q["opts"]:
                block.append(Paragraph(esc(o), ss["opt"]))
            block.append(Spacer(1, 4))
            self.story.append(KeepTogether(block))
        rows = []
        for i, q in enumerate(self.qs, 1):
            letter, com = q.get("gab", ("?", ""))
            rows.append([Paragraph('<font name="Sans-B">%d · %s</font>' % (i, esc(letter)), ss["gab"]),
                         Paragraph(esc(com), ss["gab"])])
        t = Table([[Paragraph('<font name="Sans-B" color="#1f7a4d">GABARITO COMENTADO</font>', ss["gab"]), ""]] + rows,
                  colWidths=[1.6 * cm, 15.6 * cm])
        t.setStyle(TableStyle([("SPAN", (0, 0), (1, 0)), ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#f1f8f4")),
                               ("LINEABOVE", (0, 0), (-1, 0), 1.2, colors.HexColor("#1f7a4d")),
                               ("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 0), (-1, -1), 2),
                               ("BOTTOMPADDING", (0, 0), (-1, -1), 2)]))
        self.story += [Spacer(1, 3), t, Spacer(1, 10)]
        self.qs = []

    def flush_all(self):
        self.flush_para()
        self.flush_tbl()

    def parse(self, text):
        for raw in text.splitlines():
            line = raw.rstrip()
            s = line.strip()
            if s.startswith("#"):
                continue
            if self.cur_q is not None and not re.match(r"^([A-E]\)|G:|Q:)", s) and s and not s.startswith("@"):
                # continuação do enunciado
                if self.cur_q["opts"]:
                    self.cur_q["opts"][-1] += " " + s
                else:
                    self.cur_q["stem"] += " " + s
                continue
            if not s:
                self.flush_para()
                continue
            if not s.startswith("T|"):
                self.flush_tbl()
            if s.startswith("@D "):
                self.flush_all(); self.flush_questions()
                parts = [p.strip() for p in s[3:].split("|")]
                self.color = colors.HexColor(parts[1]) if len(parts) > 1 else NAVY
                self.story += [ChapterMark(re.sub("<[^>]+>", "", parts[0]), self.color),
                               NextPageTemplate("normal"), PageBreak(),
                               chapter_header(parts[0], parts[2] if len(parts) > 2 else "", self.color, self.key()),
                               Spacer(1, 10)]
            elif s.startswith("@A "):
                self.flush_all(); self.flush_questions()
                parts = [p.strip() for p in s[3:].split("|")]
                n = int(parts[1]) if len(parts) > 1 and parts[1].isdigit() else 0
                self.story += [CondPageBreak(6 * cm), Spacer(1, 6),
                               topic_header(parts[0], n, parts[2] if len(parts) > 2 else "", self.color, self.key()),
                               Spacer(1, 7)]
            elif s.startswith("@H "):
                self.flush_all()
                self.story += [CondPageBreak(2.5 * cm), Paragraph(esc(s[3:]), ss["h3"])]
            elif s == "@PB":
                self.flush_all(); self.story.append(PageBreak())
            elif s.startswith("- "):
                self.flush_para()
                self.story.append(Paragraph(esc(s[2:]), ss["bullet"], bulletText="•"))
            elif s.startswith("T|"):
                self.flush_para()
                self.tbl.append([c.strip() for c in s[2:].split("|")])
            elif s[:2] in BOXES:
                self.flush_para()
                self.story += box(s[:2], s[2:].strip())
            elif s.startswith("Q:"):
                self.flush_all(); self.flush_q()
                m = re.match(r"Q:\s*\[([^\]]+)\]\s*(.*)", s)
                src, stem = (m.group(1), m.group(2)) if m else ("Estilo UNEB", s[2:].strip())
                self.cur_q = {"src": src, "stem": stem, "opts": []}
            elif re.match(r"^[A-E]\)", s) and self.cur_q is not None:
                self.cur_q["opts"].append("(%s) %s" % (s[0], s[2:].strip()))
            elif s.startswith("G:") and self.cur_q is not None:
                parts = s[2:].split("|", 1)
                self.cur_q["gab"] = (parts[0].strip(), parts[1].strip() if len(parts) > 1 else "")
                self.flush_q()
            elif re.match(r"^[A-E]\)", s):
                self.para.append(s)
            else:
                self.para.append(s)
        self.flush_all()
        self.flush_questions()


def build(out):
    b = Builder()
    files = sorted(glob.glob(os.path.join(HERE, "content", "*.txt")))
    for f in files:
        with open(f, encoding="utf-8") as fh:
            b.parse(fh.read())

    toc = TableOfContents(levelStyles=[ss["toc0"], ss["toc1"]], dotsMinLevel=0)
    front = [ChapterMark("Sumário", NAVY), NextPageTemplate("normal"), PageBreak(),
             Paragraph("SUMÁRIO", ParagraphStyle("sum", fontName="Sans-B", fontSize=20, leading=26, textColor=NAVY,
                                                  spaceAfter=10)), toc]
    story = [Spacer(1, 1)] + front + b.story
    doc = Doc(out, title="Apostila CFO PMBA e CBMBA", author="Curso preparatório PMBA para ser oficial",
              subject="Concurso de Formação de Oficiais PM/BM Bahia")
    doc.multiBuild(story)
    print("questões:", b.qcount, "oficiais:", b.qofficial)


if __name__ == "__main__":
    build(os.path.join(HERE, "Apostila_CFO_PMBA_CBMBA.pdf"))
