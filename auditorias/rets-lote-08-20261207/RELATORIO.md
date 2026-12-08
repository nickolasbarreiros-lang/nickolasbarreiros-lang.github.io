# RETS 1.0 — Lote 08 — 07/12/2026 (15 fichas)

- **Main:** SHA inicial `80919b8`, final `6df28fa` (13 commits). **Branch:** `layout-v5-1-rets`.
- **13 fichas longas** (7–10 linhas acima da meta): sínteses próximas do piso FMO (resumo 35–44, método 37–50 palavras).
- **2 fichas retidas** (miltonia-clowesii e rodriguezia-lanceolata): a proposta RETS passava na medição (6,9/7,6 e −2,7/−1,0 px), mas exigia acrescentar cerca de 100–120 palavras ao cultivo para compensar um **erro de dados no painel de adubação**. Não foram publicadas.

## Erro de dados — campo `adubacao`
Em 6 fichas, o campo `adubacao` contém linhas de recomendação de recipiente (resquício do ranking 🥇🥈🥉) após os 4 blocos. O `orquidea.html` (linha ~127) as exibe como blocos extras "Orientações de adubação", contra a norma V5 de 4 blocos, e isso infla a altura da adubação:
- miltonia-clowesii (2 linhas extras), rodriguezia-lanceolata (3), oncidium-pumilum (3), rodriguezia-venusta (3), oncidium-twinkle (3), zygolum-louisendorf (1; publicada no lote 05 com o cultivo ampliado para compensar).
Correção sugerida (decisão do responsável): mover essas linhas para as alternativas de cultivo ou removê-las do campo `adubacao`. Depois, refazer a RETS das 6 fichas.

| Ficha | A | T antes → depois (resumo+método) | C | Altura natural cultivo/adubação (1280) | D1280 | D1440 | Mobile 390 | Integridade | Evidência | Status | Commit main | Deploy |
|---|---:|---|---:|---|---|---|---|---|---|---|---|---|
| octomeria-micrantha | 127 | 162 → 94 (44+50) | 26 | 682.1 / 626 | 145.4 → **-5.7** | 123.6 → **-5.7** | ok | só os 2 campos | `capturas/` | aprovada | `6992780` | ver abaixo |
| specklinia-grobyi | 119 | 166 → 79 (36+43) | 25 | 682.1 / 626 | 145.4 → **-5.7** | 146.1 → **-4.7** | ok | só os 2 campos | `capturas/` | aprovada | `5137e80` | ver abaixo |
| jacquiniella-globosa | 126 | 171 → 87 (41+46) | 26 | 692.7 / 626 | 155.7 → **4.9** | 134.2 → **4.9** | ok | só os 2 campos | `capturas/` | aprovada | `e397ec7` | ver abaixo |
| lockhartia-lunifera | 129 | 167 → 84 (38+46) | 27 | 692.7 / 626 | 156 → **4.9** | 145.4 → **-5.7** | ok | só os 2 campos | `capturas/` | aprovada | `85600e4` | ver abaixo |
| ornithocephalus-myrticola | 127 | 164 → 87 (37+50) | 28 | 692.7 / 626 | 156 → **4.9** | 156 → **4.9** | ok | só os 2 campos | `capturas/` | aprovada | `83ec209` | ver abaixo |
| dichaea-cogniauxiana | 127 | 168 → 88 (43+45) | 27 | 682.1 / 626 | 166.8 → **-5.7** | 145.1 → **-5.7** | ok | só os 2 campos | `capturas/` | aprovada | `20d3733` | ver abaixo |
| dichaea-pendula | 126 | 167 → 92 (42+50) | 27 | 682.1 / 626 | 166.8 → **-5.7** | 123.6 → **-5.7** | ok | só os 2 campos | `capturas/` | aprovada | `3d128b8` | ver abaixo |
| isabelia-pulchella | 124 | 171 → 83 (38+45) | 24 | 682.1 / 626 | 166.8 → **-5.7** | 145.4 → **-5.7** | ok | só os 2 campos | `capturas/` | aprovada | `c44e013` | ver abaixo |
| isabelia-virginalis | 127 | 165 → 80 (37+43) | 25 | 682.1 / 626 | 166.8 → **-5.7** | 123.6 → **-5.7** | ok | só os 2 campos | `capturas/` | aprovada | `bd6fa05` | ver abaixo |
| dryadella-liliputiana | 119 | 171 → 75 (38+37) | 25 | 682.1 / 626 | 166.8 → **-5.7** | 167.5 → **-4.7** | ok | só os 2 campos | `capturas/` | aprovada | `06d15db` | ver abaixo |
| dryadella-aviceps | 118 | 168 → 83 (37+46) | 25 | 682.1 / 626 | 166.8 → **-5.7** | 167.8 → **-5** | ok | só os 2 campos | `capturas/` | aprovada | `8735b9d` | ver abaixo |
| dinema-polybulbon | 114 | 191 → 76 (36+40) | 24 | 660.3 / 603.5 | 210.8 → **-5** | 210.8 → **-5** | ok | só os 2 campos | `capturas/` | aprovada | `db3f087` | ver abaixo |
| stelis-ciliaris | 120 | 197 → 85 (35+50) | 24 | 681.8 / 626 | 188.3 → **-6** | 210.8 → **-5** | ok | só os 2 campos | `capturas/` | aprovada | `6df28fa` | ver abaixo |
| miltonia-clowesii | 223 | 171 (sem alteração) | — | — | -187.4 (proposta: 6.9) | -186.4 (proposta: 7.6) | ok | — | `capturas/` + `propostas-retidas.json` | **retida — erro de dados na adubação** | — | — |
| rodriguezia-lanceolata | 197 | 167 (sem alteração) | — | — | -218.5 (proposta: -2.7) | -216.7 (proposta: -1) | ok | — | `capturas/` + `propostas-retidas.json` | **retida — erro de dados na adubação** | — | — |

## Totais
Selecionadas 15 · testadas 15 · aprovadas 13 · publicadas 13 · retidas 2 (erro de dados) · reprovadas 0.

## Inventário após o lote
150/156 aprovadas; 1 exceção (rodricidium); 5 pendentes por erro de dados (miltonia-clowesii, rodriguezia-lanceolata, oncidium-pumilum, rodriguezia-venusta, oncidium-twinkle); laelia-gloriosa sem layout V5.
