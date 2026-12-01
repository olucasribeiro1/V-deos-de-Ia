# NORTESUL: "A cidade escondida" (roteiro v3)

**Projeto especial:** vídeo institucional da **NORTESUL Hidrotecnologia e Comércio LTDA**, separado da série. Mesmo formato do vídeo da Crise Hídrica:
- vertical 1080×1920;
- o Davi como apresentador, com crachá NORTESUL e boca sincronizada;
- voz Will, num tom confiante e calmo.

Mistura **filmagem real** (as que você mandou) com **animação** (corte da rua, dentro do cano, métodos que não temos filmados).

**Mensagem:** a NORTESUL é uma empresa de **tecnologia**:
- inspeciona e recupera a rede de esgoto **sem quebrar a rua**;
- **sem trabalho braçal pesado** e **sem gente descendo no poço**;
- **com menos impacto ambiental**.

**Duração:** narração v3 com **1:37** (pausas encurtadas no próprio áudio, sem regerar; antes 1:47) (voz Will, um pouco mais rápida: speed 1.17 · stability 0.40 · style 0.35), mais o selo final ≈ **1:42**. Foco nos **métodos e na tecnologia**, sem a parte de história da empresa. Cortes de 1,3 a 2,5 s.

## Logo e crachá
- **Logo oficial do vídeo:** o **selo redondo original**, com fundo branco e aro dourado (`logo/nortesul-logo-circular.png`). Só a área de fora do círculo fica transparente, e o ícone da lente da captura de tela sai.
- **Crachá do Davi:** o texto "NorteSul" sai e entra o **selo redondo**. O crachá faz parte do boneco, então aparece em todas as cenas.
- **Final:** o selo redondo grande, entrando com brilho no aro dourado.

