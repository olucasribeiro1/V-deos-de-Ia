# -*- coding: utf-8 -*-
"""Conteúdo teórico da apostila Detran-BA (prova teórica da 1ª habilitação).

Cada matéria é uma lista de blocos: ("h", título), ("p", parágrafo),
("ul", [itens]), ("tab", [linhas]) e ("dica", texto).
"""

LEGISLACAO = [
    ("h", "1. Sistema Nacional de Trânsito (SNT)"),
    ("p", "O Código de Trânsito Brasileiro (CTB) é a <b>Lei nº 9.503/1997</b>, atualizada por leis "
          "como a 13.281/2016 e a 14.071/2020. Os órgãos do SNT são divididos em normativos/consultivos "
          "e executivos."),
    ("ul", [
        "<b>CONTRAN</b> – Conselho Nacional de Trânsito: órgão máximo normativo e coordenador do SNT. Edita as Resoluções.",
        "<b>CETRAN</b> – Conselho Estadual de Trânsito (na Bahia, o CETRAN-BA). Julga recursos em 2ª instância. No DF: CONTRANDIFE.",
        "<b>SENATRAN</b> – Secretaria Nacional de Trânsito: órgão máximo executivo da União.",
        "<b>DETRAN</b> – órgão executivo de trânsito do Estado (DETRAN-BA): habilitação, registro e licenciamento de veículos.",
        "<b>Órgãos municipais</b> (ex.: Transalvador, em Salvador): fiscalizam estacionamento, parada, circulação urbana.",
        "<b>Órgãos rodoviários</b>: DNIT (rodovias federais), DER/SEINFRA (estaduais). <b>PRF</b> policia as rodovias federais.",
        "<b>JARI</b> – Junta Administrativa de Recursos de Infrações: julga recursos em 1ª instância.",
    ]),
    ("h", "2. Habilitação: requisitos, categorias e documentos"),
    ("ul", [
        "Requisitos para a 1ª habilitação: ser <b>penalmente imputável (18 anos)</b>, saber ler e escrever, ter documento de identidade e CPF.",
        "Etapas: exame de aptidão física e mental, avaliação psicológica, exame teórico (legislação) e exame prático de direção.",
        "Aprovado, o candidato recebe a <b>Permissão para Dirigir (PPD)</b>, válida por <b>1 ano</b>. Ao final, recebe a CNH definitiva "
        "se não cometer infração <b>grave ou gravíssima</b> nem for <b>reincidente em infração média</b>.",
        "Validade do exame médico (Lei 14.071/2020): <b>10 anos</b> até 49 anos; <b>5 anos</b> de 50 a 69 anos; <b>3 anos</b> a partir de 70 anos.",
        "A CNH e o CRLV podem ser apresentados em meio <b>digital</b> (app Carteira Digital de Trânsito).",
    ]),
    ("tab", [
        ["Categoria", "Veículos", "Exigência"],
        ["ACC", "Ciclomotor (até 50 cc / 50 km/h)", "Mínimo 18 anos"],
        ["A", "Motocicleta, motoneta, triciclo (2 ou 3 rodas)", "Mínimo 18 anos"],
        ["B", "Até 3.500 kg e até 8 lugares além do motorista", "Mínimo 18 anos"],
        ["C", "Carga acima de 3.500 kg", "Estar habilitado na B há 1 ano"],
        ["D", "Passageiros, mais de 8 lugares além do motorista", "21 anos; B há 2 anos ou C há 1 ano"],
        ["E", "Combinação com unidade acoplada > 6.000 kg, articulados", "21 anos; C há 1 ano"],
    ]),
    ("dica", "Para C, D e E o condutor não pode ter cometido infração gravíssima nem ser reincidente em média nos últimos 12 meses (D e E também exigem curso especializado para transporte coletivo/escolar)."),
    ("h", "3. Infrações, pontos e valores das multas"),
    ("tab", [
        ["Natureza", "Pontos", "Multa (R$)"],
        ["Leve", "3", "88,38"],
        ["Média", "4", "130,16"],
        ["Grave", "5", "195,23"],
        ["Gravíssima", "7", "293,47 (pode ter fator multiplicador x2, x3, x5, x10, x60)"],
    ]),
    ("p", "<b>Suspensão por pontos (Lei 14.071/2020) – somatório em 12 meses:</b>"),
    ("ul", [
        "<b>20 pontos</b> se houver 2 ou mais infrações gravíssimas;",
        "<b>30 pontos</b> se houver 1 infração gravíssima;",
        "<b>40 pontos</b> se não houver infração gravíssima;",
        "Condutor que exerce atividade remunerada (EAR): 40 pontos, independentemente da natureza.",
        "Prazo da suspensão: <b>6 meses a 1 ano</b>; na reincidência em 12 meses, <b>8 meses a 2 anos</b>. Exige curso de reciclagem.",
    ]),
    ("p", "<b>Penalidades (art. 256):</b> advertência por escrito, multa, suspensão do direito de dirigir, cassação da CNH, "
          "cassação da PPD e frequência obrigatória em curso de reciclagem. <b>Medidas administrativas (art. 269):</b> retenção "
          "e remoção do veículo, recolhimento da CNH/PPD e do CRLV, transbordo de excesso de carga, teste de alcoolemia, entre outras. "
          "Não confunda: <b>penalidade</b> é imposta pela autoridade de trânsito; <b>medida administrativa</b> é aplicada pelo agente na hora."),
    ("p", "<b>Cassação da CNH:</b> dirigir com o direito suspenso, reincidência em certas infrações em 12 meses ou condenação por "
          "crime de trânsito. O cassado só pode requerer nova habilitação após <b>2 anos</b>, refazendo todos os exames."),
    ("h", "4. Infrações mais cobradas na prova"),
    ("tab", [
        ["Conduta", "Natureza / observação"],
        ["Dirigir sob influência de álcool (qualquer quantidade) – art. 165", "Gravíssima x10, suspensão 12 meses, recolhimento da CNH, retenção do veículo"],
        ["Recusar o bafômetro – art. 165-A", "Mesmas penas do art. 165"],
        ["Dirigir sem possuir CNH/PPD", "Gravíssima x3, retenção do veículo"],
        ["Entregar/permitir veículo a pessoa não habilitada", "Gravíssima"],
        ["Avançar o sinal vermelho", "Gravíssima"],
        ["Segurar ou manusear celular dirigindo", "Gravíssima"],
        ["Usar fone ou falar ao celular (sem manusear)", "Média"],
        ["Não usar cinto de segurança (condutor ou passageiro)", "Grave"],
        ["Moto sem capacete (condutor ou passageiro)", "Gravíssima + suspensão"],
        ["Velocidade até 20% acima da máxima", "Média"],
        ["Velocidade de 20% a 50% acima", "Grave"],
        ["Velocidade mais de 50% acima", "Gravíssima x3 + suspensão"],
        ["Ultrapassar pelo acostamento", "Gravíssima x5"],
        ["Ultrapassar em local proibido (faixa contínua, curva, ponte)", "Gravíssima x5"],
        ["Disputar corrida (racha)", "Gravíssima x10 + suspensão; também é crime"],
        ["Estacionar em vaga de idoso/PCD sem credencial", "Gravíssima"],
        ["Estacionar em fila dupla", "Grave"],
        ["Estacionar afastado da guia de 50 cm a 1 m / mais de 1 m", "Leve / Grave"],
        ["Deixar de dar seta (indicar manobra)", "Grave"],
        ["Ultrapassar ciclista sem guardar 1,50 m", "Média"],
        ["Jogar objetos ou lixo pela janela", "Média"],
        ["Usar buzina entre 22h e 6h ou de forma prolongada", "Leve"],
        ["Transportar criança menor de 10 anos em moto", "Gravíssima + suspensão"],
    ]),
    ("h", "5. Velocidades máximas (art. 61)"),
    ("p", "Quando não houver placa, valem os limites abaixo. A <b>velocidade mínima</b> é a <b>metade</b> da máxima permitida."),
    ("tab", [
        ["Via", "Velocidade máxima"],
        ["Urbana de trânsito rápido", "80 km/h"],
        ["Urbana arterial", "60 km/h"],
        ["Urbana coletora", "40 km/h"],
        ["Urbana local", "30 km/h"],
        ["Rodovia pista dupla", "110 km/h (automóveis, camionetas, motos); 90 km/h demais"],
        ["Rodovia pista simples", "100 km/h (automóveis, camionetas, motos); 90 km/h demais"],
        ["Estrada (via rural não pavimentada)", "60 km/h"],
    ]),
    ("h", "6. Normas gerais de circulação e conduta"),
    ("ul", [
        "Circulação pelo <b>lado direito</b> da via; ultrapassagem sempre pela <b>esquerda</b>.",
        "<b>Preferência em cruzamento não sinalizado (art. 29):</b> 1) quem está na rodovia; 2) na rotatória, quem já está circulando nela; "
        "3) nos demais casos, quem vem pela <b>direita</b> do condutor.",
        "Veículos de emergência (ambulância, bombeiros, polícia) têm prioridade de passagem quando estiverem com "
        "<b>sirene e luz vermelha intermitente</b> ligadas. Os demais devem deixar livre a faixa da esquerda, indo para a direita.",
        "Proibido ultrapassar: em curvas e aclives sem visibilidade, nas faixas de pedestres, em pontes, viadutos e túneis "
        "(salvo sinalização permitindo), nas interseções e onde houver faixa contínua.",
        "Quem vai ser ultrapassado deve manter-se na faixa e <b>não acelerar</b>.",
        "Pedestre tem preferência na faixa e ao concluir a travessia, mesmo com o sinal aberto ao veículo.",
        "Os veículos maiores são responsáveis pela segurança dos menores; os motorizados, pelos não motorizados; e todos, pelos pedestres.",
        "<b>Farol baixo</b> obrigatório: à noite; em túneis; sob chuva, neblina ou cerração; e de dia em <b>rodovias de pista simples</b> "
        "(veículos sem luz de rodagem diurna – DRL). Motocicletas: farol aceso sempre.",
        "Crianças menores de <b>10 anos</b> que não tenham atingido <b>1,45 m</b> devem ser transportadas no banco traseiro, em dispositivo de retenção (cadeirinha).",
        "Buzina: toque breve, só para advertência, e proibida entre 22h e 6h.",
        "Pisca-alerta: usar somente em imobilizações ou situações de emergência, ou quando a regulamentação permitir.",
    ]),
    ("h", "7. Sinalização de trânsito"),
    ("p", "<b>Ordem de prevalência (art. 89):</b> 1º ordens do <b>agente de trânsito</b>; 2º indicações do <b>semáforo</b>; "
          "3º demais sinais (placas e marcas); 4º normas gerais do CTB."),
    ("ul", [
        "<b>Placas de regulamentação</b>: em geral círculo com borda vermelha (código R). Exceções de forma: R-1 'Parada obrigatória' (octógono vermelho) "
        "e R-2 'Dê a preferência' (triângulo com vértice para baixo). Desobedecer é infração.",
        "<b>Placas de advertência</b>: amarelas, em forma de <b>losango</b> (código A). Alertam para perigo à frente (curva, lombada, escola).",
        "<b>Placas de indicação</b>: orientam o usuário – identificação de vias, sentido, distâncias (fundo verde/azul), serviços auxiliares (azul), "
        "atrativos turísticos (marrom), educativas (branco).",
        "<b>Sinalização horizontal</b>: marcas <b>amarelas</b> separam fluxos de <b>sentidos opostos</b>; <b>brancas</b>, fluxos de <b>mesmo sentido</b>. "
        "Linha <b>contínua</b> proíbe ultrapassar/transpor; <b>seccionada (tracejada)</b> permite.",
        "<b>Semáforo</b>: vermelho = pare; amarelo = atenção, parar se for seguro; verde = siga. Amarelo intermitente: atenção, há perigo.",
        "<b>Sinais sonoros (apito do agente)</b>: um silvo breve = siga; dois silvos breves = pare; um silvo longo = diminua a marcha.",
        "<b>Gestos do agente</b>: braço levantado verticalmente, palma para frente = ordem de parada para todos os veículos; braço estendido "
        "horizontalmente = parada para os veículos que venham de direções que cortem o braço.",
        "<b>Sinalização de obras</b>: cor <b>laranja</b> (cones, cavaletes, placas temporárias).",
    ]),
    ("h", "8. Veículos: registro, licenciamento e equipamentos"),
    ("ul", [
        "<b>Registro</b> (CRV) é feito uma vez e em toda transferência de propriedade (prazo de 30 dias para transferir).",
        "<b>Licenciamento</b> é <b>anual</b>; comprovado pelo CRLV. Na Bahia o calendário segue o final da placa.",
        "Placas Mercosul: letras pretas para <b>particular</b>, vermelhas para <b>comercial/aluguel</b>, azuis para <b>oficial</b>, verdes para "
        "<b>teste/fabricante</b>, douradas para <b>diplomático</b> e prateadas para <b>colecionador</b>.",
        "Equipamentos obrigatórios incluem: cinto de segurança, encosto de cabeça, espelhos retrovisores, buzina, limpador de para-brisa, "
        "triângulo de sinalização, chave de roda, macaco e estepe (exceto onde a regulamentação dispensar), velocímetro, luzes.",
    ]),
    ("h", "9. Crimes de trânsito (arts. 302 a 312)"),
    ("ul", [
        "Art. 302 – Homicídio culposo na direção: detenção de 2 a 4 anos. Sob efeito de álcool: <b>reclusão de 5 a 8 anos</b>.",
        "Art. 303 – Lesão corporal culposa: detenção de 6 meses a 2 anos.",
        "Art. 304 – <b>Omissão de socorro</b>: deixar de prestar socorro imediato à vítima ou de solicitar auxílio da autoridade.",
        "Art. 305 – Fugir do local do acidente para fugir à responsabilidade.",
        "Art. 306 – Dirigir com capacidade psicomotora alterada por álcool: crime a partir de <b>6 dg/L de sangue</b> ou <b>0,3 mg/L de ar alveolar</b>.",
        "Art. 308 – Participar de corrida/disputa não autorizada (racha).",
        "Art. 309 – Dirigir sem habilitação, gerando perigo de dano.",
        "Art. 310 – Permitir, confiar ou entregar o veículo a pessoa não habilitada, embriagada ou sem condições.",
        "Art. 311 – Trafegar em velocidade incompatível perto de escolas, hospitais, estações ou grande movimentação de pessoas.",
    ]),
    ("dica", "Pegadinha clássica: na infração administrativa do art. 165 NÃO há tolerância de álcool (só a margem técnica do etilômetro, 0,04 mg/L). O crime (art. 306) começa em 0,3 mg/L de ar expelido."),
]

