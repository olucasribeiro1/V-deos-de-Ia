# -*- coding: utf-8 -*-
"""Gera folha de respostas + gabarito oficial com tabela de correção das provas CFO 2025 (UNEB)."""
import os
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

HERE = os.path.dirname(os.path.abspath(__file__))
FD = "/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("S", FD + "DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("SB", FD + "DejaVuSans-Bold.ttf"))
NAVY = colors.HexColor("#14213d")
W, H = A4

PROVAS = {
    "PM": ("CFOPM 2025 – Polícia Militar da Bahia (UNEB, 16/02/2025)", ".gab_pm_2025.txt",
           [("Língua Portuguesa", 1, 20), ("Língua Inglesa", 21, 25), ("Ciências Humanas", 26, 45),
            ("Matemática", 46, 55), ("Informática", 56, 60), ("Direito", 61, 80)]),
    "BM": ("CFOBM 2025 – Corpo de Bombeiros Militar da Bahia (UNEB, 16/02/2025)", ".gab_bm_2025.txt",
           [("Língua Portuguesa", 1, 20), ("Língua Inglesa", 21, 25), ("Ciências Humanas e Naturais", 26, 50),
            ("Matemática", 51, 65), ("Informática", 66, 70), ("Direito", 71, 80)]),
}


def header(c, title, sub):
    c.setFillColor(NAVY)
    c.rect(0, H - 2.3 * cm, W, 2.3 * cm, fill=1, stroke=0)
    c.setFillColor(colors.white)
    c.setFont("SB", 15)
    c.drawString(1.6 * cm, H - 1.25 * cm, title)
    c.setFont("S", 9)
    c.drawString(1.6 * cm, H - 1.85 * cm, sub)
    c.setFillColor(colors.black)


def folha(c, key):
    nome, _, discs = PROVAS[key]
    header(c, "FOLHA DE RESPOSTAS", nome + " · 80 questões · 5 horas (com a redação)")
    c.setFont("S", 9)
    c.drawString(1.6 * cm, H - 3.0 * cm, "Nome: ____________________________________   Data: ___/___/_____   Início: ____:____   Fim: ____:____")
    x0, y0 = 1.6 * cm, H - 4.0 * cm
    col_w = 6.0 * cm
    col, y = 0, y0
    for d, a, b in discs:
        need = (b - a + 1) * 0.62 * cm + 0.9 * cm
        if y - need < 2.2 * cm:
            col += 1
            y = y0
        x = x0 + col * col_w
        c.setFont("SB", 9)
        c.setFillColor(NAVY)
        c.drawString(x, y, d + f" ({a}–{b})")
        c.setFillColor(colors.black)
        y -= 0.55 * cm
        for q in range(a, b + 1):
            c.setFont("S", 8.5)
            c.drawRightString(x + 0.8 * cm, y, f"{q:02d}")
            for i, L in enumerate("ABCDE"):
                cx = x + 1.3 * cm + i * 0.82 * cm
                c.circle(cx, y + 0.1 * cm, 0.24 * cm)
                c.setFont("S", 6.5)
                c.drawCentredString(cx, y + 0.02 * cm, L)
            y -= 0.62 * cm
        y -= 0.35 * cm
    c.setFont("S", 7.5)
    c.drawString(1.6 * cm, 1.2 * cm, "Marque uma alternativa por questão. Não olhe o gabarito antes de terminar. A redação (20 a 30 linhas) está no caderno.")
    c.showPage()


def gabarito(c, key):
    nome, arq, discs = PROVAS[key]
    gab = {}
    for line in open(os.path.join(HERE, arq), encoding="utf-8"):
        q, a = line.split()
        gab[int(q)] = a
    header(c, "GABARITO OFICIAL DEFINITIVO", nome)
    y = H - 3.2 * cm
    for d, a, b in discs:
        c.setFont("SB", 10)
        c.setFillColor(NAVY)
        c.drawString(1.6 * cm, y, d)
        c.setFillColor(colors.black)
        y -= 0.55 * cm
        x = 1.6 * cm
        for q in range(a, b + 1):
            ans = gab[q]
            txt = f"{q:02d}-{'X' if ans == 'ANULADA' else ans}"
            c.setFont("SB" if ans == "ANULADA" else "S", 9)
            c.setFillColor(colors.HexColor("#b00020") if ans == "ANULADA" else colors.black)
            c.drawString(x, y, txt)
            c.setFillColor(colors.black)
            x += 1.75 * cm
            if x > W - 2.5 * cm:
                x = 1.6 * cm
                y -= 0.5 * cm
        y -= 0.85 * cm
    c.setFont("S", 8.5)
    c.drawString(1.6 * cm, y, "X = questão anulada pela banca: o ponto é dado a todos os candidatos (conte como acerto).")
    y -= 1.0 * cm
    c.setFont("SB", 10)
    c.setFillColor(NAVY)
    c.drawString(1.6 * cm, y, "CORREÇÃO (regras do edital 2024)")
    c.setFillColor(colors.black)
    y -= 0.6 * cm
    rows = [("Disciplina", "Questões", "Acertos", "Pontos (× 1,25)")] + [(d, str(b - a + 1), "", "") for d, a, b in discs] + [("TOTAL", "80", "", "")]
    widths = [7.0 * cm, 2.4 * cm, 2.6 * cm, 3.6 * cm]
    for i, r in enumerate(rows):
        x = 1.6 * cm
        for j, cell in enumerate(r):
            c.rect(x, y - 0.15 * cm, widths[j], 0.6 * cm)
            c.setFont("SB" if i in (0, len(rows) - 1) else "S", 8.5)
            c.drawString(x + 0.15 * cm, y + 0.03 * cm, cell)
            x += widths[j]
        y -= 0.6 * cm
    y -= 0.5 * cm
    c.setFont("S", 8.5)
    for t in ["• Cada questão vale 1,25 ponto; a objetiva vale de 0 a 100.",
              "• ELIMINADO se tirar zero em qualquer disciplina ou fizer menos de 60 pontos (menos de 48 acertos).",
              "• Redação: 0 a 100 (estrutura 25, conteúdo 30, expressão 25, clareza/coesão/concisão 20); mínimo 50.",
              "• Nota da 1ª etapa = objetiva + redação (máximo 200). Meta de segurança: 64+ acertos e 75+ na redação."]:
        c.drawString(1.6 * cm, y, t)
        y -= 0.5 * cm
    c.showPage()


def main():
    out = os.path.join(HERE, "2025_CFO_UNEB/3_folha_de_respostas_e_gabarito_PM_e_BM.pdf")
    c = canvas.Canvas(out, pagesize=A4)
    c.setTitle("Folhas de resposta e gabaritos CFO 2025")
    for k in ("PM", "BM"):
        folha(c, k)
    for k in ("PM", "BM"):
        gabarito(c, k)
    c.save()
    print(out)


if __name__ == "__main__":
    main()
