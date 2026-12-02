# Prompt mestre: FPS tático por partidas no Roblox (VÉRTICE)

> Referências visuais: pasta `referencias/` (20 prints, numerados e nomeados pela tela que mostram).
> Estado atual do repositório: a Etapa 0 já foi **esboçada** (arquivos criados), mas **não verificada** no Studio. Veja `PROGRESS.md`.

## 1. Missão

Você vai construir, do zero e em etapas, um FPS tático multiplayer por partidas no Roblox, inspirado na estrutura de CS:GO e em shooters militares de Roblox por rodadas. Não é cópia de nenhum jogo: as mecânicas abaixo são o alvo, mas nomes, mapas, texturas, logos, ícones e identidade visual devem ser originais.

O jogador entra num lobby flutuante, escolhe lado, vota no próximo mapa, é teletransportado para o mapa da rodada (tudo na mesma experiência, um único place, sem trocar de servidor), joga uma partida de 15 minutos com armas, veículos, objetivos e killstreak, vê placar, ganha XP e volta ao lobby. Há progressão, missões, customização de armas, roupas, loja e perfil.

O dono do projeto joga no celular. Mobile-first é requisito, não extra.

Título de trabalho do jogo: **VÉRTICE** (constante em `Config.GameName`, fácil de trocar).

## 2. Regras inegociáveis

1. Sem emojis, em lugar nenhum: UI, código, comentários, commits, logs. Ícones são desenhados com primitivas de UI ou renderizados via ViewportFrame (seção 5).
2. Nada genérico. Siga o sistema de design da seção 5 à risca. Proibido usar a aparência padrão do Roblox (botões cinza arredondados, fonte Gotham/SourceSans, painéis brancos).
3. Gratuito. Não gaste Robux, não assine nada, não use API paga. Se um recurso pedir crédito ou pagamento, pare e pergunte.
4. Servidor é a autoridade. Dano, munição, cooldown, vida, XP, moeda, inventário e pontuação só existem no servidor. O cliente pede, o servidor decide. Valide todo argumento de remote (tipo, faixa, NaN, permissão, plausibilidade) e aplique rate limit. Nunca confie em valores vindos do cliente.
5. Luau estrito. `--!strict` em todo arquivo. Exatamente um Script de entrada no servidor e um LocalScript no cliente; todo o resto é ModuleScript. Bootstrap em duas fases (init para todos, depois start para todos). Nada de `_G`.
6. Rojo é a fonte da verdade do código. O que mora no Studio (mapas assados, modelos) fica em pastas marcadas para o Rojo não apagar.
7. Interface em português do Brasil, com todas as strings num módulo Locale. Código e identificadores em inglês.
8. Mobile-first: tudo testável por toque. Alvo de 60 fps em aparelho bom e 30 fps estável em aparelho fraco.
9. Não invente APIs. Se não tiver certeza de uma propriedade, serviço ou enum do Roblox, confirme com `execute_luau` no Studio ou na documentação oficial antes de escrever.
10. Cada etapa só termina quando: todos os critérios de aceite passam; playtest via MCP roda sem erro no console; houve captura de tela conferida; o commit foi feito; `PROGRESS.md` foi atualizado. Se algo falhar, corrija antes de avançar. Nunca declare sucesso sem evidência.
11. Trabalhe em entregas pequenas e verificáveis. Use lista de tarefas e marque conforme conclui.

O `CLAUDE.md` com estas regras resumidas já existe na raiz do repositório.

## 3. Ferramentas gratuitas e instalação (Etapa 0 usa isto)

Use duas pontes MCP com Studio, cada uma no que faz melhor.

