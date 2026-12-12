/* MATEMÁTICA: tópicos novos. Alternativa correta = primeira (c:0). */
addTopico('mat', {
t: 'Números: frações, MMC, MDC e divisibilidade',
txt: '<p>É a base de tudo. Aparece sozinho em problemas de <b>escala de serviço</b> (MMC), <b>divisão em grupos iguais</b> (MDC) e <b>partes de um todo</b> (frações), e dentro de questões de porcentagem e razão.</p>',
bizu: '<b>MMC</b> responde "<b>quando</b> os eventos coincidem de novo?" (escalas, ciclos). <b>MDC</b> responde "qual o <b>maior</b> tamanho para dividir em partes iguais, sem sobra?".',
pega: 'Em fração de fração, a segunda fração é sobre o que <b>sobrou</b>, não sobre o total: gastou 1/3 e depois 1/4 do restante = 1/3 + 1/4 × 2/3 = 1/2 do total.',
ap: `<h3>1. MMC e MDC</h3>
<p><b>Fatoração simultânea</b>: divida os números pelos primos (2, 3, 5, 7...). O <b>MMC</b> é o produto de <b>todos</b> os divisores; o <b>MDC</b>, o produto só dos que dividiram <b>todos ao mesmo tempo</b>.</p>
<div class="ex"><b>Escala (MMC):</b> um policial tira serviço a cada 6 dias e outro a cada 8. Se trabalharam juntos hoje, voltam a coincidir em MMC(6, 8) = <b>24 dias</b>.<br><b>Grupos (MDC):</b> há 36 soldados e 48 cabos. Para formar equipes iguais, sem misturar, com o maior número possível de integrantes: MDC(36, 48) = <b>12</b> por equipe, totalizando 3 + 4 = 7 equipes.</div>
<p>Propriedade útil: MMC(a, b) × MDC(a, b) = a × b.</p>
<h3>2. Critérios de divisibilidade</h3>
<div class="scroll"><table class="mini"><tbody>
<tr><td><b>2</b>: termina em par</td><td><b>3</b>: soma dos algarismos divisível por 3</td></tr>
<tr><td><b>4</b>: dois últimos algarismos divisíveis por 4</td><td><b>5</b>: termina em 0 ou 5</td></tr>
<tr><td><b>6</b>: divisível por 2 e por 3</td><td><b>9</b>: soma dos algarismos divisível por 9</td></tr>
<tr><td colspan="2"><b>10</b>: termina em 0</td></tr>
</tbody></table></div>
<h3>3. Frações</h3>
<ul><li><b>Somar/subtrair</b>: iguale os denominadores pelo MMC. 1/4 + 1/6 = 3/12 + 2/12 = <b>5/12</b>.</li>
<li><b>Multiplicar</b>: numerador × numerador, denominador × denominador.</li>
<li><b>Dividir</b>: conserve a primeira e multiplique pelo <b>inverso</b> da segunda.</li>
<li><b>"Fração de"</b> = multiplicação: 3/5 de 200 = 120.</li></ul>
<div class="ex"><b>Problema de sobra:</b> de um efetivo, 2/5 foram para o patrulhamento e 1/3 do restante para a guarda. Sobraram 40 policiais. Restante após o patrulhamento: 3/5. Guarda: 1/3 × 3/5 = 1/5. Sobra: 3/5 − 1/5 = 2/5 do total = 40 → total = <b>100</b>.</div>
<h3>4. Conjuntos numéricos</h3>
<p>ℕ (naturais) ⊂ ℤ (inteiros) ⊂ ℚ (racionais: frações e dízimas periódicas) ⊂ ℝ (reais). Irracionais: √2, π (dízimas não periódicas). Dízima periódica vira fração: 0,333... = 1/3; 0,1212... = 12/99 = 4/33.</p>`
}, [
{e:'Dois policiais tiram serviço, um a cada 4 dias e outro a cada 6 dias. Se trabalharam juntos em 1º de março, voltarão a trabalhar juntos em',a:[
 ['13 de março.','Correta. MMC(4, 6) = 12 dias depois de 1º de março.'],
 ['11 de março.','Somou 4 + 6 = 10 dias; o correto é o MMC, 12 dias.'],
 ['25 de março.','Multiplicou 4 × 6 = 24; o correto é o MMC, 12.'],
 ['12 de março.','O MMC é 12, mas são 12 dias depois de 1º de março: dia 13.'],
 ['3 de março.','Usou o MDC (2); a coincidência pede o MMC.']],
 p:'Some o MMC à data inicial: 1 + 12 = 13. Muita gente marca "12 de março".'},
{e:'Uma viatura gastou 1/4 do combustível pela manhã e 1/3 do restante à tarde. Que fração do tanque sobrou?',a:[
 ['1/2','Correta. Restante após a manhã: 3/4. À tarde: 1/3 × 3/4 = 1/4. Sobra: 3/4 − 1/4 = 1/2.'],
 ['5/12','Calculou 1 − (1/4 + 1/3), tomando 1/3 do total, e não do restante.'],
 ['7/12','Somou 1/4 + 1/3 e considerou isso como a sobra.'],
 ['2/3','Considerou só o gasto da tarde sobre o total.'],
 ['1/4','Esse é o consumo da tarde, não a sobra.']]},
]);

