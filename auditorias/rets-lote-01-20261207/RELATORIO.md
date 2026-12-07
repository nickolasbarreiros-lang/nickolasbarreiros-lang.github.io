# RETS 1.0 — Lote 01 — 07/12/2026

- **Branch experimental:** `layout-v5-1-rets`, SHA inicial `5535e8c`, final `4d29314` (o commit deste relatório vem depois dele).
- **Main:** SHA inicial `a087e2e`, final `18a15ba` (10 commits, um por ficha).
- **Método:** Chromium headless (Playwright) sobre servidor local, `document.fonts.ready` e decodificação das imagens aguardados. Seletores `.forma-principal-v4` e `.v50-adubo`; D = bottom(cultivo) − bottom(adubação) via `getBoundingClientRect()`.
- **Seleção:** inventário medido na main em 07/12: **46/156** fichas aprovadas nas duas larguras desktop; 17 fichas já incluídas no workflow RETS estavam reprovadas; foram escolhidas as 10 com menor esforço de ajuste.
- **Escopo das alterações:** apenas `formasCultivo.resumo` e o `texto` do método principal (`destaque`). Adubação, doses, substratos, índices, imagens e alternativas intactos (diff conferido: 10 arquivos, 15+/15−, somente esses campos).

| Ficha | A | T antes → depois | C | Altura natural cultivo/adubação (1280) | D1280 | D1440 | Mobile 390 | Integridade | Evidência | Status | Commit main | Deploy |
|---|---:|---|---:|---|---|---|---|---|---|---|---|---|
| acianthera-aveniformis | 131 | 102 → 95 | 24 | 703.5 / 648.5 | -6.7 → **-6.7** | 15.8 → **-5.7** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `2bb2ded` | confirmado |
| blc-chia-lin | 175 | 161 → 145 | 25 | 761.6 / 693.4 | 49.7 → **6.5** | 28.2 → **6.5** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `a0161f6` | confirmado |
| cattleya-loddigesii | 202 | 166 → 171 | 25 | 804.8 / 738.3 | 4.7 → **4.7** | -16.7 → **4.7** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `d5c2b46` | confirmado |
| bulbophyllum-rothschildianum | 181 | 172 → 160 | 29 | 783.1 / 715.9 | 49 → **5.5** | 27.5 → **5.5** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `73a5176` | confirmado |
| cattleya-chocolate-drop | 175 | 164 → 142 | 25 | 761.3 / 693.4 | 49.7 → **6.2** | 49.7 → **6.2** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `68f3f25` | confirmado |
| cattleya-lueddemanniana-tipo | 175 | 169 → 143 | 25 | 761.3 / 693.4 | 49.7 → **6.2** | 49.7 → **6.2** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `41bc66c` | confirmado |
| acianthera-sonderiana | 131 | 161 → 86 | 24 | 703.5 / 648.5 | 101.2 → **-6.7** | 123.6 → **-5.7** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `6ede089` | confirmado |
| cattleya-violacea-f-flamea | 193 | 168 → 164 | 21 | 805.1 / 738.3 | 26.5 → **5** | 5 → **5** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `dcb2af8` | confirmado |
| cattleya-nobilior-var-amaliae | 222 | 164 → 195 | 25 | 858.3 / 783.3 | -29.3 → **13.3** | -61.7 → **2.7** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `baf3b45` | confirmado |
| cattleya-walkeriana-f-alba-gnomus-x-f-alba-suprema | 218 | 164 → 168 | 27 | 815.4 / 760.8 | -7.1 → **-7.1** | -28.6 → **-7.1** | empilhado, sem rolagem horizontal, imagem visível ok | só resumo + método principal | antes/depois em `capturas/` | aprovada | `18a15ba` | confirmado |

## Totais
Selecionadas 10 · testadas 10 · aprovadas 10 · equivalentes 0 · publicadas 10 · reprovadas 0 · não executadas 0.

## Observações
- **Topo:** deslocamento cabeçalho × título da adubação idêntico ao da referência aprovada (Acianthera auriculata, ~86 px). Não houve alteração estrutural.
- **Adubação:** `align-self:start`, `justify-content:normal`, sem distribuição artificial de espaço.
- **Mobile 390 px:** o selo "Melhor escolha" sobrepõe parcialmente o selo "Recomendação principal". É condição preexistente; a retirada do selo é ajuste separado, conforme o protocolo.
- **Alternativas de cultivo:** várias fichas do lote têm alternativas com menos de 25 palavras (ex.: blc-chia-lin 18–21, cattleya-chocolate-drop 14–18). Não foram alteradas por estarem fora do escopo da RETS. Fica registrado como pendência de integridade.
- **Ambiente:** imagens externas ao repositório (Wikimedia etc.) bloqueadas durante a medição. As imagens do painel de cultivo são locais e carregaram em todas as medições.
- **Deploy:** workflow `pages build and deployment` concluído com sucesso para `18a15ba`; arquivo público `dados/orquideas/acianthera-sonderiana.js` conferido com o texto novo.

## Pendências RETS após o lote
7 fichas do workflow ainda reprovadas: cattleya-amethystoglossa-var-aurea, cattleya-guttata-var-coerulea, cattleya-leopoldii-dark-princess, cattleya-pumpkin-festival, cattleya-schilleriana, cattlianthe-ctt-jewel-box, cattleya-warneri. Mais 93 fichas não auditadas, e laelia-gloriosa sem layout V5 (erro de renderização na medição).
