# Provas oficiais do CFO PMBA/CBMBA (2019 em diante)

## Como fazer uma prova de verdade (simulado de 5 horas)
1. Imprima o caderno **SEM respostas** e a **folha de respostas** (página 1 = PM, página 2 = BM).
2. Cronometre 5 horas: 80 questões + redação (20 a 30 linhas). Não consulte nada.
3. Só depois confira com o **gabarito oficial** (páginas 3 e 4) e preencha a tabela de correção:
   cada questão vale 1,25; menos de 60 pontos ou zero em alguma matéria = eliminado.
4. Revise os erros na apostila (`../Apostila_CFO_PMBA_CBMBA.pdf`): as questões de 2025 estão comentadas lá.

## O que tem em cada pasta

| Pasta | Conteúdo | Situação |
|---|---|---|
| `2025_CFO_UNEB/` | Cadernos **completos** da PM (CFOPM) e do Bombeiro (CFOBM), com textos, 80 questões e as 2 propostas de redação; versões sem respostas; folha de respostas; gabarito oficial; originais da UNEB | ✅ Prova completa |
| `2025_CFOAPM_Oficial_Auxiliar_IDECAN/` | Caderno e gabarito definitivo do concurso de **Oficial Auxiliar** (CFOAPM 2025 – para praças já na PM). Outro concurso, mas ótimo treino extra (mesmas matérias de Direito e Português) | ✅ Prova completa (treino extra) |
| `2022_CFO_UNEB_FLEM/` | Gabaritos definitivos PM e BM (prova de 08/01/2023) | ⚠️ A banca **não publicou o caderno** — nem no site da UNEB nem no da FLEM |
| `2019_CFO_UNEB/` | Gabarito oficial e quadro de questões/pesos | ⚠️ Caderno não está disponível para download livre (ver abaixo) |

O gabarito da questão anulada (X) conta ponto para todos.

## Onde achar o caderno de 2019 (75 questões, UNEB)
Ele existe, mas só com login nestes sites (não dá para baixar sem conta):
- Fonte Concursos (cadastro grátis): https://www.fonteconcursos.com.br/provas-de-concurso/prova/uneb-2019-pm-ba-aspirante-da-policia-militar/21602
- QConcursos: https://www.qconcursos.com/questoes-militares/provas/uneb-2019-pm-ba-aspirante/questoes
- Gran Questões: https://questoes.grancursosonline.com.br/prova/pm-ba-ba-2019-uneb-oficial-da-policia-militar

Use o gabarito de 2019 desta pasta para corrigir.

## Provas mais antigas (antes de 2019, banca Consultec) — se quiser treinar mais
PCI Concursos (download grátis depois de um captcha):
- 2014: https://www.pciconcursos.com.br/provas/download/oficial-policia-militar-ba-consultec-2014
- 2012: https://www.pciconcursos.com.br/provas/download/oficial-policia-militar-ba-consultec-2012
- 2011: https://www.pciconcursos.com.br/provas/download/oficial-policia-militar-ba-consultec-2011

## Regerar a folha de respostas
`python3 gerar_folhas.py` (usa `.gab_pm_2025.txt` e `.gab_bm_2025.txt`, extraídos do caderno oficial da UNEB).