| Ferramenta | Papel | Como ligar |
|---|---|---|
| Servidor MCP nativo do Roblox Studio | Playtest e verificação: `start_stop_play`, `get_console_output`, `screen_capture`, `user_mouse_input`, `user_keyboard_input`, `character_navigation`, `execute_luau`, `script_read`, `multi_edit`, `search_game_tree`, `inspect_instance`, `search_asset`, `insert_asset`, `save_place` | No Studio: Assistant, Manage MCP Servers, ligar «Enable Studio as MCP server»; em Assistant Settings, MCP Servers, Quick connect, ligar Claude Code. Se não aparecer, reinicie o Studio |
| BloxForge (MIT) | Orquestração: ferramentas `rokit_*`, `wally_*`, `rojo_*`, `project_reconcile_plan` e `project_reconcile_apply` | `npx -y @princeofscale/bloxforge@latest --install-plugin`, fechar e reabrir o Studio, depois `claude mcp add bloxforge -- npx -y @princeofscale/bloxforge@latest`, e conferir com `npx -y @princeofscale/bloxforge@latest verify` |
| Rokit | Gerenciador de versões das ferramentas | via BloxForge (`rokit_status`, `rokit_install`) |
| Rojo | Sincroniza arquivos com o Studio | `rokit add rojo-rbx/rojo`, plugin do Rojo no Studio (`rojo plugin install`), `rojo serve` |
| Wally | Pacotes (só se necessário) | `rokit add UpliftGames/wally` |
| Selene e StyLua | Lint e formatação | `rokit add Kampfkarren/selene` e `rokit add JohnnyMorganz/StyLua` |

Observações: o BloxForge não instala nada em silêncio; ele reporta o que falta. Siga as instruções que ele der e peça confirmação ao usuário antes de instalar algo no computador dele. Se alguma das duas pontes falhar, siga com a outra e avise. Se o plugin roblox-dev do Claude Code estiver disponível, use suas skills (roblox-architecture, roblox-security, roblox-datastores, roblox-performance, roblox-ui, luau-strict-typing, new-system) e o agente roblox-reviewer; se não estiver, aplique as mesmas práticas manualmente.

Perguntas permitidas ao usuário no início (no máximo estas, depois siga sozinho): sistema operacional; se o place já está criado e salvo na nuvem; se o nome VÉRTICE pode ser mantido; se a ponte BloxForge é a ferramenta que ele quis dizer.

## 4. Referência analisada (o que existe nos prints)

Trate esta seção como especificação de comportamento. Prints correspondentes em `referencias/`.

**Fluxo geral** (`04-votacao-mapa`, `06-lobby-escolha-lado`). Lobby flutuante sobre o mar, plataforma cinza com bordas de listra amarela e preta. No chão: anéis de teletransporte para Armas, Loja, Veículos e Esquadrão, e anéis coloridos para escolher lado (Azuis e Vermelhos), com contagem de jogadores em cada e aviso TIME CHEIO quando lotado. Se a partida já começou, o lobby mostra PARTIDA EM ANDAMENTO, o tempo restante e ESCOLHA UM LADO. Entre partidas há votação do próximo jogo (20 s): três cartões de mapa com imagem, nome, modo, regra e número de votos; o jogador vota tocando no cartão ou ficando num anel; barra de progresso azul e verde embaixo; texto FIQUE EM UM ANEL PARA JOGAR O PRÓXIMO JOGO.

**Partida** (`02`, `03`, `20`). Contagem inicial (7, 6, 5 ... 1) com o objetivo do time na tela: «AZUIS · PEGUE E SEGURE · A · B · C» ou «AZUIS · CONQUISTE A COLINA». Timer 15:00. Placar de pontos azul à esquerda e vermelho à direita, com barra entre eles. Indicador RODADA 1. Fim por pontuação-limite (300) ou tempo.

**Modos vistos**: Dominação (três pontos A, B, C; segurar pontos gera pontos para o time), Ponto Estratégico (um «morro» que muda de lugar a cada 2 a 3 minutos, com aviso MORRO MUDA EM 2:07), Mata-mata em equipe.

**HUD em partida (celular)** (`05`, `16`, `18`, `19`): menu do Roblox no canto superior esquerdo; botões laterais ARMAS e LOJA (e ESQUADRÃO no lobby); barra de XP com nível em losango no canto superior direito e «+1.716 NESTA RODADA»; feed de abates no canto superior direito (nome, ícone da arma, nome, cores por time, ícone de caveira quando o morto é o próprio jogador); marcadores de objetivo com letra em losango e distância em metros abaixo; distância sobre o nome de inimigos; munição «30 / ∞» (reserva infinita); hotbar de 5 slots (primária, secundária, lança-foguetes, marreta, granada) com o slot ativo em amarelo; barra de vida em 8 segmentos brancos abaixo da hotbar (interpretação: vida; confirme no playtest e documente); ATAQUE AÉREO embaixo à esquerda com 4 segmentos de carga (killstreak); joystick à esquerda; à direita botões de fogo (grande), mira (ADS), recarga, pular (chevron duplo) e agachar (chevron para baixo). Mira com cruz fina; ao usar luneta aparece anel preto com ponto vermelho.