## Sistema 2D ↔ real
- **Regra:** quando a narração fala de um método que tem filmagem (câmera periscópio e robô), **a imagem é o vídeo real**. A animação entra só como transição ou para métodos sem filmagem (cano inflável e caminhão combinado, até chegar material real).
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
| 1 | Embaixo de cada rua tem quilômetros de cano que ninguém vê. Quando um deles entope ou racha, o esgoto vai parar no rio, na praia... e na sua casa. | **Animação:** a rua da orla vira um corte em raio X e mostra a rede de esgoto por baixo; uma trinca começa a vazar e uma mancha escura corre até o mar | "REDE DE ESGOTO: INVISÍVEL" |
| 2 | Oi, eu sou o Davi. Hoje eu vou te mostrar como a Nortesul cuida dessa cidade escondida, com tecnologia, e sem quebrar a rua. | Davi apresentador (crachá NORTESUL) ao lado de um poço de visita; o selo NORTESUL entra | Logo NORTESUL |
| 3 | Antigamente, pra saber o que tinha dentro do cano, alguém tinha que descer no poço. Espaço apertado, pouco ar, gás tóxico. Perigoso. | **Animação:** um trabalhador descendo a escada num poço escuro, com alerta de gás piscando | "PESSOAS NO POÇO: 1" vermelho · "⚠ ESPAÇO CONFINADO" |
| 4 | Hoje, quem desce é a câmera. A câmera periscópio entra no poço presa num bastão de carbono, com zoom e luz de LED, e enxerga o cano sem ninguém entrar. | **Vídeo real o tempo todo:** WA0083 e WA0081 (a haste com a câmera vermelha descendo no poço, gramado e pátio), intercalados com a foto do técnico segurando a câmera e a foto da maleta. O Davi 2D entra **por cima do vídeo real**, ao lado do poço, apontando a câmera; setas e círculos marcam o bastão, o zoom e o LED | "PESSOAS NO POÇO: 0" verde · "CÂMERA PERISCÓPIO · ZOOM + LED" |
| 5 | Quando precisa ir mais longe, entra o robô. Ele percorre a tubulação filmando tudo, e marca na tela a profundidade, a distância e a inclinação. | **Vídeo real o tempo todo:** WA0029, a câmera robô dentro do tubo com o laser vermelho e a telemetria real na tela (só um flash de 0,5 s de animação do robô entrando, para fazer a transição). Moldura de visor/tablet; o Davi 2D aparece no canto apontando a profundidade, a distância e a inclinação | Telemetria: "PROF. 1,20 m · DIST. 14 m · INCL. −3°" · "PVC 500 mm" |
| 6 | Trinca, raiz, gordura, cano deslocado: cada defeito fica registrado no lugar exato, direto no tablet da equipe. | **Real:** o vídeo WA0029 continua, com os defeitos marcados por cima (círculos e etiquetas), e corta para a equipe com tablets (WA0081) | Etiquetas "TRINCA · RAIZ · GORDURA · DESLOCAMENTO" com metragem |
| 7 | E se o cano estiver danificado? Em vez de abrir uma vala na rua inteira, dá pra fazer um cano novo por dentro do velho. | Comparativo animado em tela dividida: **esquerda**, rua quebrada com retroescavadeira, entulho e trânsito parado; **direita**, rua intacta | "VALA ✗" vs "SEM VALA ✓" |
| 8 | Uma manga flexível com resina é inflada com ar dentro da tubulação, cola na parede e endurece. Pronto: cano novo, sem quebrar o asfalto. | **Animação em corte (CIPP):** a manga se desenrola e infla por dentro do cano velho trincado, endurece (brilho de cura) e as trincas somem | "CIPP · CANO NOVO DENTRO DO VELHO" · "RUA QUEBRADA: 0 m²" |
| 9 | Pra entupimento, entra o caminhão combinado de desobstrução. Ele carrega seis metros cúbicos, divididos entre água limpa e resíduo. | **Animação:** o caminhão combinado chega na rua e o tanque vira raio X, mostrando os dois compartimentos (água limpa azul, resíduo marrom). O Davi aponta | "CAMINHÃO COMBINADO · 6 m³" · "ÁGUA LIMPA \| RESÍDUO" |
| 10 | O jato de alta pressão desmancha o entupimento por dentro do cano, e ao mesmo tempo o vácuo suga tudo pro tanque. Sem pá, sem enxada, e sem ninguém dentro do poço. | **Animação em corte:** o bico de hidrojato avança no cano e desmancha a obstrução; ao mesmo tempo a mangueira de vácuo puxa os resíduos poço acima até o tanque, que vai enchendo | "JATO DE ALTA PRESSÃO" · "VÁCUO" · "PESSOAS NO POÇO: 0" |
| 11 | Menos obra é menos entulho, menos caminhão rodando, menos trânsito parado, e menos esgoto vazando pro meio ambiente. | Montagem com contadores caindo para verde; o rio e a praia do início voltam limpos | "ENTULHO ↓ · CO₂ ↓ · TRÂNSITO ↓ · VAZAMENTO ↓" |
| 12 | Tudo com área isolada, equipe com equipamento de proteção completo, e técnico acompanhando em tempo real. | **Real:** a foto da equipe com correntes, cones, capacetes e a placa; o Davi aponta; entra a placa "A serviço da Embasa" (Salvador) | "✓ ÁREA ISOLADA · ✓ EPI · ✓ ACOMPANHAMENTO" |
| 13 | Tecnologia no lugar do esforço braçal. Precisão no lugar do achismo. Isso é Nortesul Hidrotecnologia. | O Davi fecha; o **selo redondo NORTESUL (branco e dourado)** entra com um brilho correndo no aro | Logo grande |
| 14 | Segue a Nortesul pra ver o trabalho que acontece debaixo dos seus pés. | Cartão final: **selo redondo NORTESUL** + site **nortesultec.com.br** + comercial@nortesultec.com.br | — |

## A confirmar
- **Caminhão:** você disse "6 metros quadrados". Para tanque, o certo é **6 metros cúbicos** (6 mil litros), e assim está na narração. O tanque dividido entre água limpa e resíduo é o padrão desse tipo de caminhão. Não coloquei pressão nem vazão porque não achei a ficha do modelo; se tiver, eu ponho na tela.
- **CIPP:** está no vídeo, conforme você pediu.
- Não inventei nenhum número (km, equipes, clientes).

## Fontes da pesquisa
- Caminhão combinado (hidrojato + vácuo, tanque bipartido, opera os dois sistemas ao mesmo tempo, de ramais de 100 mm a galerias com mais de 1.000 mm): fichas de fabricantes nacionais (Jet do Brasil, Tanques Alexandre, Eurovac).
- Registro: NORTE-SUL HIDROTECNOLOGIA E COMERCIO LTDA, CNPJ 38.980.710/0001-06, fundada em 02/07/1990, sede em Hortolândia (SP), atividade principal de serviços de esgoto.
- Site nortesultec.com.br, pelo resumo da busca: câmera periscópio, inspeção robotizada não invasiva, atuação integrada com a Metropolitana Ambiental em manutenção de drenagem e esgoto.
- SEMAE Mogi das Cruzes (fornecedor cadastrado), Portal da Transparência (consórcios de drenagem em SP), licença ambiental em Goiás (válida até 2030).
