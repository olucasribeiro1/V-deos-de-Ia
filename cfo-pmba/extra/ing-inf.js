/* INGLÊS e INFORMÁTICA: tópicos novos. Alternativa correta = primeira (c:0). */
addTopico('ing', {
t: 'Gramática essencial para interpretar textos',
txt: '<p>A prova de inglês não cobra gramática isolada, mas é a gramática que diz <b>quando</b> algo aconteceu, <b>quem</b> fez e <b>com que certeza</b>. Saber tempos verbais, modais e pronomes evita erros de interpretação.</p>',
bizu: 'Grau de certeza dos modais, do mais forte ao mais fraco: <b>will / must</b> (certeza) → <b>should</b> (provável/recomendado) → <b>may / might / could</b> (possibilidade).',
pega: '"<i>Used to</i> + verbo" indica hábito no passado que <b>não existe mais</b>: "<i>Crime used to be higher</i>" = o crime era maior (hoje não é).',
ap: `<h3>1. Tempos verbais e o que indicam</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Forma</th><th>Indica</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>Simple present (<i>patrols</i>)</td><td>Rotina, fato geral</td><td><i>The officer patrols the area.</i></td></tr>
<tr><td>Present continuous (<i>is patrolling</i>)</td><td>Acontecendo agora</td><td><i>He is patrolling now.</i></td></tr>
<tr><td>Simple past (<i>patrolled</i>, <i>arrested</i>)</td><td>Ação terminada no passado</td><td><i>They arrested him yesterday.</i></td></tr>
<tr><td>Present perfect (<i>has increased</i>)</td><td>Passado ligado ao presente</td><td><i>Crime has decreased since 2020.</i></td></tr>
<tr><td>Future (<i>will</i>, <i>going to</i>)</td><td>Futuro, previsão, plano</td><td><i>The city will hire officers.</i></td></tr>
<tr><td>Passive (<i>was arrested</i>)</td><td>Foco em quem sofre a ação</td><td><i>The suspect was arrested by police.</i></td></tr>
</tbody></table></div>
<h3>2. Comparativos e superlativos</h3>
<ul><li>Curtos: <i>safe → safer → the safest</i>. Longos: <i>dangerous → more dangerous → the most dangerous</i>.</li>
<li>Irregulares: <i>good → better → the best</i>; <i>bad → worse → the worst</i>.</li>
<li>"<i>The more..., the more...</i>" = quanto mais..., mais...</li></ul>
<h3>3. Pronomes e referência</h3>
<p><i>They/them/their</i> (eles, deles), <i>it/its</i> (ele/ela para coisas, seu/sua), <i>who</i> (pessoas), <i>which</i> (coisas), <i>whose</i> (cujo). Questões de referência perguntam a que termo o pronome se refere: volte ao texto e substitua.</p>
<h3>4. Quantificadores que mudam o sentido</h3>
<p><i>Most</i> (a maioria), <i>some</i> (alguns), <i>few</i> (poucos, sentido negativo), <i>a few</i> (alguns, sentido positivo), <i>none</i> (nenhum), <i>all</i> (todos). Muitas alternativas erradas trocam "<i>some</i>" por "<i>all</i>".</p>`
}, [
{e:'In the sentence "Crime rates <b>have dropped</b> since the program started", the verb indicates',a:[
 ['a change that started in the past and still matters now.','Correta. Present perfect + "since": passado ligado ao presente.'],
 ['an action that is planned to happen in the near future.','Não há "will" ou "going to": não é futuro.'],
 ['a habit in the past that no longer exists today.','Hábito passado seria "used to".'],
 ['an action happening only at this exact moment.','Isso seria present continuous ("are dropping").'],
 ['a hypothesis that may or may not be true.','Não há modal de possibilidade ("may", "might").']]},
{e:'"Officers <b>should</b> wear body cameras during operations." The modal verb expresses',a:[
 ['recommendation.','Correta. "Should" indica conselho ou recomendação.'],
 ['prohibition.','Proibição seria "must not" ou "cannot".'],
 ['past ability.','Capacidade no passado seria "could".'],
 ['absolute certainty.','Certeza absoluta seria "will" ou "must" (dedução).'],
 ['permission.','Permissão seria "may" ou "can".']]},
]);

