# VÉRTICE

FPS tático por partidas para Roblox (mobile-first). Código em Luau estrito, sincronizado com Rojo.

## Como começar no seu PC

1. Instale (grátis): Roblox Studio, Node.js 20+, Git, Claude Code.
2. No Studio: crie um place vazio, salve na nuvem e deixe aberto. Em Game Settings, Security, ligue «Allow HTTP Requests».
3. Clone este repositório (ou extraia o zip) numa pasta e abra o Claude Code nela.
4. Cole no Claude Code:

   > Leia CLAUDE.md, PROMPT.md e PROGRESS.md e veja as imagens em referencias/. A Etapa 0 foi esboçada sem Studio; termine a verificação dela (ferramentas, Rojo, playtest MCP) e siga as etapas do PROMPT.md.

## Estrutura

- `PROMPT.md`: especificação completa e etapas
- `CLAUDE.md`: regras que o Claude Code segue em toda sessão
- `PROGRESS.md`: andamento por etapa
- `referencias/`: 20 prints de referência, nomeados pela tela
- `src/`: código (shared, server, client)

## Comandos

```
rokit install
rojo serve
selene src
stylua --check src
```
