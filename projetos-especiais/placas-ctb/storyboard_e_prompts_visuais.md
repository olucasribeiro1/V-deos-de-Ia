# Storyboard e prompts visuais: Placas R × A (CTB)

## Padrão visual (vale para todas as cenas)
- **Tela:** 1080×1920, vertical. Área segura para texto: x 60–1020.
  - **Legenda** (locução): no topo, y≈384, e embaixo, y≈1459, alternando.
  - **Textos de apoio:** chips em y≈600–720 e y≈1650–1750, para não colidir com a legenda.
- **Paleta:**

  | Uso | Cor |
  |---|---|
  | Regulamentação: vermelho | `#C8102E` |
  | Regulamentação: fundo | `#FFFFFF` |
  | Advertência: amarelo | `#FFC72C` |
  | Símbolos e orla da advertência | `#111111` |
  | Fundo das cenas | azul-noite `#0E1A2B`, com grade sutil |
  | Certo | `#3BE08A` |
  | Errado | `#FF5A5A` |

- **Placas:** vetoriais (SVG) desenhadas no código, sempre com o **código oficial** num selo ao lado ("R-1", "A-28"…). As proporções seguem o MBST:
  - regulamentação circular com orla vermelha e tarja diagonal a 45° quando é proibição;
  - advertência em quadrado rotacionado 45° com orla preta.
- **Veículos:** carro e moto em flat 2.5D, vistos de cima nas cenas de cruzamento e de lado nas cenas de pista.
- **Ritmo:**
  - um corte a cada 2–4 s, com a câmera sempre em leve movimento (push-in de 4–8%);
  - entrada das placas com "pop" (spring);
  - ✓ e ✗ com carimbo.
- **Tipografia:** Oswald 700 (títulos e legenda) e Roboto Condensed 700 (chips e HUD).

---

## Cenas

### C1 · Gancho (0:00–0:10)
- **Composição:** tela dividida na vertical.
  - À esquerda, um círculo de orla vermelha (placa "molde" de regulamentação) pulsando.
  - À direita, um losango amarelo (molde de advertência) balançando de leve.
  - No centro, um raio "VS".
  - Embaixo, ícones de carro e moto e o selo "PROVA DETRAN · CATEGORIA AB".
- **Placas:** molde R (círculo branco com orla vermelha e tarja) e molde A (losango amarelo com "!").
- **Prompt visual:** *Flat 2.5D vertical, split screen, left side a white circular traffic sign with thick red border and red diagonal bar, right side a yellow diamond warning sign with black border and black exclamation mark, dark navy background with subtle grid, bold Portuguese labels "VERMELHO = ORDEM" and "AMARELO = ALERTA", clean educational style, high contrast, mobile-first.*

### C2 · R-1 × R-2 (0:10–0:17)
- **Composição:** cruzamento em T visto de cima.
  - **Metade 1:** placa **R-1** na esquina e o carro descendo até a faixa de retenção, onde o velocímetro chega a **0** e aparece o carimbo "PAROU".
  - **Metade 2:** placa **R-2**. O carro reduz, dois "olhares" (setas) varrem a via, ninguém vem e o carro segue.
- **Prompt visual:** *Top-down flat illustration of a T intersection, a red octagonal STOP sign "PARE" (Brazilian R-1) on the corner, a small car stopped exactly at the white stop line with a speedometer reading 0; second panel with an inverted white triangle sign with red border (R-2 "Dê a preferência"), car slowing down and checking both sides.*

### C3 · R-6a × R-6c (0:17–0:25)
- **Composição:** calçada e meio-fio de lado.
  - Com a **R-6a** ("E" com tarja), o carro encosta, um boneco desce em 1 s e o carro sai. Aparece o ✓ "PARADA".
  - Com a **R-6c** ("E" com X vermelho), o carro começa a encostar e aparece o ✗ vermelho com a buzina de erro.
- **Textos:** "R-6a: PARAR ✓ ESTACIONAR ✗" e "R-6c: PARAR ✗ ESTACIONAR ✗".
- **Prompt visual:** *Side view of a city curb, Brazilian circular sign with red border, black letter "E" crossed by one red diagonal bar (R-6a), car briefly stopping while a passenger exits, green check; second sign with the "E" crossed by two red diagonals forming an X (R-6c), red cross mark.*

### C4 · R-19, R-7, R-37 (0:25–0:35)
- **Composição:** três "cartas" que entram em cascata e cada uma vira uma mini-cena.
  - **R-19 "60 km/h":** o velocímetro sobe e trava em 60, com o ponteiro tremendo.
  - **R-7:** dois carros na pista dupla, e o de trás desiste de ultrapassar (seta vermelha riscada).
  - **R-37:** a moto chega na entrada da via, a cancela de ✗ aparece e a moto volta.