DIRECAO_DEFENSIVA = [
    ("h", "1. Conceito"),
    ("p", "Direção defensiva é dirigir de modo a <b>evitar acidentes</b>, apesar das ações incorretas dos outros e das condições adversas. "
          "Quase todo acidente é considerado <b>evitável</b>."),
    ("p", "<b>Elementos da direção defensiva:</b> conhecimento, atenção, previsão, decisão e habilidade."),
    ("ul", [
        "<b>Previsão imediata</b>: perceber o perigo no momento (ex.: bola rolando na rua – uma criança pode vir atrás).",
        "<b>Previsão mediata</b>: planejar antes (revisar o carro, ver a previsão do tempo, descansar antes da viagem).",
    ]),
    ("h", "2. Condições adversas"),
    ("tab", [
        ["Condição", "Exemplos e conduta"],
        ["Luz", "Ofuscamento por farol alto ou sol: reduzir a velocidade e olhar para a borda direita da via"],
        ["Tempo", "Chuva, neblina, vento: reduzir velocidade, farol baixo, aumentar distância"],
        ["Via", "Buracos, curvas, aclives, pista escorregadia, obras"],
        ["Trânsito", "Congestionamento, horários de pico, eventos"],
        ["Veículo", "Pneus gastos, freios ruins, luzes queimadas – manutenção preventiva"],
        ["Condutor", "Sono, cansaço, álcool, drogas, medicamentos, estresse, uso de celular"],
    ]),
    ("h", "3. Distâncias e tempo de reação"),
    ("ul", [
        "<b>Distância de seguimento</b>: espaço que se mantém do veículo da frente. Use a <b>regra dos 2 segundos</b> (em pista seca); "
        "com chuva ou à noite, aumente (ao menos o dobro).",
        "<b>Distância de reação</b>: percorrida entre ver o perigo e começar a frear (tempo de reação ~ 0,75 a 1 s).",
        "<b>Distância de frenagem</b>: percorrida desde o acionamento do freio até parar.",
        "<b>Distância de parada</b> = distância de reação + distância de frenagem. Cresce muito com a velocidade e com piso molhado.",
    ]),
    ("h", "4. Situações de risco"),
    ("ul", [
        "<b>Aquaplanagem</b>: o pneu perde contato com o asfalto por causa de lâmina d'água. Não frear bruscamente; tirar o pé do acelerador "
        "e segurar firme o volante até recuperar a aderência. Prevenção: pneus em bom estado e velocidade reduzida.",
        "<b>Neblina</b>: farol baixo (nunca alto), reduzir velocidade, não parar na pista. Se parar, sair totalmente da via.",
        "<b>Chuva</b>: os primeiros minutos são os mais perigosos (óleo + água = pista escorregadia).",
        "<b>Ponto cego</b>: área que os retrovisores não mostram; olhar por cima do ombro antes de mudar de faixa.",
        "<b>Curvas</b>: reduzir a velocidade <b>antes</b> de entrar; não frear no meio da curva.",
        "<b>Descidas longas</b>: usar o freio-motor (marcha reduzida); nunca descer em ponto morto (banguela).",
        "<b>Ultrapassagem segura</b>: certificar-se de visibilidade e espaço, sinalizar, ultrapassar pela esquerda e retornar com distância.",
        "<b>Cruzamento</b>: reduzir, olhar para ambos os lados mesmo com preferência.",
    ]),
    ("h", "5. Tipos de colisão e como evitar"),
    ("ul", [
        "<b>Traseira</b>: a mais comum – manter distância de seguimento e atenção.",
        "<b>Frontal</b>: a mais grave – causada por ultrapassagens indevidas; na dúvida, não ultrapasse.",
        "<b>Lateral</b> e <b>transversal</b>: em cruzamentos e mudanças de faixa.",
        "<b>Atropelamento</b>, <b>choque</b> com objeto fixo, <b>capotamento</b> e <b>tombamento</b>.",
    ]),
    ("h", "6. O condutor e seu estado"),
    ("ul", [
        "Álcool reduz reflexos, visão periférica e capacidade de julgamento, e dá falsa sensação de segurança.",
        "Sono: pare e descanse. Café não substitui o descanso. Motorista profissional tem tempos de descanso obrigatórios.",
        "Medicamentos (antialérgicos, calmantes) podem causar sonolência – ler a bula.",
        "Posição correta ao volante: braços levemente flexionados, mãos na posição '9h15', encosto de cabeça na altura dos olhos/topo da cabeça.",
        "Celular distrai: mesmo o viva-voz reduz a atenção.",
    ]),
    ("h", "7. Motociclistas, ciclistas e pedestres"),
    ("ul", [
        "Motociclista: capacete afivelado com viseira ou óculos, farol aceso, roupas claras; evitar o 'corredor' entre veículos.",
        "Ciclistas: guardar 1,50 m de distância lateral ao ultrapassar; reduzir velocidade.",
        "Pedestres: atenção redobrada com crianças, idosos e pessoas com deficiência; nas áreas escolares, velocidade bem reduzida.",
    ]),
]