addTopico('mat', {
t: 'Equações e inequações do 1º e do 2º grau',
txt: '<p>Quase todo problema de matemática da prova vira uma equação. O trabalho é <b>traduzir o texto</b> em equação e resolvê-la sem erro de sinal. A UNEB também cobra o estudo do sinal em inequações simples.</p>',
bizu: 'Ao multiplicar ou dividir uma <b>inequação</b> por número <b>negativo</b>, <b>inverta</b> o sinal: −2x &gt; 6 → x &lt; −3.',
pega: 'Em "o dobro de um número menos 5", a expressão é 2x − 5. Em "o dobro da diferença entre um número e 5", é 2(x − 5). A vírgula e o "da" mudam tudo.',
ap: `<h3>1. Traduzindo o texto</h3>
<div class="scroll"><table class="mini"><thead><tr><th>Texto</th><th>Expressão</th></tr></thead><tbody>
<tr><td>o dobro de um número</td><td>2x</td></tr>
<tr><td>a metade de um número</td><td>x/2</td></tr>
<tr><td>o triplo de um número somado a 4</td><td>3x + 4</td></tr>
<tr><td>o quadrado de um número</td><td>x²</td></tr>
<tr><td>dois números consecutivos</td><td>x e x + 1</td></tr>
<tr><td>a soma de dois números é 30</td><td>x + y = 30</td></tr>
</tbody></table></div>
<h3>2. Equação do 1º grau</h3>
<p>Isole x fazendo a <b>operação inversa</b> nos dois lados.</p>
<div class="ex"><b>Exemplo:</b> o salário de um aluno-oficial mais o triplo dele dá R$ 10.523,32. 4x = 10.523,32 → x = <b>R$ 2.630,83</b>.</div>
<h3>3. Equação do 2º grau</h3>
<ul><li><b>Bhaskara</b>: Δ = b² − 4ac; x = (−b ± √Δ)/2a.</li>
<li><b>Soma e produto</b> (atalho): x₁ + x₂ = −b/a; x₁ · x₂ = c/a. Para x² − 7x + 12 = 0: dois números que somam 7 e multiplicam 12 → <b>3 e 4</b>.</li>
<li><b>Incompletas</b>: x² − 9 = 0 → x = ±3; x² − 5x = 0 → x(x − 5) = 0 → x = 0 ou x = 5.</li></ul>
<div class="ex"><b>Problema:</b> um terreno retangular tem 60 m² e o comprimento é 4 m maior que a largura. x(x + 4) = 60 → x² + 4x − 60 = 0 → raízes 6 e −10. Medida não pode ser negativa: largura <b>6 m</b>, comprimento <b>10 m</b>.</div>
<h3>4. Inequações</h3>
<ul><li>1º grau: resolva como equação, invertendo o sinal se multiplicar/dividir por negativo.</li>
<li>2º grau: ache as raízes e use a concavidade. Para a &gt; 0, a expressão é <b>negativa entre as raízes</b> e positiva fora delas.</li></ul>
<div class="ex">x² − 5x + 6 &lt; 0 → raízes 2 e 3; a &gt; 0 → negativa entre as raízes: <b>2 &lt; x &lt; 3</b>.</div>`
}, [
{e:'A soma de dois números consecutivos é 47. O produto desses números é',a:[
 ['552','Correta. x + (x + 1) = 47 → x = 23; 23 × 24 = 552.'],
 ['529','Calculou 23 × 23, esquecendo que os números são diferentes.'],
 ['506','Calculou 22 × 23: errou o primeiro número.'],
 ['576','Calculou 24 × 24.'],
 ['47','Essa é a soma, não o produto.']]},
{e:'O conjunto solução da inequação 3 − 2x &gt; 9, nos reais, é',a:[
 ['x &lt; −3','Correta. −2x &gt; 6 → dividindo por −2 e invertendo o sinal: x &lt; −3.'],
 ['x &gt; −3','Esqueceu de inverter o sinal ao dividir por número negativo.'],
 ['x &gt; 3','Errou o sinal do resultado e não inverteu a desigualdade.'],
 ['x &lt; 3','Errou o sinal do resultado.'],
 ['x &gt; 6','Não dividiu por −2.']],
 p:'Dividiu por negativo, inverte o sinal. É exatamente o que a banca testa.'},
]);