**Morte** (`01`, `17`). Faixa com «Lançado por NOME», arma usada, «te deu 232 de dano» e «Você os atingiu por 159 · 562 de dano nesta vida». Câmera sobre o corpo, nome do assassino com distância, indicador ASSISTÊNCIA com o nome de quem ajudou, pontos do abate (caveira e 50), VOLTA EM 3, botões PEDIR REANIMAÇÃO (colega pode reviver) e REANIMAR JÁ com custo de 5 moedas.

**Fim de rodada** (`12`, `13`). Câmera aérea do mapa, barra de XP que enche com animação, linha «RODADA BÔNUS · RODADA JOGADA», nível atual e próximo, XP ganho. Placar completo por time: posição, nível, nome, K (abates), D (mortes), A (assistências), pontos; linha do jogador destacada; bots marcados com ícone de robô; título RODADA PERDIDA ou VENCEU A RODADA; NOVA RODADA EM 0:33.

**Menu (abas)**: KIT, MISSÕES, ROUPAS, VEÍCULOS, LOJA, PERFIL; moeda no canto; botão X laranja.

- KIT (`11`): seis slots (Primária, Secundária, Utilidade, Melee, Arremesso, Sequência) cada um com nível da arma.
- Tela da arma (`09`): modelo girando, linhas até pontos na arma ligando a cada acessório (cano, boca/silenciador, empunhadura, mira, carregador), nível da arma com «6 abates para NV 2» e SUBIR DE NÍVEL JÁ por moeda; camuflagem de fábrica.
- MISSÕES (`08`): Diárias (8, reinicia em horas) e Semanais (17, reinicia em dias); categorias Combate, Armas, Objetivos, Veículos, Feitos; cada missão com progresso, recompensa de XP e moeda e botão FIXAR (até 4 acompanhadas).
- ROUPAS (`15`): abas SEU, NÍVEL, PREMIUM, CAIXA DE ROUPAS; itens bloqueados por nível (6, 9, 12); botão EQUIPAR.
- VEÍCULOS (`14`): Humvee, Blindado, Tanque, Antiaéreo, Helicóptero, Heli Furtivo, Caça, Bombardeiro; os três últimos bloqueados; nível do veículo e XP para o próximo; PERSONALIZAR.
- LOJA (`07`): abas Destaques, Roupas, Armas, Caixas, Sucata + XP; pacotes com desconto e boosts de XP.
- PERFIL (`10`): nível e patente (Recruta I a V...), total da carreira (pontos, abates, K/D, vitórias), armas top, recordes (abates em uma vida, maior sequência, abates de veículos), modos mais jogados, emblemas, roupas.

**Curva de XP observada** (fórmula que bate com os valores vistos; deixe em Config): XP para o nível L = `30*L^2 + 200*L + 170` (nível 3: 1.040; 4: 1.450; 5: 1.920; 6: 2.450).

## 5. Sistema de design (obrigatório, não genérico)

Conceito: «industrial tático». Painéis de grafite translúcido, cantos retos (raio zero), faixas de alerta diagonais, tipografia condensada em caixa alta, um único acento quente. Parece interface de equipamento militar de campo, não app de celular.

Tokens (módulo `UI/Theme`, nenhuma cor ou tamanho solto nos controllers):

