# VÉRTICE: regras do projeto

Especificação completa em `PROMPT.md`. Referências visuais em `referencias/`. Andamento em `PROGRESS.md`.

## Regras inegociáveis
1. Zero emojis: UI, código, comentários, commits, logs.
2. Nada com aparência padrão do Roblox. Todo visual passa por `UI/Theme` (tokens da seção 5 do PROMPT.md). Fonte Oswald, cantos retos, acento âmbar #F2A900.
3. Gratuito: nada de Robux, assinatura ou API paga. Se algo pedir pagamento, pare e pergunte.
4. Servidor é a autoridade: dano, munição, vida, XP, moeda, inventário, pontuação. Validar todo remote (tipo, faixa, NaN, permissão, plausibilidade) e aplicar rate limit. Nunca InvokeClient.
5. `--!strict` em todo arquivo Luau. Um Script de servidor (`src/server/init.server.luau`) e um LocalScript de cliente (`src/client/init.client.luau`); o resto é ModuleScript. Bootstrap em duas fases: `init()` em todos, depois `start()` em todos. Nada de `_G`.
6. Rojo é a fonte da verdade do código. `ServerStorage/Maps` e `Workspace` têm `$ignoreUnknownInstances` (conteúdo assado no Studio).
7. Strings de UI em pt-BR, todas no módulo `Locale`. Código e identificadores em inglês.
8. Mobile-first: tudo funciona por toque; 60 fps em aparelho bom, 30 estável em fraco.
9. Não inventar API do Roblox: confirmar com `execute_luau` ou documentação oficial.
10. Etapa só termina com: aceite cumprido, playtest MCP sem erro no console, captura conferida, commit, `PROGRESS.md` atualizado.
11. Entregas pequenas e verificáveis; parar ao fim de cada etapa e mostrar resumo + capturas ao dono.

## Comandos
- `rokit install` instala as ferramentas fixadas em `rokit.toml`.
- `rojo serve` sincroniza com o Studio (plugin do Rojo conectado).
- `selene src` e `stylua --check src` antes de cada commit.

## Estrutura
- `src/shared`: Types, Config, Locale, Util, defs de armas, veículos e missões.
- `src/server/Systems`: um módulo por sistema (cada um exporta `init` e `start`).
- `src/server/MapBuilders`: geradores determinísticos de mapas (assar via `execute_luau`).
- `src/client/Controllers`: um módulo por controller (cada um exporta `init` e `start`).
- `src/client/UI`: Theme, Glyphs e componentes.