- **Prompt visual:** *Three Brazilian regulatory signs cascading: circular "60 km/h" maximum speed sign (R-19), circular no-overtaking sign with two cars and red diagonal (R-7), circular sign with a motorcycle and red diagonal bar (R-37), each followed by a tiny animated scene, flat vector, white/red/black on navy.*

### C5 · A-18 × A-19 (0:35–0:42)
- **Composição:** pista em corte lateral, com uma lombada (A-18) e uma depressão (A-19).
  - A moto, com o piloto genérico de capacete, reduz **antes**, mostrando a "zona de frenagem" em verde.
  - Ela passa reta e a suspensão comprime.
- **Prompt visual:** *Side cross-section of a road with a speed bump and a dip, yellow diamond warning signs A-18 (bump profile) and A-19 (dip profile) on posts, motorcycle braking before the bump (green braking zone) and passing upright, flat 2.5D.*

### C6 · A-28 × A-29 (0:42–0:50)
- **Composição:**
  - Pista molhada, com reflexo azul e brilho. A placa **A-28** mostra o carro com as marcas de derrapagem em "S".
  - A moto chega na curva e aparece a barra "ADERÊNCIA" caindo do verde para o amarelo, com o aviso "NÃO FREIE INCLINADO".
  - Depois, a **A-29**: o carro da frente lança pedrinhas e a distância entre os veículos cresce (régua "MAIS DISTÂNCIA").
- **Prompt visual:** *Wet asphalt with reflections, yellow diamond sign A-28 (car with S-shaped skid marks), motorcycle in a curve with a grip meter dropping; then yellow diamond A-29 (car throwing small stones), gravel particles flying from the tyre of the car ahead, distance ruler increasing.*

### C7 · Curva, estreitamento e rotatória (0:50–1:00)
- **Composição:**
  1. A placa **A-1a** e uma curva fechada à esquerda vista de cima, com a trajetória dentro da faixa.
  2. A placa **A-21a** e a pista afunilando dos dois lados, com o carro centralizado na faixa.
  3. A placa **A-12** e uma rotatória de cima: o carro aguarda, um carro que já circula passa e o carro entra.
- **Prompt visual:** *Top-down roads: sharp left curve with Brazilian yellow sign A-1a (curved arrow), road narrowing on both sides with sign A-21a, roundabout with sign A-12 (circular arrows), small car yielding to a car already inside the roundabout, flat vector.*

### C8 · Mini-teste (1:00–1:14)
- **Composição:** cartão estilo prova (papel branco, cabeçalho "SIMULADO DETRAN").
  - A pergunta fica no topo, com as alternativas A e B em botões e um anel de contagem de 3 s.
  - A resposta certa acende em verde e a errada fica apagada.
  - **Q1** traz a ilustração da **R-1**. **Q2** traz a da **A-28** com uma moto.
- **Prompt visual:** *Exam card UI, white paper with header "SIMULADO DETRAN", multiple-choice buttons A and B, 3-second countdown ring, correct answer highlighted in green, illustration of the Brazilian sign referenced (R-1 octagon; A-28 yellow diamond).*

### C9 · Regra de ouro (1:14–1:17)
- **Composição:** os dois moldes lado a lado, com o selo "GUARDA ESSA" carimbado e o texto "VERMELHO = ORDEM · AMARELO = ALERTA".
- **Prompt visual:** *Final card, red-bordered circular sign and yellow diamond sign side by side, stamp "GUARDA ESSA", bold high-contrast text.*

---

## Biblioteca de placas no código (`video-engine/src/placas/signs.tsx`)
| Código | Nome oficial | Forma / cores | Símbolo desenhado |
|---|---|---|---|
| R-1 | Parada obrigatória | Octógono vermelho, orla branca | "PARE" branco |
| R-2 | Dê a preferência | Triângulo invertido, branco, orla vermelha | — |
| R-6a | Proibido estacionar | Círculo branco, orla vermelha, 1 tarja | "E" preto |
| R-6c | Proibido parar e estacionar | Círculo branco, orla vermelha, 2 tarjas em X | "E" preto |
| R-7 | Proibido ultrapassar | Círculo branco, orla vermelha, tarja | Dois carros vistos de trás |
| R-19 | Velocidade máxima permitida | Círculo branco, orla vermelha | "60" + "km/h" |
| R-37 | Proibido trânsito de motocicletas, motonetas e ciclomotores | Círculo branco, orla vermelha, tarja | Moto de perfil |
| A-1a | Curva acentuada à esquerda | Losango amarelo, orla preta | Seta em curva fechada |
| A-12 | Interseção em círculo | Losango amarelo | Três setas em círculo |
| A-18 | Saliência ou lombada | Losango amarelo | Perfil com elevação |
| A-19 | Depressão | Losango amarelo | Perfil com afundamento |
| A-21a | Estreitamento de pista ao centro | Losango amarelo | Duas linhas convergindo |
| A-28 | Pista escorregadia | Losango amarelo | Carro + marcas em "S" |
| A-29 | Projeção de cascalho | Losango amarelo | Carro + pedrinhas |
