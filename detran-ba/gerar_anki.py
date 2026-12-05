# -*- coding: utf-8 -*-
"""Gera o baralho Anki (.apkg): python3 gerar_anki.py"""
import os, genanki
from flashcards import FLASH
from questoes import POR_MATERIA, SIMULADO

CSS = """.card{font-family:Arial,sans-serif;font-size:20px;text-align:center;color:#1b1b1b;background:#fff}
.alt{text-align:left;display:inline-block;margin-top:10px;line-height:1.7}
.resp{color:#0B6E2E;font-weight:bold;font-size:22px}.com{color:#555;font-size:16px;margin-top:8px}
.tag{color:#0B4F8A;font-size:13px;margin-bottom:8px}
.nightMode .card{background:#1e1e1e;color:#eee}.nightMode .resp{color:#6fdc8c}.nightMode .com{color:#bbb}"""

BASICO = genanki.Model(1720050101, "Detran-BA Básico",
    fields=[{"name": "Pergunta"}, {"name": "Resposta"}, {"name": "Materia"}],
    templates=[{"name": "Card", "qfmt": "<div class=tag>{{Materia}}</div>{{Pergunta}}",
                "afmt": "{{FrontSide}}<hr id=answer><div class=resp>{{Resposta}}</div>"}], css=CSS)
MULTI = genanki.Model(1720050102, "Detran-BA Múltipla Escolha",
    fields=[{"name": "Pergunta"}, {"name": "Alternativas"}, {"name": "Resposta"}, {"name": "Comentario"}, {"name": "Materia"}],
    templates=[{"name": "Card", "qfmt": "<div class=tag>{{Materia}}</div>{{Pergunta}}<br><div class=alt>{{Alternativas}}</div>",
                "afmt": "{{FrontSide}}<hr id=answer><div class=resp>{{Resposta}}</div><div class=com>{{Comentario}}</div>"}], css=CSS)

L = "ABCD"
decks, n_b, n_m = [], 0, 0
ids = {"Legislação de Trânsito": 1, "Direção Defensiva": 2, "Noções de Primeiros Socorros": 3,
       "Meio Ambiente e Cidadania": 4, "Mecânica Básica": 5}
mc = dict(POR_MATERIA)
for nome, i in ids.items():
    tag = nome.replace(" ", "_")
    d = genanki.Deck(1720050200 + i, f"Detran-BA::{i}. {nome}")
    for p, r in FLASH[nome]:
        d.add_note(genanki.Note(model=BASICO, fields=[p, r, nome], tags=["detran-ba", tag, "flashcard"],
                                guid=genanki.guid_for("b", p))); n_b += 1
    for p, alts, c, com in mc[nome]:
        d.add_note(genanki.Note(model=MULTI, fields=[p, "<br>".join(f"({L[k]}) {a}" for k, a in enumerate(alts)),
                   f"({L[c]}) {alts[c]}", com, nome], tags=["detran-ba", tag, "questao"], guid=genanki.guid_for("m", p))); n_m += 1
    decks.append(d)
d = genanki.Deck(1720050206, "Detran-BA::6. Simulado Final")
for p, alts, c, com in SIMULADO:
    d.add_note(genanki.Note(model=MULTI, fields=[p, "<br>".join(f"({L[k]}) {a}" for k, a in enumerate(alts)),
               f"({L[c]}) {alts[c]}", com, "Simulado"], tags=["detran-ba", "simulado"], guid=genanki.guid_for("s", p))); n_m += 1
decks.append(d)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "Detran_BA_Anki.apkg")
genanki.Package(decks).write_to_file(out)
print(f"ok: {n_b} flashcards + {n_m} questões = {n_b + n_m} cartões -> {out}")
