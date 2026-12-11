(window.APOSTILA=window.APOSTILA||{}).inf=[
/* 0 — Segurança */
`<h3>1. Os pilares da segurança da informação</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Princípio</th><th>Garante que</th><th>Exemplo de ataque</th></tr></thead><tbody>
<tr><td><b>Confidencialidade</b></td><td>Só quem tem autorização acessa</td><td>Vazamento de dados</td></tr>
<tr><td><b>Integridade</b></td><td>A informação não foi alterada indevidamente</td><td>Adulteração de registros</td></tr>
<tr><td><b>Disponibilidade</b></td><td>A informação está acessível quando necessário</td><td>Ataque DDoS, ransomware</td></tr>
<tr><td><b>Autenticidade</b></td><td>A origem é verdadeira</td><td>Falsificação de remetente</td></tr>
<tr><td><b>Não repúdio</b></td><td>O autor não pode negar a autoria</td><td>(garantido por assinatura digital)</td></tr>
</tbody></table></div>
<p>Bizu: <b>CID</b> (Confidencialidade, Integridade, Disponibilidade) + Autenticidade = "DICA".</p>
<h3>2. Malwares</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Tipo</th><th>Característica que a banca cobra</th></tr></thead><tbody>
<tr><td><b>Vírus</b></td><td>Precisa de um <b>hospedeiro</b> (arquivo/programa) e da <b>execução</b> pelo usuário para se propagar</td></tr>
<tr><td><b>Worm</b></td><td>Propaga-se <b>sozinho</b> pela rede, explorando falhas, <b>sem hospedeiro</b>; consome recursos</td></tr>
<tr><td><b>Cavalo de Troia (trojan)</b></td><td>Parece um programa legítimo, mas executa funções maliciosas</td></tr>
<tr><td><b>Ransomware</b></td><td><b>Criptografa</b> os dados e exige <b>resgate</b>; a defesa principal é o <b>backup</b></td></tr>
<tr><td><b>Spyware</b></td><td>Espiona e envia informações. Subtipos: <b>keylogger</b> (teclas) e <b>screenlogger</b> (tela e cliques)</td></tr>
<tr><td><b>Backdoor</b></td><td>Abre uma "porta dos fundos" para acesso remoto futuro</td></tr>
<tr><td><b>Bot / botnet</b></td><td>Computador "zumbi" controlado remotamente; redes de bots fazem DDoS e spam</td></tr>
<tr><td><b>Rootkit</b></td><td>Esconde a presença do invasor e de outros malwares no sistema</td></tr>
<tr><td><b>Adware</b></td><td>Exibe propaganda indesejada</td></tr>
</tbody></table></div>
<h3>3. Golpes (engenharia social)</h3>
<ul>
<li><b>Phishing</b>: mensagem falsa (e-mail, SMS, WhatsApp) que se passa por instituição confiável para roubar dados. Variantes: <b>smishing</b> (SMS), <b>vishing</b> (voz/telefone), <b>spear phishing</b> (direcionado a uma pessoa).</li>
<li><b>Pharming</b>: redireciona o usuário para um site falso <b>mesmo digitando o endereço correto</b> (envenenamento de DNS).</li>
<li><b>Engenharia social</b>: explorar a confiança das pessoas, sem técnica sofisticada.</li>
<li><b>Golpe do falso parente / falso funcionário do banco</b>, <b>golpe do Pix</b>, clonagem de WhatsApp: temas de ocorrência policial atual.</li>
</ul>
<h3>4. Defesas</h3>
<ul>
<li><b>Antivírus</b>: detecta e remove malwares.</li>
<li><b>Firewall</b>: filtra o <b>tráfego de rede</b> segundo regras; <b>não</b> é antivírus e não remove vírus.</li>
<li><b>Autenticação em dois fatores (2FA)</b>: algo que você sabe (senha) + algo que você tem (celular, token) ou é (biometria).</li>
<li><b>Backup</b>: cópia de segurança, preferencialmente fora do equipamento (regra 3-2-1: 3 cópias, 2 mídias, 1 fora do local).</li>
<li><b>Criptografia</b>: simétrica (mesma chave) e assimétrica (chave pública e privada). <b>Assinatura digital</b> garante autenticidade, integridade e não repúdio.</li>
<li><b>HTTPS</b> e o cadeado: conexão criptografada, mas <b>não garante</b> que o site seja honesto.</li>
<li><b>VPN</b>: túnel criptografado sobre a internet.</li>
</ul>
<h3>5. LGPD (Lei 13.709/2018), em uma linha</h3>
<p>Protege dados pessoais; dados <b>sensíveis</b> incluem origem racial, religião, opinião política, saúde, biometria. A ANPD fiscaliza. Segurança pública tem regras próprias (a LGPD não se aplica integralmente a ela).</p>`,

/* 1 — Planilhas, e-mail, internet */
`<h3>1. Planilhas (Excel / LibreOffice Calc)</h3>
<ul><li>Toda fórmula começa com <b>=</b> (também aceita + ou −).</li><li>Intervalo: <b>A1:A10</b> (de A1 até A10). União: <b>A1;A10</b> (só os dois).</li></ul>
<div class="scroll"><table class="mini"><thead><tr><th>Função</th><th>Faz</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>SOMA</td><td>Soma</td><td>=SOMA(A1:A5)</td></tr>
<tr><td>MÉDIA</td><td>Média aritmética (ignora células vazias)</td><td>=MÉDIA(B1:B10)</td></tr>
<tr><td>MÁXIMO / MÍNIMO</td><td>Maior / menor valor</td><td>=MÁXIMO(C1:C9)</td></tr>
<tr><td>CONT.NÚM</td><td>Conta células com <b>números</b></td><td>=CONT.NÚM(A1:A20)</td></tr>
<tr><td>CONT.VALORES</td><td>Conta células <b>não vazias</b></td><td>=CONT.VALORES(A1:A20)</td></tr>
<tr><td>CONT.SE</td><td>Conta com condição</td><td>=CONT.SE(A1:A20;"&gt;7")</td></tr>
<tr><td>SOMASE</td><td>Soma com condição</td><td>=SOMASE(A1:A9;"Salvador";B1:B9)</td></tr>
<tr><td>SE</td><td>Teste lógico</td><td>=SE(B2&gt;=7;"Aprovado";"Reprovado")</td></tr>
<tr><td>PROCV</td><td>Busca vertical em tabela</td><td>=PROCV(valor;tabela;coluna;0)</td></tr>
<tr><td>ARRED</td><td>Arredonda</td><td>=ARRED(3,567;1) → 3,6</td></tr>
</tbody></table></div>
<h3>2. Referências: relativa, absoluta e mista</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Tipo</th><th>Escrita</th><th>Ao copiar a fórmula</th></tr></thead><tbody>
<tr><td>Relativa</td><td>A1</td><td>Linha e coluna mudam</td></tr>
<tr><td>Absoluta</td><td>$A$1</td><td>Nada muda</td></tr>
<tr><td>Mista</td><td>$A1 ou A$1</td><td>Só muda o que não tem $</td></tr>
</tbody></table></div>
<div class="ex"><b>Exemplo:</b> em C1 está =A1*$B$1. Copiando para C3, vira =A3*$B$1 (a linha de A muda 2 posições; o $B$1 fica fixo).</div>
<p><b>Ordem das operações</b>: parênteses, potência (^), multiplicação/divisão, soma/subtração. =2+3*2 dá <b>8</b>; =(2+3)*2 dá 10. Erros comuns: <b>#DIV/0!</b> (divisão por zero), <b>#NOME?</b> (função escrita errado), <b>#REF!</b> (referência inválida), <b>#VALOR!</b> (tipo errado).</p>
<h3>3. E-mail</h3>
<ul><li><b>Para</b>: destinatário principal. <b>Cc</b> (cópia): todos veem. <b>Cco</b> (cópia oculta): os demais <b>não veem</b> quem está em Cco.</li><li><b>Responder</b>: só ao remetente. <b>Responder a todos</b>: remetente e todos em Para/Cc (nunca a quem estava em Cco). <b>Encaminhar</b>: envia a mensagem (com anexos) a outra pessoa.</li><li>Protocolos: <b>SMTP</b> envia; <b>POP3</b> baixa (em geral, apaga do servidor); <b>IMAP</b> sincroniza, mantém no servidor.</li></ul>
<h3>4. Internet e redes</h3>
<ul><li><b>URL</b>: https://www.exemplo.gov.br/pagina. <b>HTTP</b> transfere páginas; <b>HTTPS</b> com criptografia (TLS).</li><li><b>DNS</b>: traduz nomes (www.pm.ba.gov.br) em endereços IP.</li><li><b>Internet</b> (pública), <b>intranet</b> (rede interna da organização, usa as mesmas tecnologias), <b>extranet</b> (parte da intranet acessível a parceiros externos).</li><li><b>Nuvem</b>: armazenamento e serviços via internet (Google Drive, OneDrive).</li><li>Navegação anônima: não grava histórico <b>no computador</b>, mas não esconde o acesso do provedor ou do site.</li></ul>
<h3>5. Atalhos clássicos (Windows e Office)</h3>
<p>Ctrl+C copiar; Ctrl+X recortar; Ctrl+V colar; Ctrl+Z desfazer; Ctrl+Y refazer; Ctrl+S salvar; Ctrl+P imprimir; Ctrl+F localizar; Ctrl+A selecionar tudo (Word em português: Ctrl+T); Alt+Tab alternar janelas; Win+L bloquear; Win+E Explorador de Arquivos; Win+D área de trabalho.</p>`
];