- Fundo de painel: `#12161B` com 0,35 de transparência; painel elevado `#1B2129`; linha divisória `#2C3540`.
- Acento: âmbar sinal `#F2A900`; acento de perigo: laranja `#FF5A1F` (botão fechar, alertas).
- Times: azul cobalto `#3B8BFF` e vermelho carmim `#E5484D`; texto principal `#F2F4F6`; texto secundário `#9AA5B1`; sucesso `#4ADE80`.
- Tipografia: família Oswald (condensada; confirme o enum no Studio) em caixa alta; títulos Bold, números Bold, apoio Medium. Números tabulares sempre que possível.
- Escala de espaçamento 4, 8, 12, 16, 24. Traço de 2 px no acento para estados ativos.
- Faixa de alerta sem imagem: um Frame com UIGradient rotacionado a 45 graus e ColorSequence de paradas duras alternando âmbar e grafite. Use como borda de painéis, cabeçalhos e telas de transição.
- Losango de nível e marcadores de objetivo: Frame quadrado rotacionado 45 graus com letra por cima (contra-rotacionada).
- Chevrons (pular, agachar, patente): dois Frames finos rotacionados.
- Ícones de arma: renderizar o próprio modelo da arma em ViewportFrame (fundo transparente, câmera ortográfica fixa, iluminação neutra), cacheado.
- Outros glifos (caveira, relógio, moeda): construir com primitivas em módulo `UI/Glyphs`. Deixe ponto de troca pronto para PNGs futuros.
- Movimento: TweenService com curvas Quint e Back curtas (120 a 220 ms). XP e pontos contam de forma animada. Acerto: hitmarker em X que estala e some em 150 ms. Abate: o ícone de caveira cresce e some. Troca de tela: faixa de alerta varre a tela em 250 ms.
- Escala: UIScale calculado pela altura da tela (referência 1080 de altura), IgnoreGuiInset, margens seguras para notch, botões de toque com no mínimo 56 pontos, UITextSizeConstraint em todo texto.
- Proibido: emojis, gradientes arco-íris, sombras difusas pesadas, cantos arredondados grandes, ícones de pacote genérico.

Estilo 3D (padrão Roblox, não realista): mundo em voxels de 1 stud, cores chapadas, materiais Plastic, SmoothPlastic, Concrete e Metal; `Lighting.Technology = ShadowMap` (não Future, por causa do celular); céu claro, Atmosphere leve, Bloom e ColorCorrection discretos. Personagens R6 com roupas e coletes montados por código a partir de blocos coloridos soldados ao corpo (receitas em tabela de dados), sem depender de assets pagos.

### 5b. Arte e design por código (100% gratuito)

A regra: nenhuma ferramenta paga, nenhum serviço de IA com crédito, nenhum gasto de Robux. Se algo pedir cartão, crédito ou Robux, descarte e use a alternativa feita por código. O jogo não depende de nenhuma imagem externa para funcionar.

1. **Armas, veículos e ícones.** Modelos montados por código a partir de blocos, com silhueta própria e reconhecível (receita em tabela de dados: corpo, cano, coronha, mira, carregador, cor e material). Ícones e «cartão de arma» usam ViewportFrame com o modelo 3D real, câmera fixa em três quartos, iluminação de duas fontes (principal fria, contraluz âmbar), rotação lenta no hover e cache. O cartão tem: fundo de grafite com leve degradê, borda da cor da raridade (comum cinza, incomum verde, rara azul, épica roxa, lendária âmbar), nome em Oswald Bold, classe em texto pequeno, três barras segmentadas de dano, cadência e alcance, selo de nível e, se bloqueada, véu escuro com cadeado desenhado e o requisito.
2. **Loja com cara de loja.** Banner principal com faixa de desconto em ângulo, contagem regressiva, etiqueta «NOVO», grade de cartões com preço em moeda do jogo, confirmação de compra em modal, animação de abertura de caixa (sacudir, rachar, revelar item com brilho da raridade), rolagem com inércia, abas com indicador deslizante. Banners compostos com formas, gradientes, listras e as silhuetas 3D das armas e veículos.
3. **Imagens externas são opcionais.** Ponto de troca em `src/shared/AssetIds.luau`, usando ImageLabel com SliceCenter. Sem imagem, vale a versão desenhada por código.

Barra de qualidade: cada tela passa por captura de tela comparada com as referências; se estiver genérica, borrada ou com cara de template, refaça antes de seguir.

## 6. Arquitetura técnica

**Estrutura de pastas (Rojo):** `src/shared` (Types, Config, Locale, Util, WeaponDefs, VehicleDefs, MissionDefs), `src/server/Systems` (um módulo por sistema), `src/client/Controllers`, `src/server/MapBuilders` (código gerador de mapas), `tools/`. Remotes criados pelo servidor numa pasta só, a partir de uma lista tipada; middleware único de validação e rate limit.

**Ciclo de partida** (MatchService, máquina de estados, ciclo contínuo): Lobby (sempre aberto) → Vote (20 s) → Loading → Briefing (7 s) → Live (15:00) → Results (35 s) → Lobby e nova votação. Mínimo de 2 jogadores; com bots (Etapa 12) o mínimo é 1. Quem entra no meio vê «PARTIDA EM ANDAMENTO» e pode escolher um lado se houver vaga; balanceamento automático; time cheio em 12 por lado (Config).

