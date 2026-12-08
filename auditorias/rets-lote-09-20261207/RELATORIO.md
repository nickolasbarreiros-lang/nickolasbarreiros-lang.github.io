# RETS 1.0 — Lote 09 — 07/12/2026 (6 fichas — correção de dados na adubação)

- **Main:** SHA inicial `6df28fa`, final `fd9c07c` (6 commits). **Branch:** `layout-v5-1-rets`.
- **Autorização do responsável (07/12):** corrigir o campo `adubacao` das 6 fichas e refazer a RETS.
- **Correção de dados:** removidas do campo `adubacao` as linhas de recomendação de recipiente (resquício do ranking 🥇🥈🥉), que o `orquidea.html` exibia como blocos extras "Orientações de adubação". Os 4 blocos (Orgânica, Mineral, Foliar, Bioestimulantes), com doses, produtos e períodos, ficaram intactos. As linhas eram redundantes com as alternativas de cultivo; só a recomendação "Evite recipientes grandes (ou fundos)" foi aproveitada, na alternativa Vaso de Barro de rodriguezia-lanceolata e oncidium-pumilum.
- **RETS:** com a adubação corrigida, o cultivo passou a ficar longo demais (2–7 linhas) e foi sintetizado. Na zygolum-louisendorf, os acréscimos do lote 05 foram reduzidos e saiu a referência interna "As quatro opções abaixo…".

| Ficha | Linhas removidas da adubação | Altura adubação (1280) | A | T antes → depois (resumo+método) | D1280 | D1440 | Mobile 390 | Status | Commit main |
|---|---:|---|---:|---|---|---|---|---|---|
| miltonia-clowesii | 2 | 980.2 → 738.3 | 192 | 171 → 132 (53+79) | -187.4 → **-10.5** | -186.4 → **-9.5** | ok | aprovada | `2765e08` |
| rodriguezia-lanceolata | 3 | 1011.3 → 670.9 | 160 | 167 → 107 (54+53) | -218.5 → **-7.4** | -216.7 → **-7.4** | ok | aprovada | `7558cb2` |
| oncidium-pumilum | 3 | 1033.8 → 715.9 | 180 | 169 → 132 (59+73) | -240.9 → **-9.5** | -239.2 → **-8.4** | ok | aprovada | `2fc20b5` |
| rodriguezia-venusta | 3 | 1033.8 → 693.4 | 161 | 171 → 112 (40+72) | -240.9 → **-8.7** | -239.9 → **-7.7** | ok | aprovada | `70ef223` |
| oncidium-twinkle | 3 | 1033.8 → 693.4 | 178 | 177 → 143 (56+87) | -268.9 → **6.5** | -268.9 → **6.5** | ok | aprovada | `52cef7f` |
| zygolum-louisendorf | 1 | 836.8 → 693.4 | 175 | 224 → 141 (71+70) | 3.3 → **-4.1** | -7.3 → **-14.7** | ok | aprovada | `fd9c07c` |

## Observações
- zygolum-louisendorf: D1440 = −14,7 px, margem de 0,3 px. Nenhuma variação de redação melhorou a largura de 1440 sem reprovar a de 1280; aprovada no critério, com margem registrada.
- rodricidium permanece como exceção geométrica, por decisão do responsável.

## Inventário final RETS (07/12/2026)
155/156 fichas com layout V5 aprovadas; 1 exceção (rodricidium); laelia-gloriosa sem layout V5 (fora do escopo).
