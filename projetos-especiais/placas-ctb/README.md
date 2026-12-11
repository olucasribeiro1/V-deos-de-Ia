# Placas do CTB: Regulamentação × Advertência (vídeo didático)

## Arquivos
| Arquivo | O que é |
|---|---|
| `roteiro_e_locucao.md` | Locução PT-BR com marcação de tempo, visual e textos de apoio, mais a checagem de precisão (CTB / MBST) |
| `storyboard_e_prompts_visuais.md` | Cena a cena: composição, paleta, placas por código oficial e prompts visuais prontos |
| `video-engine/src/placas/` | Implementação em **Remotion (React)** |

### Código (`video-engine/src/placas/`)
| Arquivo | Função |
|---|---|
| `signs.tsx` | Biblioteca de placas em SVG: R-1, R-2, R-6a, R-6c, R-7, R-19, R-37, A-1a, A-12, A-18, A-19, A-21a, A-28, A-29 e os moldes R e A |
| `scenes.tsx` | As 18 tomadas, de C1 (gancho) a C9 (regra de ouro), incluindo os 2 cartões de simulado |
| `timeline.ts` | Tempo de cada bloco da locução e âncoras por palavra (`at('r6','R-6c')`). Por enquanto a locução é distribuída por bloco (modo prévia) |
| `captions.tsx` | Legenda palavra a palavra em caixa alta, com palavras-chave em amarelo |
| `Placas.tsx` | Composição `PlacasCTB` (1080×1920, 30 fps, ~77 s), com a lista de cortes ancorada nas palavras |

## Como rodar
```bash
cd video-engine
npm install                       # uma vez
npx remotion studio src/index.ts  # abre o editor e mostra a composição "PlacasCTB"
# prévia sem áudio:
npx remotion render src/index.ts PlacasCTB out/placas/placas-ctb-previa.mp4 --codec=h264 --muted
```

O Chromium já está configurado em `remotion.config.ts`.

## Depois que o roteiro for aprovado
1. **Gerar a narração** (voz Will, ElevenLabs) com o texto da coluna "Locução" e conferir com speech-to-text.
2. **Montar o timing:** salvar `timing.json` com o tempo de cada palavra e trocar o `LOC`/`spread()` de `timeline.ts` pela leitura desse arquivo. Os cortes e animações usam `at(linha, palavra)`, então se reajustam sozinhos.
3. **Mixar e finalizar:** narração, trilha da biblioteca e efeitos em `public/placas/mix.wav`. Depois renderizar com `withAudio` e juntar no ffmpeg.
