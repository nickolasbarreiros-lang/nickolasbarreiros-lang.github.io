# RETS 1.0 — piloto editorial (04/12/2026)

Contagem estática preliminar: adubação inclui título e alerta padrão; cultivo conta somente resumo e método principal, sem títulos, perfil e selos. Não equivale à contagem DOM nem à validação visual. Nenhuma ficha alterada.

| Ficha | A estimado | Meta total C | Narrativa atual |
|---|---:|---:|---:|
| acianthera-auriculata | 137 | 103 | 170 |
| acianthera-aveniformis | 133 | 100 | 163 |
| acianthera-glumacea | 133 | 100 | 171 |
| arpophyllum-giganteum | 174 | 131 | 177 |
| bifrenaria-aureofulva | 185 | 139 | 166 |

Próximo passo: medir DOM e alturas em navegador antes de calibrar a proporção.

## Recuperação dos cinco arquivos

| Ficha | A estimado | Meta total C | Narrativa atual |
|---|---:|---:|---:|
| miltonia-flavescens | 177 | 133 | 183 |
| papilionanthe-teres | 160 | 120 | 188 |
| dendrobium-aphyllum | 225 | 169 | 182 |
| maxillaria-johannis | 177 | 133 | 175 |
| stelis-cf-aprica | 130 | 98 | 170 |


## Resultado do teste visual Chromium — execução 47405589469

Status GitHub Actions: **success**. Foram geradas 30 capturas (10 fichas × 1280, 1440 e 390 px), com fontes e imagens aguardadas antes da medição. Artefato: `rets-medicoes`, ID 15879932091.

### Resultado consolidado por ficha

| Ficha | A | C DOM | Meta 75% (experimental) | Diferença desktop 1440 px | Diferença mobile 390 px |
|---|---:|---:|---:|---:|---:|
| acianthera-auriculata | 137 | 197 | 103 | 122.6 px | 244.1 px |
| acianthera-aveniformis | 133 | 187 | 100 | 122.6 px | 202.9 px |
| acianthera-glumacea | 133 | 195 | 100 | 122.6 px | 255.2 px |
| arpophyllum-giganteum | 174 | 205 | 131 | 72.4 px | 126.5 px |
| bifrenaria-aureofulva | 185 | 198 | 139 | 50.0 px | 104.6 px |
| miltonia-flavescens | 177 | 202 | 133 | 98.4 px | 112.6 px |
| papilionanthe-teres | 160 | 208 | 120 | 120.9 px | 198.7 px |
| dendrobium-aphyllum | 225 | 203 | 169 | 31.0 px | 72.9 px |
| maxillaria-johannis | 177 | 199 | 133 | 76.7 px | 174.0 px |
| stelis-cf-aprica | 130 | 197 | 98 | 95.6 px | 266.2 px |

### Estatísticas
- Desktop 1280 px: diferença média **101,8 px**, mínimo 52,5 px, máximo 143,4 px; **0/10** dentro de 15 px.
- Desktop 1440 px: diferença média **91,2 px**, mínimo 31,0 px, máximo 122,6 px; **0/10** dentro de 15 px.
- Mobile 390 px: diferença média 175,8 px (não é critério de igualdade; os painéis empilham).
- Nenhuma das 10 fichas ficou na faixa textual inicial de ±5% calculada para 75% de A.

### Decisão técnica
A hipótese de 75% **não foi validada e fica suspensa**. Os dados mostram que contagem de palavras isolada não prediz altura: a coluna de cultivo contém imagem, cartão de suporte, resumo, descrição do método e perfil radicular. Não reduzir conteúdo botânico nem alterar recomendações para forçar uma meta aritmética.

A próxima calibração deverá ser orientada pela altura real do painel e por orçamento de espaço textual após descontar elementos fixos. Antes de alterar fichas, testar uma segunda hipótese em cópia/branch: manter o conteúdo técnico, avaliar redução editorial apenas de redundâncias e estudar a composição do cartão (imagem, margens, chips e espaçamentos) sem distorcer proporções nem esconder informação. O critério de aceite continua diferença de até 15 px no desktop, mas nenhuma alteração deve ser publicada até nova rodada aprovada.

