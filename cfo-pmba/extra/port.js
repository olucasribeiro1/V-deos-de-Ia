/* PORTUGUÊS: tópicos novos. Em cada questão, a alternativa correta é a primeira (c:0); a ordem é embaralhada em _base.js. */
addTopico('port', {
t: 'Classes de palavras (morfologia) aplicadas à prova',
txt: '<p>A UNEB raramente pergunta "qual a classe da palavra" de forma seca. Ela pergunta <b>o valor da palavra no contexto</b>: se um termo é adjetivo ou advérbio, se o "a" é artigo, preposição ou pronome, se o verbo está no subjuntivo e o que isso indica. As 10 classes são: <b>substantivo, adjetivo, artigo, numeral, pronome, verbo, advérbio, preposição, conjunção e interjeição</b>. As 6 primeiras são variáveis (flexionam); as 4 últimas, invariáveis.</p>',
bizu: 'Para descobrir a classe, olhe a <b>função</b>: quem modifica substantivo é adjetivo (varia); quem modifica verbo, adjetivo ou outro advérbio é advérbio (não varia). "Ela fala <b>baixo</b>" (advérbio) x "voz <b>baixa</b>" (adjetivo).',
pega: 'A mesma palavra muda de classe conforme o uso: "o <b>jantar</b> esfriou" (substantivo, porque tem artigo) x "vamos <b>jantar</b>" (verbo). É a <b>derivação imprópria</b>.',
ap: `<h3>1. Substantivo e adjetivo</h3>
<ul><li><b>Substantivo</b> nomeia seres, ações, sentimentos: <i>policial, segurança, coragem</i>. Qualquer palavra antecedida de artigo vira substantivo: "o <b>sim</b>", "um <b>não</b>", "o <b>porquê</b>".</li>
<li><b>Adjetivo</b> caracteriza o substantivo e concorda com ele: "operação <b>bem-sucedida</b>". <b>Locução adjetiva</b>: "ordem <b>de superior</b>" = ordem superior.</li>
<li>Posição muda sentido: "<b>grande</b> homem" (importante) x "homem <b>grande</b>" (alto); "<b>velho</b> amigo" (antigo) x "amigo <b>velho</b>" (idoso).</li></ul>
<h3>2. Verbos: tempos e modos que caem</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Modo</th><th>Indica</th><th>Exemplo</th></tr></thead><tbody>
<tr><td><b>Indicativo</b></td><td>Certeza, fato</td><td>O soldado <b>chegou</b>.</td></tr>
<tr><td><b>Subjuntivo</b></td><td>Dúvida, hipótese, desejo</td><td>Talvez o soldado <b>chegue</b>. Se ele <b>chegasse</b>...</td></tr>
<tr><td><b>Imperativo</b></td><td>Ordem, pedido, conselho</td><td><b>Apresente-se</b> ao comandante.</td></tr>
</tbody></table></div>
<p><b>Valores que a banca cobra:</b> o <b>futuro do pretérito</b> ("haveria", "seria") indica hipótese ou atenuação, muito usado em notícias para fatos não confirmados ("o suspeito <b>teria</b> fugido"). O <b>presente</b> pode ter valor de futuro ("amanhã <b>começa</b> a operação") ou de verdade permanente ("a lei <b>protege</b> todos").</p>
<p><b>Verbos que mais derrubam na conjugação:</b> intervir e convir seguem vir ("ele <b>interveio</b>", "se lhe <b>convier</b>"); rever e prever seguem ver no futuro do subjuntivo ("quando eu <b>vir</b> o resultado", "se o comandante <b>previr</b> o risco"; "se eu <b>ver</b>" está errado). Manter, deter e conter seguem ter ("se ele <b>mantiver</b>", "o PM <b>deteve</b>").</p>
<h3>3. Pronomes</h3>
<ul><li><b>Pessoais</b> retos (eu, tu, ele) são sujeito; oblíquos (me, te, o, lhe) são complemento. "Entre <b>mim</b> e <b>ti</b>" (depois de preposição, oblíquo tônico). "Para <b>eu</b> fazer" (eu é sujeito do infinitivo).</li>
<li><b>Demonstrativos</b>: <b>este</b> (perto de quem fala, o que vou dizer, tempo presente), <b>esse</b> (perto de quem ouve, o que já disse), <b>aquele</b> (distante).</li>
<li><b>Relativos</b>: que, quem, o qual, cujo, onde. <b>Cujo</b> indica posse e não admite artigo depois: "o policial <b>cuja</b> arma..." (nunca "cuja a").</li>
<li><b>Pronomes de tratamento</b> levam o verbo para a 3ª pessoa: "Vossa Excelência <b>está</b> convidado(a)". <b>Vossa</b> = falando com a autoridade; <b>Sua</b> = falando sobre ela.</li></ul>
<h3>4. Advérbio, preposição e conjunção</h3>
<ul><li><b>Advérbio</b>: tempo, lugar, modo, intensidade, negação, afirmação, dúvida. "Talvez" (dúvida), "decerto" (afirmação).</li>
<li><b>Preposição</b> liga termos e pode ter valor semântico: "morreu <b>de</b> fome" (causa), "viajou <b>de</b> avião" (meio), "estátua <b>de</b> bronze" (matéria).</li>
<li><b>Conjunção</b> liga orações (veja o tópico de conectivos).</li></ul>
<h3>5. Os "porquês"</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Forma</th><th>Uso</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>por que</td><td>Pergunta; ou "pelo qual"</td><td><b>Por que</b> faltou? O motivo <b>por que</b> faltou.</td></tr>
<tr><td>por quê</td><td>Fim de frase</td><td>Faltou <b>por quê</b>?</td></tr>
<tr><td>porque</td><td>Resposta, causa, explicação</td><td>Faltou <b>porque</b> adoeceu.</td></tr>
<tr><td>porquê</td><td>Substantivo (tem artigo)</td><td>Não sei o <b>porquê</b> da falta.</td></tr>
</tbody></table></div>`
}, [
{e:'Em "Os policiais agiram <b>rápido</b> e a ocorrência terminou sem feridos", a palavra destacada é',a:[
 ['advérbio de modo, por isso permanece invariável.','Correta. "Rápido" modifica o verbo "agiram" (agiram rapidamente); advérbio não varia.'],
 ['adjetivo, por isso deveria concordar com "policiais".','Se fosse adjetivo, iria ao plural ("rápidos"). Aqui modifica o verbo, não o substantivo.'],
 ['substantivo, pois está sendo usado com valor de nome.','Não há artigo nem valor de nome; a palavra indica o modo da ação.'],
 ['adjetivo que se refere a "ocorrência", no feminino.','"Rápido" está ligado a "agiram", e não a "ocorrência".'],
 ['advérbio de intensidade, equivalente a "muito".','Indica o modo (rapidamente), e não a intensidade.']],
 p:'Teste: troque por "rapidamente". Se der certo, é advérbio e não varia.'},
{e:'Assinale a frase em que o uso do "porquê" está de acordo com a norma-padrão.',a:[
 ['O comandante explicou o porquê da mudança de escala.','Correta. Antecedido de artigo ("o"), é substantivo: junto e com acento.'],
 ['Ninguém entendeu porque a viatura não chegou a tempo.','Aqui equivale a "por qual razão" (pergunta indireta): o certo é "por que", separado.'],
 ['O soldado faltou ao serviço, mas não disse por que.','No fim da frase, leva acento: "por quê".'],
 ['Por quê o candidato não compareceu ao exame médico?','No início da pergunta, usa-se "por que", sem acento.'],
 ['A operação foi cancelada por que choveu muito.','Indica causa (resposta): o certo é "porque", junto.']],
 p:'"Por que" separado aparece em perguntas diretas e indiretas. A banca adora a pergunta indireta, sem ponto de interrogação.'},
{e:'Em "Se o candidato <b>mantiver</b> o ritmo de estudo, será aprovado", a forma verbal destacada está',a:[
 ['correta, no futuro do subjuntivo, conjugada como o verbo "ter".','Correta. Manter segue ter: se ele tiver → se ele mantiver.'],
 ['incorreta: o certo seria "manter", pois o verbo é regular.','Manter é derivado de ter e é irregular como ele.'],
 ['correta, no presente do indicativo, indicando certeza.','Depois de "se", indicando condição futura, é futuro do subjuntivo.'],
 ['incorreta: o certo seria "mantesse", no pretérito do subjuntivo.','"Mantesse" não existe. O pretérito imperfeito seria "mantivesse".'],
 ['correta, no imperativo, indicando uma ordem ao candidato.','Não há ordem: há condição, introduzida por "se".']]},
]);

