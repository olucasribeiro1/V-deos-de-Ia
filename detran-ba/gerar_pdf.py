# -*- coding: utf-8 -*-
"""Gera a apostila Detran-BA em PDF: python3 gerar_pdf.py"""
import os
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import cm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (KeepTogether, PageBreak, Paragraph, SimpleDocTemplate,
                                Spacer, Table, TableStyle)

from conteudo import MATERIAS
from questoes import POR_MATERIA, SIMULADO

FD = "/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("DV", FD + "DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("DVB", FD + "DejaVuSans-Bold.ttf"))
pdfmetrics.registerFontFamily("DV", normal="DV", bold="DVB", italic="DV", boldItalic="DVB")

AZUL = colors.HexColor("#0B4F8A")
AMARELO = colors.HexColor("#FFF4CC")
CINZA = colors.HexColor("#F1F4F8")
VERDE = colors.HexColor("#E6F4EA")

base = ParagraphStyle("b", fontName="DV", fontSize=10, leading=14.5, spaceAfter=5)
S = {
    "p": base,
    "li": ParagraphStyle("li", parent=base, leftIndent=14, bulletIndent=4, spaceAfter=3),
    "h1": ParagraphStyle("h1", parent=base, fontName="DVB", fontSize=19, leading=24, textColor=AZUL, spaceAfter=10),
    "h2": ParagraphStyle("h2", parent=base, fontName="DVB", fontSize=13, leading=17, textColor=AZUL, spaceBefore=10, spaceAfter=6),
    "cell": ParagraphStyle("c", parent=base, fontSize=8.8, leading=11.5, spaceAfter=0),
    "cellb": ParagraphStyle("cb", parent=base, fontName="DVB", fontSize=8.8, leading=11.5, spaceAfter=0, textColor=colors.white),
    "q": ParagraphStyle("q", parent=base, fontName="DVB", fontSize=10, spaceBefore=6, spaceAfter=3),
    "alt": ParagraphStyle("a", parent=base, leftIndent=16, spaceAfter=1),
    "small": ParagraphStyle("s", parent=base, fontSize=8.5, leading=11.5),
    "capa": ParagraphStyle("capa", parent=base, fontName="DVB", fontSize=30, leading=38, alignment=TA_CENTER, textColor=AZUL),
    "capa2": ParagraphStyle("capa2", parent=base, fontSize=14, leading=20, alignment=TA_CENTER),
}
LETRAS = "ABCD"


def tabela(linhas, larguras=None):
    dados = [[Paragraph(str(c), S["cellb"] if i == 0 else S["cell"]) for c in l] for i, l in enumerate(linhas)]
    w = 17 * cm
    larguras = larguras or [w / len(linhas[0])] * len(linhas[0])
    if len(linhas[0]) == 2 and larguras is None:
        larguras = [w * 0.42, w * 0.58]
    t = Table(dados, colWidths=larguras, repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), AZUL),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, CINZA]),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#C5CEDA")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    return [t, Spacer(1, 8)]


def caixa(texto, cor=AMARELO, titulo="DICA DE PROVA"):
    t = Table([[Paragraph(f"<b>{titulo}:</b> {texto}", S["p"])]], colWidths=[17 * cm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), cor), ("BOX", (0, 0), (-1, -1), 0.6, colors.HexColor("#E0B400")),
                           ("LEFTPADDING", (0, 0), (-1, -1), 8), ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                           ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6)]))
    return [t, Spacer(1, 8)]


def larg2(linhas):
    if len(linhas[0]) == 2:
        return [7 * cm, 10 * cm]
    if len(linhas[0]) == 3:
        return [3.2 * cm, 8.3 * cm, 5.5 * cm]
    return None


def blocos(lista):
    out = []
    for tipo, val in lista:
        if tipo == "h":
            out.append(Paragraph(val, S["h2"]))
        elif tipo == "p":
            out.append(Paragraph(val, S["p"]))
        elif tipo == "ul":
            out += [Paragraph(i, S["li"], bulletText="•") for i in val]
            out.append(Spacer(1, 4))
        elif tipo == "tab":
            out += tabela(val, larg2(val))
        elif tipo == "dica":
            out += caixa(val)
    return out


def questoes(lista, inicio=1):
    out = []
    for n, (enun, alts, _, _) in enumerate(lista, inicio):
        bloco = [Paragraph(f"{n}. {enun}", S["q"])]
        bloco += [Paragraph(f"({LETRAS[i]}) {a}", S["alt"]) for i, a in enumerate(alts)]
        out.append(KeepTogether(bloco))
    return out


def gabarito(lista, inicio=1):
    linhas = [["Questão", "Resposta", "Comentário"]]
    for n, (_, alts, c, com) in enumerate(lista, inicio):
        linhas.append([str(n), f"<b>{LETRAS[c]}</b>", com or alts[c]])
    return tabela(linhas, [2 * cm, 2.2 * cm, 12.8 * cm])