PRIMEIROS_SOCORROS = [
    ("h", "1. Sequência de ações no local do acidente"),
    ("ul", [
        "1º <b>Manter a calma</b> e garantir a própria segurança.",
        "2º <b>Sinalizar o local</b>: pisca-alerta, triângulo e outros objetos visíveis. Distância de início da sinalização: "
        "em <b>passos longos</b>, igual ao número da velocidade máxima da via (via de 80 km/h = 80 passos). Com chuva, neblina ou à noite, <b>dobrar</b>.",
        "3º <b>Acionar o socorro</b>: <b>SAMU 192</b>, <b>Bombeiros 193</b>, <b>Polícia Militar 190</b>, <b>PRF 191</b>. "
        "Informar local exato, número e estado das vítimas, riscos (fogo, produtos perigosos).",
        "4º <b>Controlar riscos</b>: desligar o motor do veículo acidentado, não fumar, afastar curiosos.",
        "5º <b>Verificar as vítimas</b>: consciência, respiração, sangramentos.",
    ]),
    ("dica", "Não remova a vítima, salvo risco iminente (fogo, explosão, atropelamento). Não retire o capacete do motociclista. Não dê água nem alimentos."),
    ("h", "2. Avaliação da vítima"),
    ("ul", [
        "<b>Consciência</b>: chamar a vítima e tocar seus ombros.",
        "<b>Respiração</b>: ver, ouvir e sentir (observar o tórax por até 10 segundos).",
        "<b>Pulso</b>: na artéria carótida (pescoço) ou radial (punho).",
        "Vítima inconsciente que não respira: iniciar <b>RCP</b> e pedir um desfibrilador (DEA).",
    ]),
    ("h", "3. Parada cardiorrespiratória (RCP)"),
    ("ul", [
        "Compressões no centro do tórax, braços estendidos, <b>100 a 120 por minuto</b>, profundidade de 5 a 6 cm.",
        "Leigo sem treinamento: apenas compressões contínuas até a chegada do socorro. Com treinamento: 30 compressões para 2 ventilações.",
        "Não interromper até a chegada do socorro especializado ou até a vítima reagir.",
    ]),
    ("h", "4. Hemorragias, fraturas, queimaduras e outros"),
    ("tab", [
        ["Situação", "O que fazer / o que NÃO fazer"],
        ["Hemorragia externa", "Compressão direta no ferimento com pano limpo; elevar o membro (se não houver fratura). Torniquete só em último caso."],
        ["Fratura", "Imobilizar na posição encontrada; não tentar colocar o osso no lugar."],
        ["Suspeita de lesão na coluna", "Não movimentar a vítima; manter cabeça, pescoço e tronco alinhados."],
        ["Queimadura", "Água corrente fria; não furar bolhas, não aplicar pasta de dente, manteiga ou pomadas; cobrir com pano limpo."],
        ["Estado de choque", "Pele fria e pálida, pulso fraco e rápido, suor: manter a vítima deitada e aquecida, elevar as pernas (se sem fratura)."],
        ["Convulsão", "Proteger a cabeça, afastar objetos, não colocar nada na boca, não segurar os movimentos."],
        ["Desmaio", "Deitar a vítima e elevar as pernas; afrouxar roupas."],
        ["Vômito em vítima inconsciente", "Lateralizar o corpo inteiro em bloco para evitar aspiração (se sem suspeita de coluna, posição lateral de segurança)."],
        ["Objeto encravado", "Não retirar; fixar com curativo volumoso."],
    ]),
    ("h", "5. Aspectos legais"),
    ("p", "Deixar de prestar socorro, podendo fazê-lo sem risco pessoal, ou de <b>solicitar auxílio</b> da autoridade é crime (art. 304 do CTB e "
          "art. 135 do Código Penal). Chamar o socorro especializado já é uma forma de prestar socorro."),
]