addTopico('port', {
t: 'Sintaxe: termos da oração e período composto',
txt: '<p>Sintaxe estuda a <b>função</b> das palavras na frase. A prova cobra: identificar <b>sujeito</b> (para concordância), distinguir <b>objeto direto e indireto</b> (para regência e crase), reconhecer <b>adjunto adnominal x complemento nominal</b> e classificar <b>orações coordenadas e subordinadas</b> (que tem relação direta com conectivos e pontuação).</p>',
bizu: 'Para achar o sujeito, pergunte ao verbo "<b>quem</b>?" ou "<b>o quê</b>?" e coloque a frase na ordem direta. Sujeito <b>nunca</b> vem com preposição.',
pega: 'Em "<b>Chegaram</b> as viaturas", o sujeito é "as viaturas", mesmo vindo depois do verbo. Por isso o verbo vai ao plural.',
ap: `<h3>1. Termos essenciais: sujeito e predicado</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Tipo de sujeito</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>Simples</td><td><b>O tenente</b> comandou a operação.</td></tr>
<tr><td>Composto</td><td><b>O sargento e o cabo</b> chegaram.</td></tr>
<tr><td>Oculto (desinencial)</td><td>Chegamos cedo. (nós)</td></tr>
<tr><td>Indeterminado</td><td><b>Roubaram</b> a viatura. / <b>Precisa-se</b> de voluntários.</td></tr>
<tr><td>Oração sem sujeito</td><td><b>Houve</b> confronto. <b>Choveu</b> muito. <b>Faz</b> dois anos.</td></tr>
</tbody></table></div>
<p><b>Predicado</b>: <b>verbal</b> (núcleo é verbo de ação: "O soldado <b>correu</b>"), <b>nominal</b> (verbo de ligação + predicativo: "O soldado <b>está cansado</b>") ou <b>verbo-nominal</b> (ação + estado: "O soldado <b>chegou cansado</b>").</p>
<h3>2. Termos integrantes</h3>
<ul><li><b>Objeto direto</b>: completa verbo sem preposição. "O PM prendeu <b>o suspeito</b>."</li>
<li><b>Objeto indireto</b>: completa verbo com preposição obrigatória. "Obedeceu <b>ao regulamento</b>."</li>
<li><b>Complemento nominal</b>: completa nome (substantivo abstrato, adjetivo, advérbio) com preposição e tem sentido <b>passivo</b>. "A defesa <b>da pátria</b>" (a pátria é defendida).</li>
<li><b>Agente da passiva</b>: quem pratica a ação na voz passiva. "O suspeito foi preso <b>pelo PM</b>."</li></ul>
<h3>3. Complemento nominal x adjunto adnominal</h3>
<div class="ex"><b>Teste do sentido:</b> "A crítica <b>do comandante</b>" → o comandante critica (sentido ativo) = <b>adjunto adnominal</b>. "A crítica <b>ao comandante</b>" → o comandante é criticado (sentido passivo) = <b>complemento nominal</b>. Se o nome for <b>concreto</b> ("a farda do soldado"), é sempre adjunto adnominal.</div>
<h3>4. Termos acessórios</h3>
<ul><li><b>Adjunto adnominal</b>: artigo, adjetivo, numeral, pronome, locução que acompanha o substantivo.</li><li><b>Adjunto adverbial</b>: circunstância (tempo, lugar, modo, causa...). Deslocado, pede vírgula.</li><li><b>Aposto</b>: explica um termo, geralmente entre vírgulas. <b>Vocativo</b>: chamamento, sempre isolado por vírgula.</li></ul>
<h3>5. Período composto</h3>
<p><b>Coordenadas</b> são independentes sintaticamente: aditivas, adversativas, alternativas, conclusivas, explicativas. <b>Subordinadas</b> exercem função na principal:</p>
<div class="scroll"><table class="mini"><thead><tr><th>Subordinada</th><th>Funciona como</th><th>Exemplo</th></tr></thead><tbody>
<tr><td><b>Substantiva</b></td><td>Substantivo (sujeito, objeto...) – troca por "isso"</td><td>É necessário <b>que todos compareçam</b>.</td></tr>
<tr><td><b>Adjetiva</b></td><td>Adjetivo – começa por pronome relativo</td><td>O policial <b>que atendeu a ocorrência</b> foi elogiado.</td></tr>
<tr><td><b>Adverbial</b></td><td>Advérbio – causa, condição, concessão, tempo...</td><td><b>Embora chovesse</b>, a operação continuou.</td></tr>
</tbody></table></div>
<p><b>Orações reduzidas</b> não têm conectivo e trazem o verbo no infinitivo, gerúndio ou particípio: "<b>Terminada a prova</b>, saímos" = "<b>Quando terminou a prova</b>, saímos".</p>`
}, [
{e:'Em "A defesa <b>dos direitos humanos</b> é dever do policial", o termo destacado exerce a função de',a:[
 ['complemento nominal, pois os direitos humanos são defendidos.','Correta. Completa o substantivo abstrato "defesa" com sentido passivo.'],
 ['adjunto adnominal, pois indica quem pratica a defesa.','Os direitos humanos não defendem; são defendidos. Sentido passivo = complemento nominal.'],
 ['objeto indireto, pois vem introduzido por preposição.','Objeto indireto completa verbo, e aqui o termo completa um nome.'],
 ['sujeito da oração, pois concorda com o verbo "é".','O sujeito é "A defesa dos direitos humanos" inteiro; o núcleo é "defesa".'],
 ['agente da passiva, pois indica quem realiza a ação.','Não há voz passiva com "ser + particípio"; não é agente da passiva.']]},
{e:'Na frase "<b>Houve</b> três prisões durante a operação", o sujeito é',a:[
 ['inexistente, pois "haver" no sentido de existir é impessoal.','Correta. Oração sem sujeito; "três prisões" é objeto direto.'],
 ['"três prisões", que concorda com o verbo no singular.','"Três prisões" é objeto direto. Se fosse sujeito, o verbo iria ao plural.'],
 ['indeterminado, pois não se sabe quem prendeu.','Sujeito indeterminado exige verbo na 3ª do plural ou o "se"; aqui a oração não tem sujeito.'],
 ['oculto, identificado pela terminação do verbo.','Não há sujeito subentendido: "haver" = existir é impessoal.'],
 ['"a operação", que pratica a ação de haver.','"Durante a operação" é adjunto adverbial de tempo.']],
 p:'"Houve" (existir) = oração sem sujeito, verbo sempre no singular. "Houveram três prisões" é erro clássico.'},
{e:'Em "<b>Embora estivesse cansado</b>, o soldado completou o percurso", a oração destacada é subordinada adverbial',a:[
 ['concessiva.','Correta. "Embora" introduz um fato que não impede a ação principal.'],
 ['causal.','Causa explicaria o motivo da ação; aqui o cansaço é um obstáculo vencido.'],
 ['condicional.','Condição seria "se estivesse cansado".'],
 ['adversativa.','"Adversativa" é coordenada (mas, porém), não subordinada adverbial.'],
 ['consecutiva.','Consecutiva indica consequência ("tão cansado que...").']]},
]);

