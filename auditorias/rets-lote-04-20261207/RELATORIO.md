# RETS 1.0 — Lote 04 — 07/12/2026 (15 fichas)

- **Main:** SHA inicial `c39ad72` (inclui os 3 commits do responsável na maxillaria-brasiliensis), final `0ac4e1b` (14 commits, um por ficha). **Branch:** `layout-v5-1-rets`.
- **Seleção:** maxillaria-brasiliensis, a pedido do responsável (a revisão FMO de 07/12 deixou o cultivo 80–102 px mais curto), mais as 14 não auditadas mais próximas da meta.
- **maxillaria-brasiliensis:** o resumo e o texto revisados pelo responsável foram mantidos integralmente. Só foram acrescentadas orientações compatíveis com a nova regra de rega: vaso pouco maior que a touceira, posição dos pseudobulbos antigos, fixação no enraizamento, observar a umidade interna antes de repetir a rega, preservar raízes aderidas, proteger o vaso do aquecimento.
- **pholidota-chinensis:** o resumo deixou de começar com texto de bastidor ("A foto de cultivo fornecida mostra exatamente…").

| Ficha | A | T antes → depois | C | Altura natural cultivo/adubação (1280) | D1280 | D1440 | Mobile 390 | Integridade | Evidência | Status | Commit main | Deploy |
|---|---:|---|---:|---|---|---|---|---|---|---|---|---|
| maxillaria-brasiliensis | 182 | 99 → 148 | 26 | 783.1 / 715.9 | -80.4 → **5.5** | -101.8 → **5.5** | ok | só os 2 campos | `capturas/` | aprovada | `b63d66a` | ver abaixo |
| cochleanthes-flabelliformis | 187 | 176 → 168 | 27 | 789.9 / 715.9 | 34 → **12.3** | 12.3 → **12.3** | ok | só os 2 campos | `capturas/` | aprovada | `387f46e` | ver abaixo |
| cyrtopodium-podophyllum | 215 | 175 → 157 | 30 | 822 / 760.8 | 42.6 → **-0.6** | 20.9 → **-0.6** | ok | só os 2 campos | `capturas/` | aprovada | `c5a183c` | ver abaixo |
| encyclia-alboxanthina | 189 | 170 → 156 | 31 | 804.8 / 738.3 | 26.5 → **4.7** | 49 → **5.5** | ok | só os 2 campos | `capturas/` | aprovada | `a292580` | ver abaixo |
| pholidota-chinensis | 190 | 185 → 171 | 28 | 805.1 / 738.3 | 26.5 → **5** | 49 → **5.8** | ok | só os 2 campos | `capturas/` | aprovada | `f8f2421` | ver abaixo |
| encyclia-mineirinha | 175 | 174 → 149 | 28 | 761.6 / 693.4 | 49.7 → **6.5** | 49.7 → **6.5** | ok | só os 2 campos | `capturas/` | aprovada | `5d2f2ab` | ver abaixo |
| miltonia-candida | 198 | 162 → 150 | 26 | 811.1 / 738.3 | 54.5 → **11** | 11.3 → **-10.5** | ok | só os 2 campos | `capturas/` | aprovada | `86b14ae` | ver abaixo |
| laelia-cinnabarina | 203 | 163 → 148 | 26 | 811.1 / 738.3 | 32.7 → **11** | 55.2 → **12** | ok | só os 2 campos | `capturas/` | aprovada | `b0c952c` | ver abaixo |
| coelogyne-ovalis-var-miniatum | 193 | 168 → 152 | 25 | 811.4 / 738.3 | 54.5 → **11.3** | 55.5 → **12** | ok | só os 2 campos | `capturas/` | aprovada | `fdb1efb` | ver abaixo |
| maxillaria-subulata | 187 | 164 → 153 | 26 | 789.6 / 715.9 | 55.5 → **12** | 33.8 → **12** | ok | só os 2 campos | `capturas/` | aprovada | `f19dd56` | ver abaixo |
| prosthechea-vespa | 190 | 174 → 154 | 25 | 789.9 / 738.3 | 54.5 → **-10.2** | 55.5 → **12.3** | ok | só os 2 campos | `capturas/` | aprovada | `5f1ea7b` | ver abaixo |
| stanhopea-assidensis | 175 | 163 → 132 | 26 | 768.2 / 693.4 | 56.2 → **13** | 56.2 → **13** | ok | só os 2 campos | `capturas/` | aprovada | `34408d5` | ver abaixo |
| encyclia-bracteata | 200 | 161 → 144 | 29 | 800.2 / 738.3 | 65.1 → **0.1** | 11.3 → **-10.5** | ok | só os 2 campos | `capturas/` | aprovada | `9b2af63` | ver abaixo |
| miltonia-regnellii | 202 | 162 → 140 | 26 | 800.5 / 738.3 | 65.1 → **0.4** | 55.5 → **-9.5** | ok | só os 2 campos | `capturas/` | aprovada | `0ac4e1b` | ver abaixo |
| rodricidium | 187 | 169 (sem alteração) | — | — | 59.5 | 27.5 | ok | — | `capturas/` (antes) | **exceção, não publicada** | — | — |

## Totais
Selecionadas 15 · testadas 15 · aprovadas 14 · equivalentes 0 · publicadas 14 · reprovadas 1 (exceção) · não executadas 0.

## Exceção — rodricidium
O painel de adubação fica 10,6 px mais alto em 1280 do que em 1440. Cada linha de texto muda D em ~21,5 px. Os valores atingíveis de D1280 são +16 ou −5,4, com D1440 = D1280 − 10,6: um deles reprova em 1280 e o outro em 1440. Foram testadas 4 rodadas de variantes (até 256 combinações), sem combinação aprovada. Não houve perda técnica; o limite é a granularidade de linha. A ficha não foi alterada nem publicada. Solução possível: ajuste de conteúdo em outro elemento do painel (ex.: perfil radicular/hídrico) ou decisão do responsável.

## Inventário após o lote
96/156 aprovadas, 1 exceção (rodricidium), 59 não auditadas; laelia-gloriosa sem layout V5.