**Teletransporte e mapas na mesma experiência.** Lobby fixo a grande altitude em coordenadas reservadas. Mapas em `ServerStorage/Maps`; o MapService clona o mapa escolhido para `Workspace/CurrentMap` numa área reservada, mede o Bounds, move jogadores com PivotTo atrás de uma tela de transição, e na volta descarta o mapa. StreamingEnabled ligado com ModelStreamingBehavior melhorado; objetivos e spawns persistentes.

**Contrato de mapa:** `Spawns/Blue` e `Spawns/Red` (pelo menos 10 por time), `Objectives/A, B, C` (raio por atributo), `Hill/H1..H5`, `VehiclePads/Ground` e `VehiclePads/Air` por time, `Bounds`, `KillZone` e atributos `Name`, `Modes`, `PreviewCFrame`. Um MapValidator roda em edição e em runtime e recusa mapa que quebre o contrato.

**Geração dos mapas.** Mapas como código em `src/server/MapBuilders` (funções determinísticas). Rode os builders em modo de edição via `execute_luau` para assar em `ServerStorage/Maps` e salve com `save_place`. `Maps` marcado com `$ignoreUnknownInstances` no Rojo.

**Registro de tiro (hitscan com compensação de lag):**

1. Cliente: prevê localmente (flash, rastro, recuo, munição) e envia `{shotId, slot, origem, direção da câmera, tempo do servidor estimado}`.
2. Servidor: valida vivo, slot equipado, cadência (balde de fichas com 10% de tolerância), munição do servidor, origem a no máximo 6 studs da cabeça conhecida, direção unitária.
3. Dispersão e recuo: padrão determinístico a partir de semente enviada pelo servidor ao equipar e do índice do tiro. A dispersão depende de estado que o servidor mede (velocidade, agachado, ADS, tiros seguidos).
4. Rebobinar: 1 s de histórico das caixas (cabeça, tronco, braços, pernas) por jogador a cada Heartbeat; rebobina até `min(latência estimada, 0,25 s)`.
5. Teste: raycast no mundo para oclusão e interseção raio contra caixa orientada (matemática pura) nas caixas rebobinadas; vence o acerto mais próximo. Zonas: cabeça 2,0x, tronco 1,0x, membros 0,75x (por arma).
6. Dano só do servidor a partir de WeaponDefs (queda por distância). Registra assistência (dano nos últimos 8 s), confirma acerto e feed.
7. Efeitos para outros via UnreliableRemoteEvent. Projéteis (foguete, granada) simulados no servidor com raycast por passo.

**Segurança:** validação tipo, faixa, permissão, plausibilidade em todo remote; rate limit por jogador e por remote; nunca InvokeClient; remotes de QA só no Studio e com lista de UserIds; stats, preços e recompensas só no servidor.

**Dados:** perfil por jogador com bloqueio de sessão, autosave, BindToClose, versão de esquema e migração. Use ProfileStore se existir no Wally (confira o nome no registro); senão implemente DataStore com tentativas e bloqueio de sessão.

## 7. Armas iniciais (valores base em WeaponDefs, vida = 100)

| Arma | Classe | Dano | Cadência (rpm) | Carregador | Recarga | Cabeça | Observação |
|---|---|---|---|---|---|---|---|
| Fuzil K-4 | Primária | 26 | 650 | 30 | 2,2 s | 2,0x | automático, médio alcance |
| SMG Vespa | Primária | 19 | 850 | 30 | 1,8 s | 1,75x | curto alcance, mira rápida |
| Sniper Cobra | Primária | 110 | 48 | 5 | 3,2 s | 2,5x | ferrolho, luneta com anel e ponto vermelho |
| LMG Bisão | Primária | 22 | 700 | 100 | 5,0 s | 1,8x | lento para mirar |
| Pistola Ágil | Secundária | 22 | 400 (semi) | 15 | 1,4 s | 2,0x | troca rápida |
| Lança-foguetes Trovão | Utilidade | 150 direto | 1 tiro | 1 (2 de reserva) | 4,0 s | n/a | projétil 120 studs/s, explosão raio 14 |
| Marreta | Melee | 55 | 75 | n/a | n/a | costas 2x | alcance 6 studs |
| Granada | Arremesso | 120 no centro | 1 | 2 | n/a | n/a | pavio 2,5 s, raio 16 |