Mobile: validar leitura e ordem dos painéis, sem exigir igualdade de altura entre blocos empilhados.

**Conclusão atualizada pelo piloto C:** a simetria desktop foi alcançada em 20/20 medições. A conclusão anterior referia-se apenas ao piloto A e está superada. Nenhuma ficha de produção foi modificada e a branch experimental não foi publicada.


## Piloto C — distribuição vertical (Chromium)

Execução GitHub Actions: **success**, run 47406267438; artefato `rets-medicoes`, ID 15879322990. Foram verificadas 30 renderizações (10 fichas × 1280, 1440 e 390 px), aguardando fontes e imagens.

- Desktop 1280 px: diferença entre alturas dos painéis = **0 px em 10/10 fichas**.
- Desktop 1440 px: diferença = **0 px em 10/10 fichas**.
- Mobile 390 px: painéis empilhados; igualdade de altura não é requisito. Diferença medida entre elementos empilhados não representa falha de simetria.
- Os quatro blocos de adubação mantêm altura natural (`flex: 0 0 auto`); o espaço vertical excedente é distribuído entre eles com `justify-content: space-between`, sem alongar o conteúdo dos cartões.

**Resultado:** piloto C atende ao critério geométrico desktop de até 15 px em 20/20 medições. A proporção textual de 75% permanece rejeitada. Não houve edição de conteúdo científico das fichas. A validação visual ainda requer revisão humana de todas as capturas, especialmente espaçamentos em telas desktop e leitura mobile, antes de homologar/publicar.


## Ajuste editorial posterior — selo redundante

Revisão das capturas revelou que o selo decorativo `MELHOR ESCOLHA` continuava visível por ser gerado por pseudo-elemento CSS, apesar da remoção anterior do texto no DOM. Foi acrescentada regra de escopo `.v50-ativo` para ocultar apenas esse pseudo-elemento, mantendo `RECOMENDAÇÃO PRINCIPAL`. Commit: `533f0006cc79bbe2543ac242a55cbb9038aab566`. A correção requer nova captura de regressão desktop/mobile antes de merge.


## Diretriz editorial revisada — preferência do usuário

A distribuição artificial de espaço entre os cartões de adubação foi rejeitada por preferência editorial. A regra agora mantém os quatro cartões compactos, com margens naturais, e reduz apenas o texto do menu Forma de cultivo mais recomendada (resumo + método principal). A síntese deve retirar redundâncias, sem eliminar requisitos de recipiente/suporte, fixação, raízes, umidade, drenagem, ventilação e manejo específicos da espécie. Alternativas de cultivo e dados de adubação permanecem intactos.

### Fichas-piloto editadas

Foram revisados resumo e texto do método principal nas dez fichas-piloto: Acianthera auriculata, A. aveniformis, A. glumacea, Arpophyllum giganteum, Bifrenaria aureofulva, Miltonia flavescens, Papilionanthe teres, Dendrobium aphyllum, Maxillaria johannis e Stelis cf. aprica. Não foram alterados doses, recomendações de adubação, substratos, alternativas de cultivo ou demais campos.

A validação visual desta rodada está em execução no GitHub Actions; não homologar nem publicar até confirmar altura dos painéis, ausência de espaçamento artificial na adubação e legibilidade mobile.


## Verificação editorial após compactação — rodada 2

Preferência aprovada: manter adubação compacta e resumir o menu de cultivo. Na rodada de screenshots de 04/12, os dez resumos e métodos principais ficaram entre 96 e 113 palavras no DOM. Em desktop, os dois painéis mediram alturas idênticas (diferença 0 px) nas 10 fichas a 1280 e 1440 px; no mobile os painéis empilham naturalmente. A inspeção das capturas mostrou que o selo "Melhor escolha" ainda aparecia por erro no seletor CSS. Corrigido para `body.pagina-ficha .forma-principal-v4::before`; nova execução automatizada solicitada para confirmar a remoção. Não publicar até confirmar a captura sem o selo duplicado e validar leitura mobile.


