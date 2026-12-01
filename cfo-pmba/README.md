# Curso preparatório PMBA para ser oficial — CFO PMBA e CFO CBMBA

Apostila completa, organizada por incidência, para o concurso do Curso de Formação de Oficiais da Polícia Militar da Bahia (CFOPM) e do Corpo de Bombeiros Militar da Bahia (CFOBM).

- **`Apostila_CFO_PMBA_CBMBA.pdf`** — a apostila (202 páginas): regras do edital, pesos de 2019 a 2025, cláusulas de eliminação, TAF, mapa de incidência feito sobre as provas oficiais, teoria de todos os assuntos do edital, 524 questões com gabarito comentado (118 delas oficiais da UNEB 2025), redação, plano de estudos e referências.
- **`fontes_oficiais/`** — documentos oficiais usados na pesquisa: provas CFOPM e CFOBM 2025 (com gabarito marcado pela banca), editais 2024 e 2022, gabaritos 2022 e 2019, edital de convocação de 2019 (pesos por matéria) e a prova de Oficial Auxiliar PMBA 2025 (IDECAN) como material extra.
- **`content/`** — o texto da apostila, um arquivo por matéria, em marcação simples.
- **`build.py`** — gera o PDF a partir de `content/`.

## Como gerar o PDF de novo

```bash
pip install reportlab          # já vem instalado no ambiente
sudo apt-get install fonts-dejavu-extra   # fontes DejaVu (itálico e condensada)
python3 build.py
```

## Formato dos arquivos de conteúdo

| Linha | Significado |
|---|---|
| `@D título \| #cor \| subtítulo` | nova matéria (capítulo) |
| `@A título \| estrelas \| nota` | novo assunto, com incidência de 0 a 5 estrelas |
| `@H título` | subtítulo |
| `- texto` | item de lista |
| `T\| a \| b \| c` | linha de tabela (a primeira é o cabeçalho) |
| `!>`, `*>`, `$>` | caixas "pegadinha", "como a banca cobra" e "memorize" |
| `Q: [fonte] enunciado`, `A)`…`E)`, `G: letra \| comentário` | questão e gabarito comentado |

Para acrescentar questões ou atualizar um assunto quando sair o novo edital, edite o arquivo da matéria e rode `python3 build.py`.