Reserva infinita nas armas de fogo comuns («30 / ∞»); munição limitada em lança-foguetes e granadas.

## 8. Etapas

Execute na ordem. Antes de cada uma, escreva em `PROGRESS.md` o plano curto; depois, o resultado e as decisões tomadas. As Etapas 2, 7, 10 e 11 incluem produzir a arte conforme a seção 5b (kit de interface na 2, cartões de arma na 7, caixas e loja na 10, telas finais na 11).

### Etapa 0. Preparação e ferramentas
- Entregáveis: ferramentas da seção 3 instaladas e verificadas; repositório Git; `default.project.json`; `rokit.toml`; `selene.toml`; `stylua.toml`; `CLAUDE.md`; `PROGRESS.md`; esqueleto de pastas da seção 6; um Script e um LocalScript de entrada com bootstrap em duas fases.
- Aceite: `rojo serve` conectado ao Studio; `start_stop_play` roda sem erro; `get_console_output` mostra a linha de boot do servidor e do cliente; `selene` e `stylua --check` passam.
- **Já feito na nuvem:** todos os arquivos acima foram criados. Falta: instalar ferramentas (`rokit install` vai preencher o `rokit.toml`), conectar Rojo e verificar no Studio.

### Etapa 1. Fundações
- Entregáveis: Types, Config, Locale, Signal, Net (remotes tipados com middleware de validação e rate limit), Logger, PlayerData (perfil, sessão, esquema versionado), remotes de QA protegidos (dar moeda, forçar fase, teleportar) que só existem no Studio.
- Aceite: dois jogadores simulados (Test, Clients and Servers) salvam e carregam dados; remote com argumento inválido é descartado sem erro; teste de rate limit comprova o bloqueio.

### Etapa 2. Kit de interface e identidade visual
- Entregáveis: UI/Theme, UI/Glyphs, componentes (Painel, Botão, Cabeçalho com faixa de alerta, Barra segmentada, Barra de XP, Losango, Contador animado, Cartão, Aba, Modal, Toast), escala responsiva, fábrica de ícones por ViewportFrame, tela UIGallery só no Studio.
- Aceite: capturas da galeria em três proporções (celular 20:9, tablet, PC 16:9) sem corte nem sobreposição; zero emoji; fonte e cores só pelo tema; o dono aprova o visual antes de seguir.

### Etapa 3. Lobby e ciclo de partida
- Entregáveis: lobby flutuante (por código), anéis de Armas, Loja, Veículos, Esquadrão, anéis de lado com contagem e TIME CHEIO, votação com 3 cartões e barra, MatchService com todos os estados, telas de transição, contagem de briefing, entrada no meio da partida, balanceamento.
- Aceite: ciclo completo roda sozinho três vezes seguidas sem erro; entrar e sair no meio não quebra o estado; captura de cada tela comparada com a seção 4.

### Etapa 4. Mapas e teletransporte
- Entregáveis: MapService, contrato e MapValidator, três mapas originais gerados por código: (1) distrito urbano com prédios de vários andares e rua central para Dominação; (2) base militar com hangar, torre de rádio, pista e rampas para Dominação com veículos; (3) ilha com enseada, ponte e colinas para Ponto Estratégico. Spawns seguros, kill zone, pré-visualização para o cartão de votação.
- Aceite: cada mapa passa no validador; teletransporte ida e volta com 6 jogadores simulados; nenhum jogador nasce preso ou fora em 50 respawns; memória do cliente estável após 5 ciclos.

### Etapa 5. Personagem, câmera e movimento
- Entregáveis: R6 com receitas de roupa por código, primeira pessoa com viewmodel (balanço, bobbing, mola de recuo), andar, correr, agachar, pular; vida em 8 segmentos com regeneração; controles de toque completos, teclado e mouse, gamepad.
- Aceite: no celular simulado e no PC, todos os botões respondem; multi-toque funciona; nenhum botão sob o polegar na área de olhar; layout conforme seção 4.

