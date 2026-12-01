# NORTESUL: "A cidade escondida" (roteiro v2)

**Projeto especial:** vídeo institucional da **NORTESUL Hidrotecnologia e Comércio LTDA**, separado da série. Mesmo formato do vídeo da Crise Hídrica:
- vertical 1080×1920;
- o Davi como apresentador, com crachá NORTESUL e boca sincronizada;
- voz Will, num tom confiante e calmo.

Mistura **filmagem real** (as que você mandou) com **animação** (corte da rua, dentro do cano, métodos que não temos filmados).

**Mensagem:** a NORTESUL é uma empresa de **tecnologia**:
- inspeciona e recupera a rede de esgoto **sem quebrar a rua**;
- **sem trabalho braçal pesado** e **sem gente descendo no poço**;
- **com menos impacto ambiental**.

**Duração:** narração gerada com **2:17** (350 palavras, voz Will, stability 0.40 · style 0.35 · speed 1.08), mais o cartão final com o logo ≈ **2:22**. Cortes de 1,5 a 3 s.

## Logo e crachá
- O logo NORTESUL foi recortado com **fundo transparente** (`logo/`), em três versões:
  - **original**, com símbolo azul e texto preto, para fundo claro;
  - **azul + branco**, para fundo escuro;
  - **toda branca**.
- **Crachá do Davi:** o texto "NorteSul" sai. No lugar entra **só o logo com fundo transparente**, aplicado sobre o crachá branco para continuar legível. O crachá faz parte do boneco, então aparece em todas as cenas.
- **Final:** o logo com fundo transparente, grande, montando as duas faixas azuis como água correndo.

## Sistema 2D ↔ real
O Davi **transita entre a animação e as imagens reais**:
- **Davi dentro da filmagem:** o boneco 2D aparece **por cima do vídeo e das fotos reais**, em pé ao lado do poço, apontando a câmera periscópio, a maleta, a placa e a equipe. Leva uma sombra no chão para "pisar" na cena e um leve tremor de câmera junto com a filmagem.
- **Entrar no real:** a cena 2D vira foto real com uma moldura de tablet ou de visor de câmera que cresce até ocupar a tela; o Davi atravessa a moldura.
- **Voltar pro 2D:** zoom para dentro do poço real até o escuro, e do escuro abre o corte animado da tubulação. O mesmo serve do robô real para o robô animado.
- Nas filmagens reais entram setas, círculos e etiquetas animadas, no estilo do HUD do canal.

## Métricas fixas na tela (HUD)
- **PESSOAS DENTRO DO POÇO:** começa em **1** (vermelho, "risco") e vai a **0** (verde) quando entra a câmera, e fica em 0 até o fim.
- **RUA QUEBRADA (m²):** fica em **0** em todo método sem vala, com um "✓ SEM VALA".
- **Telemetria do robô** (da filmagem real): PROFUNDIDADE 1,20 m · DISTÂNCIA · INCLINAÇÃO · CANO PVC 500 mm.

## Narração + imagem