addTopico('port', {
t: 'Ortografia e acentuação (Novo Acordo Ortográfico)',
txt: '<p>A prova cobra grafia de palavras frequentes, uso do <b>hífen</b> e regras de <b>acentuação</b> após o Novo Acordo (obrigatório desde 2016). Questões típicas: "assinale a palavra grafada corretamente" ou "a palavra que recebe acento pela mesma regra de...".</p>',
bizu: 'Proparoxítonas são <b>todas</b> acentuadas (polícia? não: po-lí-cia é paroxítona terminada em ditongo). Treine a separação silábica antes de aplicar a regra.',
pega: 'Depois do Acordo, perderam o acento: <b>ideia, assembleia, heroico, voo, enjoo, leem, veem, creem, para (verbo), pelo (substantivo)</b>. Mantiveram: <b>pôr</b> (verbo), <b>pôde</b> (passado), <b>têm/vêm</b> (plural).',
ap: `<h3>1. Regras de acentuação</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Tipo</th><th>Acentua quando termina em</th><th>Exemplos</th></tr></thead><tbody>
<tr><td><b>Oxítonas</b></td><td>a(s), e(s), o(s), em, ens</td><td>sofá, café, avô, também, parabéns</td></tr>
<tr><td><b>Paroxítonas</b></td><td>l, n, r, x, ps, ã(s), ão(s), i(s), us, um, uns, <b>ditongo</b></td><td>útil, hífen, caráter, tórax, órfã, júri, vírus, álbum, <b>polícia, história, série</b></td></tr>
<tr><td><b>Proparoxítonas</b></td><td>todas</td><td>público, polêmica, hipótese, música</td></tr>
<tr><td><b>Monossílabos tônicos</b></td><td>a(s), e(s), o(s)</td><td>pá, pé, pó, três, nós</td></tr>
</tbody></table></div>
<p><b>Hiatos</b>: acentuam-se o <b>i</b> e o <b>u</b> tônicos sozinhos na sílaba (ou com s): <i>saúde, país, baú, juízes</i>. Não se acentuam se seguidos de <b>nh</b> (rainha) ou se forem paroxítonas com ditongo antes (feiura, baiuca).</p>
<p><b>Ditongos abertos</b> <i>éi, ói</i>: acentuados só em <b>oxítonas</b> e monossílabos (papéis, herói, dói); nas paroxítonas perderam o acento (ideia, heroico, jiboia).</p>
<h3>2. Acentos diferenciais que sobraram</h3>
<ul><li><b>pôr</b> (verbo) x por (preposição); <b>pôde</b> (passado) x pode (presente).</li><li><b>têm, vêm</b> (eles) x tem, vem (ele). Derivados: ele <b>detém</b>, eles <b>detêm</b>; ele <b>intervém</b>, eles <b>intervêm</b>.</li><li>Opcional: fôrma/forma.</li></ul>
<h3>3. Hífen com prefixos (regra geral)</h3>
<ul><li><b>Letras iguais</b> se separam com hífen: <i>micro-ondas, anti-inflamatório, inter-regional</i>.</li><li><b>Letras diferentes</b> se juntam: <i>autoescola, infraestrutura, antiaéreo, extraoficial</i>.</li><li>Prefixo terminado em vogal + palavra com <b>r</b> ou <b>s</b>: dobra a letra: <i>antissocial, contrarregra, autossuficiente</i>.</li><li>Antes de <b>h</b>: hífen: <i>anti-higiênico, super-homem</i>.</li><li>Sempre com hífen: <b>ex-, vice-, pós-, pré-, pró-</b> (tônicos), <b>além-, recém-, sem-</b>: <i>ex-comandante, vice-governador, recém-formado, sem-teto</i>.</li></ul>
<h3>4. Grafias que mais caem</h3>
<div class="scroll"><table class="mini"><tbody>
<tr><td>exceção, excesso, exceto</td><td>privilégio, beneficente</td></tr>
<tr><td>análise, pesquisa, paralisar</td><td>obsessão, ascensão, suspensão</td></tr>
<tr><td>extensão (mas estender)</td><td>impedimento, empecilho</td></tr>
<tr><td>mal (oposto de bem) x mau (oposto de bom)</td><td>a fim de (finalidade) x afim (semelhante)</td></tr>
<tr><td>senão (caso contrário) x se não (caso não)</td><td>há (tempo passado) x a (futuro/distância)</td></tr>
</tbody></table></div>
<div class="ex">"<b>Há</b> dez anos ingressei na PM; <b>daqui a</b> dois anos serei capitão." / "Ele é um <b>mau</b> policial; agiu <b>mal</b>."</div>`
}, [
{e:'Todas as palavras estão grafadas de acordo com o Novo Acordo Ortográfico em:',a:[
 ['ideia, autoescola, micro-ondas, antissocial.','Correta. Paroxítona com "ei" sem acento; prefixos aplicados corretamente.'],
 ['idéia, auto-escola, microondas, anti-social.','Todas seguem a grafia anterior ao Acordo.'],
 ['ideia, auto-escola, micro-ondas, anti-social.','"Autoescola" e "antissocial" se escrevem juntas, com o "s" dobrado.'],
 ['idéia, autoescola, microondas, antissocial.','"Ideia" perdeu o acento e "micro-ondas" leva hífen (letras iguais).'],
 ['ideia, autoescola, microondas, anti-social.','"Micro-ondas" tem hífen; "antissocial" não tem.']]},
{e:'A palavra "polícia" é acentuada pela mesma regra de',a:[
 ['história.','Correta. Ambas são paroxítonas terminadas em ditongo crescente.'],
 ['público.','"Público" é proparoxítona.'],
 ['café.','"Café" é oxítona terminada em "e".'],
 ['saúde.','"Saúde" recebe acento pela regra do hiato.'],
 ['herói.','"Herói" é oxítona com ditongo aberto "ói".']]},
{e:'Assinale a frase correta quanto ao uso de "há" e "a".',a:[
 ['Há três anos ele estuda para o CFO; a prova será daqui a dois meses.','Correta. "Há" para tempo passado; "a" para tempo futuro.'],
 ['A três anos ele estuda para o CFO; a prova será daqui há dois meses.','Invertido: passado leva "há"; futuro leva "a".'],
 ['Há três anos ele estuda para o CFO; a prova será daqui há dois meses.','"Daqui a" indica futuro: sem "h".'],
 ['A três anos ele estuda para o CFO; a prova será daqui a dois meses.','Tempo decorrido pede "há" (verbo haver).'],
 ['Há três anos atrás ele estuda para o CFO; a prova será daqui a dois meses.','"Há... atrás" é redundância (pleonasmo vicioso).']]},
]);