MEIO_AMBIENTE = [
    ("h", "1. Poluição causada pelos veículos"),
    ("ul", [
        "<b>Monóxido de carbono (CO)</b>: gás incolor e inodoro, muito tóxico – nunca deixe o motor ligado em garagem fechada.",
        "<b>Dióxido de carbono (CO2)</b>: principal gás do efeito estufa.",
        "<b>Óxidos de nitrogênio (NOx)</b>, hidrocarbonetos (HC), material particulado (fumaça preta do diesel) e aldeídos.",
        "<b>Poluição sonora</b>: escapamento adulterado/furado, buzina em excesso, som alto (infração).",
        "<b>PROCONVE</b>: programa federal de controle da poluição do ar por veículos automotores. O <b>catalisador</b> reduz gases tóxicos.",
    ]),
    ("h", "2. Atitudes do condutor ecológico"),
    ("ul", [
        "Manutenção preventiva: motor regulado, filtros limpos, pneus calibrados (pneu murcho aumenta o consumo).",
        "Dirigir sem acelerações e frenagens bruscas; trocar de marcha na rotação adequada.",
        "Não jogar lixo pela janela (infração média); descartar óleo usado, baterias e pneus em locais adequados.",
        "Evitar deixar o motor ligado com o veículo parado por muito tempo.",
        "Preferir transporte coletivo, carona solidária e bicicleta quando possível.",
    ]),
    ("h", "3. Cidadania e convívio social no trânsito"),
    ("ul", [
        "O trânsito é um espaço <b>coletivo</b>: respeito, cortesia e solidariedade são deveres de todos.",
        "Respeitar vagas especiais (idosos, PCD), pedestres, ciclistas e o transporte coletivo.",
        "O trânsito seguro é direito de todos e dever dos órgãos do SNT (art. 1º do CTB).",
        "Atitudes agressivas (fechar, buzinar com raiva, 'tirar fino') aumentam o risco de conflitos e acidentes.",
    ]),
]