### Etapa 6. Núcleo de combate
- Entregáveis: sistema de armas com registro de tiro da seção 6; cruz dinâmica; luneta; hitmarker; número de dano; rastro; partículas por material; flash; som; recarga; munição; troca pela hotbar; feed de abates; tela de morte completa; pontos por abate e assistência.
- Aceite: bala sai onde a cruz aponta parado; cruz abre ao correr; ADS reduz dispersão; bot parado cai com o número esperado de tiros; headshot aplica multiplicador; parede bloqueia; com 150 ms de latência simulada o acerto em movimento registra; dois clientes veem o mesmo rastro; spam de remote bloqueado.

### Etapa 7. Arsenal completo e customização
- Entregáveis: todas as armas da seção 7; foguete e granada no servidor; níveis de arma; acessórios que alteram estatísticas de verdade; camuflagens; ícones por ViewportFrame.
- Aceite: cada acessório altera o número esperado e isso reflete no jogo; subir nível por abates e por moeda funciona e persiste.

### Etapa 8. Modos de jogo
- Entregáveis: Dominação (captura proporcional, disputado trava, 0,5 ponto/s por ponto, limite 300), Ponto Estratégico (morro rotativo a cada 150 s), Mata-mata em equipe (limite 75), marcadores com distância, placar final, tela de fim de rodada.
- Aceite: simulação acelerada de cada modo termina por limite e por tempo; empate com desempate definido; placar bate com os eventos.

### Etapa 9. Veículos
- Entregáveis: framework (assentos, armas por assento, dano, destruição, respawn, autoridade de rede do motorista com validação). Terrestres: Humvee, Blindado, Tanque, Antiaéreo. Aéreos: Helicóptero, Heli Furtivo, Caça, Bombardeiro (três últimos bloqueados). Pontos de veículo por time com menu.
- Aceite: cada veículo anda, sobe, atira e é destruído; entrar e sair no celular; dano coerente; nada preso ou caindo pelo mapa; 3 veículos simultâneos mantêm 30 fps.

### Etapa 10. Progressão, missões, economia e killstreak
- Entregáveis: XP e níveis pela fórmula; patentes; missões diárias e semanais, fixar até 4; moeda e sucata; Ataque Aéreo (4 segmentos, marcação, bombardeio com aviso); caixas com animação; loja como registro de dados (sem produto de Robux ativo; fluxo pronto, desligado por Config).
- Aceite: XP, nível e recompensas persistem; missão avança com eventos reais do servidor; nenhuma recompensa sem verificação no servidor.

### Etapa 11. Menus completos e HUD final
- Entregáveis: abas KIT, MISSÕES, ROUPAS, VEÍCULOS, LOJA, PERFIL como na seção 4, tela da arma com linhas, perfil, HUD final, fim de rodada, transições.
- Aceite: captura de cada tela em celular e PC; navegação toda por toque; sem texto cortado; sem emoji; estados vazio, bloqueado e erro desenhados.

### Etapa 12. Bots de preenchimento
- Entregáveis: bots (PathfindingService, objetivos, tiro com erro humano, pausa ao recarregar) que completam times, com ícone de robô no placar; saem quando humanos entram.
- Aceite: 1 humano e 11 bots por lado completam um ciclo; bots não ficam presos; CPU aceitável (MicroProfiler).

### Etapa 13. Polimento, desempenho, áudio e revisão final
- Entregáveis: áudio só da biblioteca oficial (`search_asset`; sem licença clara, pontos de troca em AudioConfig); piscina de objetos; remotes não confiáveis para efeitos; revisão com roblox-reviewer; checklist de publicação.
- Aceite: 30 minutos contínuos sem vazamento nem aumento de latência; revisão sem pendência crítica; relatório final.

## 9. Como trabalhar a cada etapa (loop obrigatório)

Planejar em poucas linhas, implementar em módulos pequenos, deixar o Rojo sincronizar, rodar `start_stop_play`, ler `get_console_output`, tirar `screen_capture`, comparar com a descrição, simular entrada com `user_mouse_input`, `user_keyboard_input` e `character_navigation`, corrigir, rodar lint e formatação, commit com mensagem clara, atualizar `PROGRESS.md`. Ao concluir cada etapa, pare e mostre ao usuário: resumo de duas frases, capturas e o que vem a seguir. Só continue quando ele disser para seguir (ou se ele tiver pedido fluxo contínuo).

## 10. Entrega final

Repositório limpo, `README.md` com como rodar, `PROGRESS.md` completo, lista de pendências, instruções de publicação, e `DESIGN.md` com tokens, componentes e regras visuais.