## Homologação do piloto — 04/12/2026

Workflow `RETS piloto visual`, run **47407975546**, concluído com sucesso. Artefato `rets-medicoes` (ID 15880204717): 30 capturas, correspondentes a 10 fichas × 1280, 1440 e 390 px; nenhuma ficha apresentou erro de renderização.

- Desktop 1280 e 1440 px: diferença de altura entre os painéis = **0 px em todas as 20 medições**.
- Mobile 390 px: 10/10 fichas renderizadas em coluna única, sem sobreposição observada na revisão das capturas.
- Selo redundante `Melhor escolha`: removido; permanece somente `Recomendação principal`.
- Adubação: quatro blocos compactos, com espaçamento natural, sem distribuição artificial do espaço excedente.
- Cultivo: textos resumidos nas dez fichas-piloto, sem alterar recomendações de adubação, doses, substratos ou alternativas.

**Decisão:** piloto visual aprovado para revisão de código. Não fazer merge automático para `main` nesta etapa; a expansão do padrão editorial para o catálogo será conduzida em lotes, com validação por espécie e preservação do conteúdo técnico.


## Expansão — lote editorial 02

Aplicada síntese do resumo e do método principal em cinco fichas adicionais, mantendo os demais campos inalterados:

- Acianthera bragae
- Acianthera pubescens
- Aerides odorata
- Aspasia lunata
- Brassavola perrini

Foram preservados os aspectos específicos de cada espécie (hábito reptante ou vandáceo, tipo de raiz, suporte, hidratação, secagem, ventilação, posição dos brotos/folhas e fixação). Não foram alterados adubação, doses, substratos ou alternativas. As cinco fichas entram na próxima rodada de captura Chromium antes de serem consideradas validadas.


## Homologação editorial natural — resultado vigente

Run 47428270177, commit fcee1b369e5b1a6fc10b5c6b7d1887dbf5b39f50: sucesso. As 15 fichas passaram nas 30 medições desktop (1280 e 1440 px), diferença absoluta máxima 14,77 px. Esta validação substitui os resultados anteriores baseados em distribuição artificial de espaço. Mobile 390 px foi renderizado, mas a aprovação automática dispensa igualdade de altura e não substitui inspeção de legibilidade. Nenhum merge para main nesta etapa. Próximo lote: medir antes de editar, usar delta assinado e preservar as 15 fichas como regressão.


## Lote 02 — acompanhamento de homologação

Run 47431322316: 25/30 fichas aprovadas nas duas larguras desktop; primeiro lote sem regressões. Novas aprovações: Zygopetalum maculatum, Cattleya intermedia, C. walkeriana, Coelogyne cristata, Maxillaria tenuifolia, Bulbophyllum ambrosia, Huntleya meleagris, Gomesa recurva, G. cornigera e Maxillaria imbricata. Pendentes de confirmação após recalibração: Bulbophyllum elassonotum, Dendrobium loddigesii, Cattleya loddigesii, Bifrenaria harrisoniae e Maxillaria picta. Runs 47431550241 e 47431630404 em execução na última consulta. Não publicar antes de verificar resultados. Mobile ainda exige inspeção de legibilidade.


## Checkpoint — lote 03

- 45 fichas incluídas no workflow (135 renderizações previstas).
- Diagnóstico inicial: run 47432327159, 31 fichas aprovadas nas duas larguras desktop; 13 do lote 03 e uma do lote 02 exigiram ajuste.
- As 13 fichas do lote 03 receberam revisão textual inicial até o commit 8606180917ff8587f4f14da3923a0a72f7615af9.
- Cattleya loddigesii: redistribuição entre resumo e método principal, commit 3301056d7dddbaf77d014826ecfd2865a20ce44f.
- Runs 47432753911 e 47432884662 ainda em execução na conferência deste checkpoint. Não contabilizar aprovação adicional antes dos resultados.
- 31/156 homologadas em desktop; 14 aguardam confirmação; 111 aguardam inclusão. A inspeção móvel não é comprovada pela isenção de tolerância. Sem merge em main.