MECANICA = [
    ("h", "1. Sistemas do veículo"),
    ("tab", [
        ["Sistema", "Função e pontos cobrados"],
        ["Motor (alimentação)", "Motor de 4 tempos: admissão, compressão, explosão (combustão) e escape. Injeção eletrônica e filtros de ar e combustível."],
        ["Lubrificação", "Óleo reduz atrito e desgaste. Verificar o nível com o motor frio/desligado e veículo em local plano. Luz de pressão do óleo acesa: parar imediatamente."],
        ["Arrefecimento", "Mantém a temperatura do motor: radiador, bomba d'água, válvula termostática, ventoinha e aditivo. Nunca abrir o reservatório com o motor quente."],
        ["Elétrico", "Bateria (fornece energia na partida), alternador (gera energia e recarrega a bateria), motor de partida, fusíveis, velas."],
        ["Transmissão", "Embreagem, caixa de câmbio, diferencial: transmite a força do motor às rodas. Não descansar o pé no pedal da embreagem."],
        ["Freios", "Disco/tambor, pastilhas/lonas, fluido de freio (trocar conforme o manual). ABS impede o travamento das rodas."],
        ["Suspensão", "Amortecedores e molas: estabilidade e conforto. Amortecedor gasto aumenta a distância de frenagem."],
        ["Direção", "Permite controlar a trajetória. Folga ou trepidação no volante indica problema (alinhamento/balanceamento)."],
    ]),
    ("h", "2. Pneus"),
    ("ul", [
        "Calibrar com os pneus <b>frios</b>, conforme o manual do fabricante (inclusive o estepe).",
        "Profundidade mínima dos sulcos: <b>1,6 mm</b> (indicador TWI). Pneu careca é infração e causa aquaplanagem.",
        "Pneu murcho: aumenta consumo e desgaste nas bordas; pneu muito cheio: desgaste no centro e menor aderência.",
        "Alinhamento e balanceamento evitam desgaste irregular e vibração do volante.",
    ]),
    ("h", "3. Luzes do painel"),
    ("ul", [
        "<b>Vermelha</b>: falha grave – parar com segurança (ex.: pressão do óleo, temperatura, freio, bateria).",
        "<b>Amarela/laranja</b>: atenção, verificar em breve (ex.: injeção eletrônica, ABS, nível baixo de combustível).",
        "<b>Verde/azul</b>: apenas informativa (farol aceso, seta, farol alto em azul).",
    ]),
    ("h", "4. Manutenção preventiva e uso econômico"),
    ("ul", [
        "Verificar periodicamente: óleo, água/aditivo do radiador, fluido de freio, palhetas, luzes, pneus, bateria.",
        "Trocar óleo e filtros nos prazos do manual.",
        "Fumaça azul no escapamento: queima de óleo; fumaça preta: excesso de combustível (mistura rica); fumaça branca persistente: possível água no motor (junta do cabeçote).",
    ]),
]

MATERIAS = [
    ("Legislação de Trânsito", LEGISLACAO),
    ("Direção Defensiva", DIRECAO_DEFENSIVA),
    ("Noções de Primeiros Socorros", PRIMEIROS_SOCORROS),
    ("Meio Ambiente e Cidadania", MEIO_AMBIENTE),
    ("Mecânica Básica (Funcionamento do Veículo)", MECANICA),
]