| # | Narração | Imagem | HUD / texto |
|---|---|---|---|
| 1 | Embaixo de cada rua tem quilômetros de cano que ninguém vê. Quando um deles entope ou racha, o esgoto vai parar no rio, na praia… e na sua casa. | **Animação:** a rua da orla vira um corte em raio X e mostra a rede de esgoto por baixo; uma trinca começa a vazar e uma mancha escura corre até o mar | "REDE DE ESGOTO: INVISÍVEL" |
| 2 | Oi, eu sou o Davi. Hoje eu vou te mostrar como a NORTESUL cuida dessa cidade escondida, sem quebrar a rua. | Davi apresentador (crachá NORTESUL) ao lado de um poço de visita; o logo NORTESUL entra | Logo NORTESUL |
| 3 | A NORTESUL Hidrotecnologia trabalha com saneamento desde 1990, em São Paulo, Rio de Janeiro, Bahia e Santa Catarina. | Mapa do Brasil com os 4 estados acendendo em azul; **foto real** da placa "A serviço da Embasa" | "DESDE 1990" · "SP · RJ · BA · SC" |
| 4 | Antigamente, pra saber o que tinha dentro do cano, alguém tinha que descer no poço. Espaço apertado, pouco ar, gás tóxico. Perigoso. | **Animação:** um trabalhador descendo a escada num poço escuro, com alerta de gás piscando | "PESSOAS NO POÇO: 1" vermelho · "⚠ ESPAÇO CONFINADO" |
| 5 | Hoje, quem desce é a câmera. A câmera periscópio entra no poço presa num bastão de carbono, com zoom e luz de LED, e enxerga o cano sem ninguém entrar. | **Real:** a foto do técnico descendo a câmera vermelha + os vídeos WA0083 e WA0081 (haste no poço); **foto real** da maleta do equipamento | "PESSOAS NO POÇO: 0" verde · "CÂMERA PERISCÓPIO · ZOOM + LED" |
| 6 | Quando precisa ir mais longe, entra o robô. Ele percorre a tubulação filmando tudo e marca na tela a profundidade, a distância e a inclinação. | **Animação:** o robô com rodas entrando no cano; corte pro **vídeo real** WA0029 (dentro do tubo, com o laser vermelho) | Telemetria: "PROF. 1,20 m · DIST. 14 m · INCL. −3°" · "PVC 500 mm" |
| 7 | Trinca, raiz, gordura, cano deslocado: cada defeito fica registrado no lugar exato, direto no tablet da equipe. | Ícones de defeito aparecendo ao longo do cano animado; **real:** a equipe com tablets (WA0081) | Etiquetas "TRINCA · RAIZ · GORDURA · DESLOCAMENTO" com metragem |
| 8 | E se o cano estiver danificado? Em vez de abrir uma vala na rua inteira, dá pra fazer um cano novo por dentro do velho. | Comparativo animado em tela dividida: **esquerda**, rua quebrada com retroescavadeira, entulho e trânsito parado; **direita**, rua intacta | "VALA ✗" vs "SEM VALA ✓" |
| 9 | Uma manga flexível com resina é inflada com ar dentro da tubulação, cola na parede e endurece. Pronto: cano novo, sem quebrar o asfalto. | **Animação em corte (CIPP):** a manga se desenrola e infla por dentro do cano velho trincado, endurece (brilho de cura) e as trincas somem | "CIPP · CANO NOVO DENTRO DO VELHO" · "RUA QUEBRADA: 0 m²" |
| 10 | Pra entupimento, a Nortesul tem o caminhão combinado de desobstrução, que já roda forte na Bahia. Ele carrega seis metros cúbicos, divididos entre água limpa e resíduo. | **Animação:** o caminhão combinado chega na rua e o tanque vira raio X, mostrando os dois compartimentos (água limpa azul, resíduo marrom). O Davi aponta | "CAMINHÃO COMBINADO · 6 m³" · "ÁGUA LIMPA \| RESÍDUO" · "BAHIA" |
| 11 | O jato de alta pressão desmancha o entupimento por dentro do cano, e ao mesmo tempo o vácuo suga tudo pro tanque. Sem pá, sem enxada, e sem ninguém dentro do poço. | **Animação em corte:** o bico de hidrojato avança no cano e desmancha a obstrução; ao mesmo tempo a mangueira de vácuo puxa os resíduos poço acima até o tanque, que vai enchendo | "JATO DE ALTA PRESSÃO" · "VÁCUO" · "PESSOAS NO POÇO: 0" |
| 12 | Menos obra é menos entulho, menos caminhão rodando, menos trânsito parado, e menos esgoto vazando pro meio ambiente. | Montagem com contadores caindo para verde; o rio e a praia do início voltam limpos | "ENTULHO ↓ · CO₂ ↓ · TRÂNSITO ↓ · VAZAMENTO ↓" |
| 13 | Tudo com área isolada, equipe com equipamento de proteção completo, e técnico acompanhando em tempo real. | **Real:** a foto da equipe com correntes, cones, capacetes e a placa; o Davi aponta | "✓ ÁREA ISOLADA · ✓ EPI · ✓ ACOMPANHAMENTO" |
| 14 | Em Salvador, por exemplo, a NORTESUL inspeciona a rede de esgoto a serviço da Embasa. | **Real:** a placa "A serviço da Embasa" + o vídeo WA0083 na orla | "SALVADOR · BA" |
| 15 | Tecnologia no lugar do esforço braçal. Precisão no lugar do achismo. Isso é NORTESUL Hidrotecnologia. | O Davi fecha; o **logo com fundo transparente** monta com as duas faixas azuis "correndo" como água | Logo grande |
| 16 | Segue a NORTESUL pra ver o trabalho que acontece debaixo dos seus pés. | Cartão final: **logo com fundo transparente** + site **nortesultec.com.br** + comercial@nortesultec.com.br | — |

## A confirmar
- **Caminhão:** você disse "6 metros quadrados". Para tanque, o certo é **6 metros cúbicos** (6 mil litros), e assim está na narração. O tanque dividido entre água limpa e resíduo é o padrão desse tipo de caminhão. Não coloquei pressão nem vazão porque não achei a ficha do modelo; se tiver, eu ponho na tela.
- **CIPP:** está no vídeo, conforme você pediu.
- **Estados:** SP · RJ · BA · SC.
- Não inventei nenhum número (km, equipes, clientes).

## Fontes da pesquisa
- Caminhão combinado (hidrojato + vácuo, tanque bipartido, opera os dois sistemas ao mesmo tempo, de ramais de 100 mm a galerias com mais de 1.000 mm): fichas de fabricantes nacionais (Jet do Brasil, Tanques Alexandre, Eurovac).
- Registro: NORTE-SUL HIDROTECNOLOGIA E COMERCIO LTDA, CNPJ 38.980.710/0001-06, fundada em 02/07/1990, sede em Hortolândia (SP), atividade principal de serviços de esgoto.
- Site nortesultec.com.br, pelo resumo da busca: câmera periscópio, inspeção robotizada não invasiva, atuação integrada com a Metropolitana Ambiental em manutenção de drenagem e esgoto.
- SEMAE Mogi das Cruzes (fornecedor cadastrado), Portal da Transparência (consórcios de drenagem em SP), licença ambiental em Goiás (válida até 2030).