def rodape(canvas, doc):
    canvas.saveState()
    canvas.setFont("DV", 8)
    canvas.setFillColor(colors.grey)
    canvas.drawString(2 * cm, 1.2 * cm, "Apostila Prova Teórica Detran-BA • 1ª Habilitação")
    canvas.drawRightString(19 * cm, 1.2 * cm, f"Página {doc.page}")
    canvas.restoreState()


def capa(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(AZUL)
    canvas.rect(0, A4[1] - 5 * cm, A4[0], 5 * cm, fill=1, stroke=0)
    canvas.rect(0, 0, A4[0], 2.2 * cm, fill=1, stroke=0)
    canvas.restoreState()


def montar(saida):
    st = []
    st += [Spacer(1, 6 * cm), Paragraph("APOSTILA COMPLETA<br/>PROVA TEÓRICA DETRAN-BA", S["capa"]), Spacer(1, 1 * cm),
           Paragraph("1ª Habilitação (CNH) • Exame de Legislação de Trânsito", S["capa2"]), Spacer(1, 0.6 * cm),
           Paragraph("Resumo de todas as matérias • Peso de cada assunto • "
                     f"{sum(len(q) for _, q in POR_MATERIA)} questões por assunto com gabarito comentado • "
                     f"Simulado final com {len(SIMULADO)} questões", S["capa2"]),
           Spacer(1, 3 * cm),
           Paragraph("Atualizada com o CTB (Lei 9.503/97 e Leis 13.281/2016 e 14.071/2020) e a Resolução CONTRAN nº 1.020/2025", S["capa2"]),
           PageBreak()]

    # Sumário
    st.append(Paragraph("Sumário", S["h1"]))
    itens = ["Parte 1 – Como é a prova do Detran-BA e o peso de cada matéria", "Parte 2 – Plano de estudos"]
    itens += [f"Parte 3.{i} – {m}: conteúdo" for i, (m, _) in enumerate(MATERIAS, 1)]
    itens += [f"Parte 4.{i} – Questões de {m}" for i, (m, _) in enumerate(POR_MATERIA, 1)]
    itens += ["Parte 5 – Simulado final (30 questões, modelo da prova)", "Parte 6 – Gabaritos e fontes"]
    st += [Paragraph(i, S["li"], bulletText="•") for i in itens]
    st.append(PageBreak())

    # Parte 1
    st.append(Paragraph("Parte 1 – Como é a prova teórica do Detran-BA", S["h1"]))
    st += tabela([
        ["Item", "Como funciona (regras de 2026)"],
        ["Formato", "Múltipla escolha, aplicada em computador nas unidades credenciadas/Detran-BA"],
        ["Nº de questões", "<b>30 questões</b>, sorteadas do Banco Nacional de Questões da SENATRAN"],
        ["Para passar", "<b>20 acertos</b> (Resolução CONTRAN 1.020/2025). Antes da resolução eram 21 acertos (70%)."],
        ["Duração", "Até 60 minutos"],
        ["Reprovou?", "Pode refazer; a regra nacional prevê nova tentativa (a 2ª sem nova taxa). Confira prazos no Detran-BA."],
        ["Curso teórico", "Pode ser feito on-line e gratuito pelo app/portal oficial (CNH do Brasil) ou em autoescola (CFC)."],
        ["Agendamento", "Portal do Detran-BA (ba.gov.br/detran), SAC e app oficial."],
    ], [4 * cm, 13 * cm])
    st.append(Paragraph("Peso das matérias (distribuição de referência)", S["h2"]))
    st.append(Paragraph("A prova é proporcional à carga horária de cada disciplina. A distribuição tradicionalmente usada nas provas de 30 questões "
                        "(Resolução CONTRAN 168/2004, que regulou as provas por quase 20 anos) é:", S["p"]))
    st += tabela([
        ["Matéria", "Questões", "Peso"],
        ["Legislação de Trânsito", "12", "40%"],
        ["Direção Defensiva", "10", "33%"],
        ["Noções de Primeiros Socorros", "3", "10%"],
        ["Meio Ambiente e Cidadania", "3", "10%"],
        ["Mecânica Básica (funcionamento do veículo)", "2", "7%"],
    ], [9 * cm, 4 * cm, 4 * cm])
    st += caixa("Legislação + Direção Defensiva ≈ 73% da prova. Dominando essas duas matérias você já chega perto dos 20 acertos. "
                "Os assuntos que mais caem: pontos e valores das infrações, velocidades, preferência, sinalização (placas e gestos), "
                "álcool, categorias da CNH, distância de seguimento, aquaplanagem e sequência de primeiros socorros.",
                AMARELO, "ESTRATÉGIA")
    st += caixa("O Detran-BA não publica a divisão exata por matéria da nova prova. As regras gerais (30 questões / 20 acertos) vêm da "
                "Resolução CONTRAN 1.020/2025. Confirme datas, taxas e detalhes no site oficial do Detran-BA antes da prova.",
                CINZA, "ATENÇÃO")
    st.append(PageBreak())

    # Parte 2
    st.append(Paragraph("Parte 2 – Plano de estudos (14 dias)", S["h1"]))
    st += tabela([
        ["Dias", "O que estudar", "Prática"],
        ["1 a 4", "Legislação: SNT, habilitação, infrações e pontos, velocidades, circulação", "Questões de Legislação (Parte 4.1)"],
        ["5", "Legislação: sinalização e crimes de trânsito", "Refazer as questões erradas"],
        ["6 a 8", "Direção Defensiva completa", "Questões de Direção Defensiva"],
        ["9", "Primeiros Socorros", "Questões de Primeiros Socorros"],
        ["10", "Meio Ambiente e Cidadania + Mecânica Básica", "Questões das duas matérias"],
        ["11", "Revisão das tabelas (multas, velocidades, categorias)", "Simulado final cronometrado (60 min)"],
        ["12 e 13", "Revisar apenas os assuntos em que errou", "Simulados do app oficial / Detran"],
        ["14", "Descanso e revisão leve das 'Dicas de prova'", "–"],
    ], [2.2 * cm, 9.3 * cm, 5.5 * cm])
    st.append(PageBreak())

    # Parte 3
    for i, (nome, conteudo) in enumerate(MATERIAS, 1):
        st.append(Paragraph(f"Parte 3.{i} – {nome}", S["h1"]))
        st += blocos(conteudo)
        st.append(PageBreak())

    # Parte 4
    for i, (nome, lista) in enumerate(POR_MATERIA, 1):
        st.append(Paragraph(f"Parte 4.{i} – Questões de {nome}", S["h1"]))
        st += questoes(lista)
        st.append(Spacer(1, 10))
        st.append(Paragraph(f"Gabarito comentado – {nome}", S["h2"]))
        st += gabarito(lista)
        st.append(PageBreak())

    # Parte 5
    st.append(Paragraph("Parte 5 – Simulado final (modelo da prova)", S["h1"]))
    st += caixa("30 questões, 60 minutos. Para ser aprovado(a): mínimo de 20 acertos. Marque as respostas na folha abaixo e só depois "
                "confira o gabarito.", VERDE, "INSTRUÇÕES")
    st += questoes(SIMULADO)
    st.append(PageBreak())
    st.append(Paragraph("Folha de respostas", S["h2"]))
    folha = [["Nº", "Resposta", "Nº", "Resposta", "Nº", "Resposta"]]
    for r in range(10):
        folha.append([str(r + 1), "", str(r + 11), "", str(r + 21), ""])
    st += tabela(folha, [1.5 * cm, 4.17 * cm] * 3)
    st.append(Paragraph("Gabarito do simulado", S["h2"]))
    st += gabarito(SIMULADO)
    st += tabela([["Acertos", "Resultado"], ["20 a 30", "APROVADO(A) – mantenha o ritmo"],
                  ["16 a 19", "Quase lá – revise Legislação e Direção Defensiva"],
                  ["0 a 15", "Volte ao conteúdo e refaça as questões por assunto"]], [5 * cm, 12 * cm])
    st.append(PageBreak())

    # Parte 6
    st.append(Paragraph("Parte 6 – Fontes consultadas", S["h1"]))
    fontes = [
        "Código de Trânsito Brasileiro – Lei nº 9.503/1997, com alterações das Leis 13.281/2016 e 14.071/2020.",
        "Resolução CONTRAN nº 1.020/2025 (novo processo de habilitação – 'CNH do Brasil'): gov.br/transportes.",
        "Resolução CONTRAN nº 168/2004 e nº 789/2020 (conteúdo programático e distribuição proporcional das questões).",
        "Detran-BA – ba.gov.br/detran (agendamentos, programas CNH da Gente / CNH na Escola).",
        "Portal do Trânsito, Detran-PR (informativo sobre a Resolução 1.020/2025), Doutor Multas e AutoPapo (análises da prova).",
        "Manual Brasileiro de Sinalização de Trânsito (CONTRAN) e diretrizes de primeiros socorros (SAMU/AHA).",
    ]
    st += [Paragraph(f, S["li"], bulletText="•") for f in fontes]
    st.append(Spacer(1, 10))
    st.append(Paragraph("Material de estudo independente, sem vínculo oficial com o Detran-BA. Valores e regras conferidos em dezembro de 2026; "
                        "a legislação pode mudar – confirme sempre nos canais oficiais.", S["small"]))

    doc = SimpleDocTemplate(saida, pagesize=A4, leftMargin=2 * cm, rightMargin=2 * cm, topMargin=1.8 * cm, bottomMargin=2 * cm,
                            title="Apostila Prova Teórica Detran-BA", author="Apostila Detran-BA")
    doc.build(st, onFirstPage=capa, onLaterPages=rodape)


if __name__ == "__main__":
    aqui = os.path.dirname(os.path.abspath(__file__))
    montar(os.path.join(aqui, "Apostila_Detran_BA.pdf"))
    print("ok")