addTopico('mat', {
t: 'Matemática financeira: juros simples e compostos',
txt: '<p>Aparece com frequência ligada a situações do cotidiano: empréstimos, parcelamentos, rendimentos. A prova cobra a diferença entre <b>juros simples</b> (sobre o capital inicial) e <b>compostos</b> (juros sobre juros), além de descontos e acréscimos sucessivos.</p>',
bizu: 'Taxa e tempo precisam estar na <b>mesma unidade</b>. Taxa ao mês com tempo em anos? Converta o tempo para meses antes de calcular.',
pega: 'No mesmo prazo e taxa, juros compostos rendem <b>mais</b> que simples quando o tempo é maior que 1 período; no 1º período, rendem <b>igual</b>.',
ap: `<h3>1. Juros simples</h3>
<p><b>J = C · i · t</b> e <b>M = C + J = C(1 + i·t)</b>. Os juros de cada período são sempre iguais (crescimento linear).</p>
<div class="ex">R$ 2.000 a 3% ao mês, por 5 meses: J = 2.000 × 0,03 × 5 = <b>R$ 300</b>; M = R$ 2.300.</div>
<h3>2. Juros compostos</h3>
<p><b>M = C · (1 + i)ᵗ</b>. A cada período, os juros incidem sobre o montante anterior (crescimento exponencial).</p>
<div class="ex">R$ 2.000 a 10% ao mês, por 3 meses: M = 2.000 × 1,1³ = 2.000 × 1,331 = <b>R$ 2.662</b>. Em juros simples seriam R$ 2.600.</div>
<p>Potências úteis: 1,1² = 1,21; 1,1³ = 1,331; 1,2² = 1,44; 1,05² = 1,1025.</p>
<h3>3. Comparação rápida</h3>
<div class="scroll"><table class="mini"><thead><tr><th></th><th>Simples</th><th>Compostos</th></tr></thead><tbody>
<tr><td>Base dos juros</td><td>Capital inicial</td><td>Montante do período anterior</td></tr>
<tr><td>Crescimento</td><td>Linear (PA)</td><td>Exponencial (PG)</td></tr>
<tr><td>Uso típico</td><td>Questões didáticas, curto prazo</td><td>Bancos, financiamentos, investimentos</td></tr>
</tbody></table></div>
<h3>4. Taxas equivalentes e proporcionais</h3>
<ul><li>Em juros <b>simples</b>, taxas <b>proporcionais</b>: 2% ao mês = 24% ao ano.</li><li>Em juros <b>compostos</b>, taxas <b>equivalentes</b>: 10% ao mês ≠ 120% ao ano; (1,1)¹² − 1 ≈ 213,8% ao ano.</li></ul>`
}, [
{e:'Um capital de R$ 5.000 foi aplicado a juros simples de 2% ao mês durante 1 ano. O montante ao final do período é',a:[
 ['R$ 6.200','Correta. J = 5.000 × 0,02 × 12 = 1.200; M = 6.200.'],
 ['R$ 5.100','Usou 1 como tempo, sem converter 1 ano em 12 meses.'],
 ['R$ 1.200','Esse é o valor dos juros, não o montante.'],
 ['R$ 6.341','Calculou juros compostos (5.000 × 1,02¹²), mas a questão pede simples.'],
 ['R$ 6.000','Contou 10 meses em vez de 12 (5.000 × 0,02 × 10 = 1.000).']]},
{e:'Aplicando R$ 1.000 a juros compostos de 10% ao mês, o montante após 2 meses é',a:[
 ['R$ 1.210','Correta. 1.000 × 1,1² = 1.000 × 1,21.'],
 ['R$ 1.200','Esse seria o resultado em juros simples.'],
 ['R$ 1.100','Esse é o montante após apenas 1 mês.'],
 ['R$ 1.331','Esse é o montante após 3 meses.'],
 ['R$ 1.020','Usou a taxa de 1% em vez de 10%.']]},
]);