addTopico('inf', {
t: 'Windows, Word e atalhos que caem',
txt: '<p>A informática de nível médio cobra o uso prático do <b>sistema operacional</b> e do <b>editor de textos</b>: gerenciar arquivos, conhecer atalhos e as funções básicas do Word (formatação, cabeçalho, quebras, revisão).</p>',
bizu: 'No Windows, <b>Shift + Delete</b> exclui o arquivo <b>sem passar pela Lixeira</b>. Delete sozinho manda para a Lixeira, de onde dá para restaurar.',
pega: 'Atalhos mudam com o idioma do Office: no Word em português, <b>Ctrl+N</b> é <b>negrito</b> e <b>Ctrl+T</b> seleciona tudo; no inglês, Ctrl+B é negrito e Ctrl+A seleciona tudo. Leia se a questão diz a versão.',
ap: `<h3>1. Windows: arquivos e pastas</h3>
<ul><li><b>Extensão</b> indica o tipo: .docx (Word), .xlsx (Excel), .pdf, .jpg, .exe (executável), .zip (compactado).</li>
<li><b>Copiar x mover com o mouse</b>: arrastar para <b>outra unidade</b> copia; para a <b>mesma unidade</b>, move. Com Ctrl, força cópia; com Shift, força mover.</li>
<li>A <b>Lixeira</b> guarda arquivos excluídos de discos locais; arquivos de pen drive e rede geralmente são excluídos direto.</li>
<li>Nomes não podem conter <b>\\ / : * ? " &lt; &gt; |</b>.</li></ul>
<h3>2. Atalhos do Windows</h3>
<div class="scroll"><table class="mini"><tbody>
<tr><td><b>Win + E</b>: Explorador de Arquivos</td><td><b>Win + D</b>: mostrar área de trabalho</td></tr>
<tr><td><b>Win + L</b>: bloquear o computador</td><td><b>Alt + Tab</b>: alternar janelas</td></tr>
<tr><td><b>Ctrl + Shift + Esc</b>: Gerenciador de Tarefas</td><td><b>F2</b>: renomear</td></tr>
<tr><td><b>Alt + F4</b>: fechar janela</td><td><b>Win + V</b>: histórico da área de transferência</td></tr>
</tbody></table></div>
<h3>3. Word (versão em português)</h3>
<div class="scroll"><table class="mini"><tbody>
<tr><td><b>Ctrl + N</b>: negrito</td><td><b>Ctrl + I</b>: itálico</td><td><b>Ctrl + S</b>: sublinhado</td></tr>
<tr><td><b>Ctrl + B</b>: salvar</td><td><b>Ctrl + T</b>: selecionar tudo</td><td><b>Ctrl + P</b>: imprimir</td></tr>
<tr><td><b>Ctrl + E</b>: centralizar</td><td><b>Ctrl + J</b>: justificar</td><td><b>Ctrl + Enter</b>: quebra de página</td></tr>
</tbody></table></div>
<ul><li><b>Quebra de seção</b> permite orientação, margens ou cabeçalhos diferentes no mesmo documento.</li>
<li><b>Controlar alterações</b> (guia Revisão) registra as mudanças de cada revisor.</li>
<li><b>Mala direta</b> gera vários documentos personalizados a partir de uma lista de dados.</li>
<li><b>Sumário automático</b> depende dos <b>estilos de título</b> aplicados.</li></ul>`
}, [
{e:'No Windows, para excluir um arquivo definitivamente, sem enviá-lo para a Lixeira, usa-se o atalho',a:[
 ['Shift + Delete.','Correta. Exclui sem passar pela Lixeira.'],
 ['Ctrl + Delete, com o arquivo selecionado.','No Windows, esse atalho não tem a função de exclusão definitiva.'],
 ['Alt + Delete, com o arquivo selecionado.','Esse atalho não exclui arquivos definitivamente.'],
 ['Delete, com o arquivo selecionado.','Delete envia o arquivo para a Lixeira.'],
 ['Ctrl + Z, logo após selecionar o arquivo.','Ctrl + Z desfaz a última ação.']]},
{e:'No Word em português, o atalho Ctrl + N aplica',a:[
 ['negrito.','Correta. Na versão em português, N de negrito.'],
 ['um novo documento.','Na versão em inglês, Ctrl + N abre novo documento; em português, aplica negrito.'],
 ['sublinhado.','Sublinhado é Ctrl + S na versão em português.'],
 ['itálico.','Itálico é Ctrl + I.'],
 ['numeração de páginas.','Não há esse atalho padrão para numeração.']]},
]);

