# Progresso

## Etapa 0. Preparação e ferramentas: ESBOÇADA, NÃO VERIFICADA

Feito numa sessão na nuvem, sem Roblox Studio disponível. Nada abaixo foi testado no Studio.

Criado:
- `CLAUDE.md`, `PROMPT.md`, `PROGRESS.md`, `README.md`, `.gitignore`
- `default.project.json` (Rojo): Shared em ReplicatedStorage, Server em ServerScriptService, Client em StarterPlayerScripts, `ServerStorage/Maps` e `Workspace` com `$ignoreUnknownInstances`
- `rokit.toml` vazio (preencher com `rokit add`, versões não foram fixadas daqui para não inventar números)
- `selene.toml`, `stylua.toml`
- Esqueleto `src/shared`, `src/server/Systems`, `src/server/MapBuilders`, `src/client/Controllers`, `src/client/UI`, `tools/`
- Bootstrap em duas fases: `src/server/init.server.luau` e `src/client/init.client.luau` carregam todo ModuleScript filho de `Systems` / `Controllers`, chamam `init()` em todos e depois `start()` em todos
- Um sistema e um controller de exemplo (`BootSystem`, `BootController`) que imprimem a linha de boot
- `src/shared/Config.luau` com `GameName = "VERTICE"` e a fórmula de XP

Falta para fechar a Etapa 0 (no PC):
1. Instalar Rokit, depois `rokit add rojo-rbx/rojo`, `rokit add Kampfkarren/selene`, `rokit add JohnnyMorganz/StyLua` (e Wally se necessário)
2. Ligar MCP do Studio e BloxForge (seção 3 do PROMPT.md)
3. `rojo serve` + plugin do Rojo conectado
4. `start_stop_play` e conferir no console: `[VERTICE] server boot ok` e `[VERTICE] client boot ok`
5. `selene src` e `stylua --check src` passando
6. Commit e atualizar este arquivo