addTopico('port', {
t: 'Reescrita de frases e equivalência de sentido',
txt: '<p>Questões de reescrita apresentam um trecho e perguntam qual reescrita <b>mantém a correção gramatical e o sentido original</b>. É o tipo de questão em que mais se perde ponto por pressa, porque exige checar <b>duas coisas ao mesmo tempo</b>: gramática e sentido.</p>',
bizu: 'Leia cada reescrita com duas perguntas: (1) está gramaticalmente correta? (2) diz exatamente a mesma coisa? Basta um "não" para eliminar.',
pega: 'A troca de um conectivo de mesma "família" pode mudar o sentido: "<b>mas</b>" (oposição) não equivale a "<b>portanto</b>" (conclusão). E a troca de <b>voz ativa por passiva</b> precisa manter o tempo verbal.',
ap: `<h3>1. O que costuma mudar numa reescrita</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Mudança</th><th>O que conferir</th></tr></thead><tbody>
<tr><td>Troca de conectivo</td><td>Mesma relação de sentido? Exige mudança no modo verbal (concessiva pede subjuntivo)?</td></tr>
<tr><td>Voz ativa → passiva</td><td>Mesmo tempo verbal; o objeto direto vira sujeito; o sujeito vira agente da passiva</td></tr>
<tr><td>Deslocamento de termos</td><td>Pontuação nova (adjunto deslocado pede vírgula); sentido do "só" e do "até"</td></tr>
<tr><td>Troca de palavra por sinônimo</td><td>Sentido no contexto, não no dicionário</td></tr>
<tr><td>Junção de frases</td><td>Pronome relativo correto e regência ("a que", "de que", "cujo")</td></tr>
<tr><td>Discurso direto → indireto</td><td>Mudança de pessoa, tempo verbal e advérbios (hoje → naquele dia)</td></tr>
</tbody></table></div>
<h3>2. Voz ativa e passiva: tempos correspondentes</h3>
<div class="ex">Ativa: "A PM <b>prendeu</b> o suspeito." → Passiva analítica: "O suspeito <b>foi preso</b> pela PM." → Passiva sintética: "<b>Prendeu-se</b> o suspeito."<br>Ativa: "A PM <b>prenderá</b> os suspeitos." → "Os suspeitos <b>serão presos</b> pela PM."<br>Ativa: "A PM <b>tinha prendido</b>..." → "...<b>tinham sido presos</b>..."</div>
<h3>3. Discurso direto e indireto</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Direto</th><th>Indireto</th></tr></thead><tbody>
<tr><td>Presente: "Eu <b>estou</b> pronto"</td><td>Pretérito imperfeito: disse que <b>estava</b> pronto</td></tr>
<tr><td>Pretérito perfeito: "Eu <b>fiz</b>"</td><td>Mais-que-perfeito: disse que <b>tinha feito</b></td></tr>
<tr><td>Futuro: "Eu <b>farei</b>"</td><td>Futuro do pretérito: disse que <b>faria</b></td></tr>
<tr><td>hoje, amanhã, aqui, este</td><td>naquele dia, no dia seguinte, ali, aquele</td></tr>
</tbody></table></div>
<h3>4. Junção de orações com pronome relativo</h3>
<div class="ex">"O edital foi publicado. Eu esperava <b>o edital</b>." → "O edital <b>que</b> eu esperava foi publicado."<br>"Este é o comandante. Confio <b>no comandante</b>." → "Este é o comandante <b>em quem</b> confio."<br>"O policial foi promovido. A coragem <b>do policial</b> salvou vidas." → "O policial <b>cuja</b> coragem salvou vidas foi promovido."</div>
<h3>5. Roteiro para a prova</h3>
<ol><li>Identifique no original a <b>ideia central</b> e a <b>relação lógica</b> (causa? oposição? condição?).</li><li>Elimine as reescritas com erro gramatical evidente (concordância, crase, regência).</li><li>Entre as restantes, procure a que <b>muda a relação lógica</b>, o <b>tempo</b> ou a <b>intensidade</b> ("alguns" → "muitos").</li></ol>`
}, [
{e:'Considere: "Embora o efetivo fosse reduzido, a operação foi bem-sucedida." A reescrita que mantém o sentido e a correção é:',a:[
 ['O efetivo era reduzido; a operação, no entanto, foi bem-sucedida.','Correta. A concessão vira oposição (no entanto) sem alterar o sentido.'],
 ['O efetivo era reduzido; a operação, portanto, foi bem-sucedida.','"Portanto" indica conclusão: diria que o sucesso decorreu do efetivo reduzido.'],
 ['Como o efetivo era reduzido, a operação foi bem-sucedida.','"Como" no início tem valor causal: muda o sentido.'],
 ['Embora o efetivo era reduzido, a operação foi bem-sucedida.','"Embora" exige subjuntivo ("fosse"); "era" está errado.'],
 ['Se o efetivo fosse reduzido, a operação seria bem-sucedida.','Transforma um fato em hipótese (condição): muda o sentido.']]},
{e:'Passando "A banca anulou duas questões" para a voz passiva analítica, obtém-se:',a:[
 ['Duas questões foram anuladas pela banca.','Correta. Pretérito perfeito "anulou" → "foram anuladas".'],
 ['Duas questões eram anuladas pela banca.','"Eram anuladas" corresponde ao imperfeito "anulava".'],
 ['Duas questões tinham sido anuladas pela banca.','Corresponde ao mais-que-perfeito "tinha anulado".'],
 ['Anularam-se duas questões pela banca.','Passiva sintética não admite agente da passiva expresso, e o pedido era a analítica.'],
 ['Duas questões serão anuladas pela banca.','Muda o tempo para o futuro.']]},
]);