addTopico('inf', {
t: 'Internet, navegadores, redes e nuvem',
txt: '<p>Conceitos de <b>internet e redes</b> caem sempre: diferença entre internet, intranet e extranet, protocolos, navegação segura, armazenamento em nuvem e funções dos navegadores.</p>',
bizu: 'Protocolos: <b>HTTP/HTTPS</b> (páginas), <b>SMTP</b> (enviar e-mail), <b>POP3/IMAP</b> (receber e-mail), <b>FTP</b> (transferir arquivos), <b>DNS</b> (nome → IP).',
pega: 'Intranet é uma rede <b>privada</b> que usa as <b>mesmas tecnologias da internet</b> (navegador, HTTP). Ela pode até ser acessada de fora, por VPN, e continua sendo intranet.',
ap: `<h3>1. Redes</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Termo</th><th>O que é</th></tr></thead><tbody>
<tr><td><b>Internet</b></td><td>Rede mundial, pública</td></tr>
<tr><td><b>Intranet</b></td><td>Rede interna de uma organização, com as tecnologias da internet</td></tr>
<tr><td><b>Extranet</b></td><td>Parte da intranet liberada a parceiros externos</td></tr>
<tr><td><b>LAN / MAN / WAN</b></td><td>Rede local / metropolitana / de longa distância</td></tr>
<tr><td><b>IP</b></td><td>Endereço do dispositivo na rede (IPv4: 192.168.0.1; IPv6: mais longo)</td></tr>
<tr><td><b>Wi-Fi</b></td><td>Rede sem fio; proteja com senha forte (WPA2/WPA3)</td></tr>
</tbody></table></div>
<h3>2. Navegadores</h3>
<ul><li><b>Navegação anônima</b> (privativa): não grava histórico, cookies e formulários <b>no computador</b>, mas o site, o provedor e a empresa ainda podem ver o acesso.</li>
<li><b>Cookies</b>: pequenos arquivos que guardam preferências e sessões.</li>
<li><b>Cache</b>: cópia local de páginas para carregar mais rápido.</li>
<li>Atalhos: <b>Ctrl + T</b> nova aba; <b>Ctrl + Shift + T</b> reabrir aba fechada; <b>Ctrl + H</b> histórico; <b>Ctrl + D</b> favoritar; <b>F5</b> atualizar; <b>Ctrl + Shift + N</b> (Chrome e Edge) ou <b>Ctrl + Shift + P</b> (Firefox) janela anônima.</li></ul>
<h3>3. Computação em nuvem</h3>
<ul><li>Armazenamento e programas acessados pela internet (Google Drive, OneDrive, Dropbox).</li>
<li>Modelos: <b>SaaS</b> (software como serviço, ex.: Gmail), <b>PaaS</b> (plataforma), <b>IaaS</b> (infraestrutura).</li>
<li>Vantagens: acesso de qualquer lugar e sincronização. Riscos: depende de conexão e exige cuidado com o compartilhamento de links.</li></ul>
<h3>4. Busca na internet (operadores do Google)</h3>
<p><b>"frase exata"</b> entre aspas; <b>-palavra</b> exclui; <b>site:pm.ba.gov.br</b> busca só no site; <b>filetype:pdf</b> busca só arquivos PDF.</p>`
}, [
{e:'O protocolo utilizado para o envio de mensagens de correio eletrônico é o',a:[
 ['SMTP.','Correta. Simple Mail Transfer Protocol: envio.'],
 ['POP3.','POP3 é usado para receber (baixar) mensagens.'],
 ['IMAP.','IMAP é usado para acessar e sincronizar mensagens recebidas.'],
 ['FTP.','FTP é para transferência de arquivos.'],
 ['DNS.','DNS traduz nomes de domínio em endereços IP.']]},
{e:'Sobre a navegação anônima (privativa) nos navegadores, é correto afirmar que',a:[
 ['não guarda histórico no computador, mas o provedor e o site veem o acesso.','Correta. A privacidade é só local.'],
 ['torna o usuário invisível para o provedor de internet e para os sites.','O provedor e o site continuam registrando o acesso.'],
 ['impede a instalação de qualquer vírus ou programa malicioso durante a navegação.','Não protege contra malware.'],
 ['apaga automaticamente os arquivos baixados assim que a janela é fechada.','Os downloads permanecem no computador.'],
 ['criptografa todo o tráfego, funcionando como uma VPN.','Não criptografa o tráfego; isso é função de VPN/HTTPS.']]},
]);
