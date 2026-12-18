# FMO 1.0 — Epidendrum latilabre Lindl.

Ficha: `dados/orquideas/epidendrum-latilabre.js` · Data: 2026-12-18 · Norma: Layout V5.1 (RETS 1.0) + FMO 1.0, IDC 3.2, IAR 2.0, MACS 1.2, MANA 1.0.
**Status: rascunho documental — NÃO homologado.** Não publicado; aguardando decisão do responsável.

## 1. Inventário
- A espécie não existia no catálogo (busca por nome aceito, grafia *latilabrum* e sinônimos *Amphiglottis* / *Neolehmannia*).
- Slug `epidendrum-latilabre`; export `epidendrumLatilabre`; importado em `dados/orquideas/index.js`; manifesto atualizado manualmente, preservando `arquivos_fora_catalogo`.
- Observação: `scripts/verificar_catalogo.py --atualizar` apaga a chave `arquivos_fora_catalogo` do manifesto. Não usar esse modo até corrigir o script.

## 2. Taxonomia
- Nome aceito: POWO (urn:lsid:ipni.org:names:632108-1) e WFO. Protólogo: Edwards's Bot. Reg. 27 (Misc.): 77 (1841).
- Sinônimos homotípicos: *Amphiglottis latilabris* (Lindl.) Acuña 1939; *Neolehmannia latilabris* (Lindl.) Pabst 1978.
- Divergências: o POWO registra o tratamento alternativo de Nelson Sutherland (2008) como *E. difforme*; orquideasgauchas.net cita *E. althausenii* Hawkes como sinônimo heterotípico (não está no POWO). IOSPE e Wikipedia citam Guiana Francesa, Peru e Bolívia; o POWO restringe a distribuição ao Brasil (do Pará a Santa Catarina). orquideasgauchas.net inclui a espécie entre as 21 Epidendrum do Rio Grande do Sul.

## 3. Matriz de fontes
| Fonte | Tipo | Alegação usada | Correspondência | Limites |
|---|---|---|---|---|
| POWO/Kew | taxonomia | nome aceito, sinônimos, distribuição, epífita | espécie | sem morfologia |
| WFO | taxonomia | nome aceito, sinônimos | espécie | — |
| orquideasgauchas.net (cod_especie=188) | flora regional (RS) | morfologia, habitat, floração do verão ao início do outono, distinção de *E. pseudodifforme* | espécie, fotos de 2008–2009 | sem créditos/licença de fotos; meses do calendário não legíveis no texto |
| Barberena, Baumgratz & Barros 2021, Rodriguésia 72 (Itatiaia) | científica | morfologia, flor em abril (1 exsicata, 1926), domínios Mata Atlântica e Amazônia | espécie (como *E. latilabrum*) | um único espécime |
| IOSPE | horticultural/compilação | 350–1.830 m, quente a frio, 4–7 flores, flor 5 cm | espécie | inverno–primavera provavelmente fora do hemisfério sul; países fora do POWO |
| NYBG — Dusén 17016 (1915) | herbário | troncos em mata da região litorânea, Morretes (PR) | espécie | estado reprodutivo não verificado |
| SiBBr — HUFU 51043; FLOR 28051 | herbário | restinga e Paranaguá (PR) | espécie | estado reprodutivo não verificado |
| GBIF (423 ocorrências) | agregador | meses com mais registros: maio (100), abril (70), março (49) | espécie | data de coleta ≠ floração |
| orquideasjph (blog de cultivador) | prática | 300–1.500 m, 60% de sombra, placa, pinus+carvão+esfagno em partes iguais, flor dura ~20 dias, sem perfume, 5–35 °C | espécie | fonte amadora; época de floração contraditória |
| Orquidário Matsuoka | produtor | toco ou substrato, luz indireta, 18–28 °C, não perfumada, Basacote/NPK/SeaCrop | espécie | página comercial; foto ilustrativa |
| Seidel | produtor | apenas anúncio | espécie | sem dados de cultivo |

Descartadas: jardim.biz (descreve flores rosa, vermelhas ou laranja — incompatível com a espécie); cattleyaorchidsource (cópia de dados do IOSPE).

## 4. Produtores brasileiros (meta até 25)
- Lista inicial pesquisada: Orquidário Oriental, Orquivitro, Nhá Mercedes, Encanto e Paixão, Orquídeas no Apê — nenhuma página da espécie localizada.
- Identificados com a espécie: 3 (Orquidário Matsuoka, Seidel, anúncio anônimo no Mercado Livre). Relevantes: 2. Com orientação de cultivo: 1 (Matsuoka). Com receita qualitativa: 0 de produtor (1 de cultivador amador). Com percentuais: 0. Ensaios: 0.

## 5. Floração — decisão
- Fontes brasileiras: verão ao início do outono (orquideasgauchas.net, flores fotografadas em 08/04/2009); abril (Itatiaia, 1926).
- Calendário marcado: janeiro a abril, `mesesFloracaoIndicativos: true`. Abril = confirmado; janeiro a março = estimativa sazonal. Maio tem muitos registros no GBIF, mas sem estado reprodutivo: não marcado.
- Perfume: ausente segundo duas fontes de cultivo. Duração: ~20 dias por flor (uma fonte).

## 6. Fotografias
Decisão do responsável (2026-12-18): usar as fotos de orquideasgauchas.net. As imagens trazem a marca d'água "© L. F. Varella - www.orquideasgauchas.net" (confirmada pelo responsável em captura da ficha publicada, 2026-12-18). Não há licença declarada; o uso fica registrado como autorização do responsável do catálogo. Recomenda-se obter o consentimento de L. F. Varella / orquideasgauchas.net.

| # | Ângulo | Arquivo | Data da foto | Situação |
|---|---|---|---|---|
| 1 | Flor (frontal) | IMG01624_g.jpg (P_foto.php?id_foto=1624) | 08/04/2009 | conferência visual pendente |
| 2 | Detalhe da coluna e do labelo | IMG01630_g.jpg (id_foto=1630) | 08/04/2009 | conferência visual pendente |
| 3 | Planta inteira (vegetativa) | IMG01618_g.jpg (id_foto=1618) | 20/05/2008 | conferência visual pendente |
| 4 | Inflorescência com botões | IMG01620_g.jpg (id_foto=1620) | 04/04/2009 | conferência visual pendente |

Os ângulos vêm das legendas da página. O ambiente desta auditoria bloqueia o domínio, então as imagens não foram abertas nem copiadas para `imagens/Epidendrum latilabre/`; por ora a ficha usa links externos (hotlink). Ficam pendentes a conferência visual e o teste de carregamento no site publicado. As 4 fotos do iNaturalist pesquisadas antes ficam registradas aqui como reserva: obs. 300130975 (W. G. Borges, CC BY), 338773387 (M. A. Costa, CC BY-NC), 369839122 (F. M. H. Riella, CC BY), 308042961 (M. S. Pitman, CC BY-NC).

## 7. Índices
### IDC 3.2 (notas de dificuldade 1–5)
| Critério | Peso | Nota | Justificativa |
|---|---|---|---|
| Temperatura | 15 | 2 | ocorre da restinga à montanha; relato de 5–35 °C; sensível a calor abafado e geada |
| Rega | 15 | 3 | na placa pede rega frequente e controlada |
| Umidade | 10 | 3 | troncos de mata úmida |
| Ventilação | 10 | 3 | raízes expostas exigem ar regular |
| Luminosidade | 10 | 2 | ampla faixa de sombra (60–80%) |
| Raízes/substrato | 10 | 3 | prefere placa; raízes finas e ramificadas |
| Sazonalidade | 10 | 1 | sem repouso documentado |
| Floração | 20 | 2 | produtores vendem como "apta a florir"; sem gatilho exigido |

Soma ponderada 235 → (235 − 100)/4 = 33,75 → **34, Fácil, 4 estrelas**. O índice está calculado e gravado, conforme a decisão do responsável (contrária à seção 2.2 do modelo).

### IAR 2.0
| Fator | Peso | Litoral | Montanha | Justificativa |
|---|---|---|---|---|
| Habitat/altitude | 30 | 4 | 5 | coletas em restinga (PR) e matas litorâneas; registros montanos até 1.500–1.830 m |
| Temperatura | 30 | 4 | 4 | "quente a frio" (IOSPE); relato de 5–35 °C; sem tolerância a geada |
| Água/umidade | 5 | 4 | 4 | mata úmida |
| Ventilação | 5 | 4 | 4 | — |
| Luminosidade | 5 | 4 | 4 | sombra filtrada viável nas duas regiões |
| Sazonalidade | 5 | 4 | 4 | sem repouso |
| Floração | 20 | 3 | 3 | sem gatilho publicado: nota neutra provisória |

Litoral **76 (4★)** · Montanha **82 (5★)**.

### MACS 1.2 — matriz individual (pesos 25/20/20/15/10/5/5)

| Material | Raiz | Hídrica | Aeração | Ciência | Comercial | Durab. | Suporte | Índice | Cobertura | Nota |
|---|---|---|---|---|---|---|---|---|---|---|
| chips-coco | 4 | 4 | 4 | null | null | 4 | 4 | 80.0 | 75.0% | retenção moderada com macroporos |
| carvao-vegetal | 4 | 3 | 5 | null | 3 | 5 | 4 | 78.8 | 85.0% | aeração estável; citado por cultivador |
| casca-pinus | 4 | 4 | 4 | null | 3 | 3 | 4 | 76.5 | 85.0% | estrutura; citada por cultivador |
| perlita | 3 | 3 | 5 | null | null | 5 | 3 | 73.3 | 75.0% | aeração; sem ganho sobre o carvão aqui |
| casca-macadamia | 3 | 2 | 5 | null | null | 5 | 3 | 68.0 | 75.0% | muito drenante para raízes finas |
| esfagno | 4 | 4 | 2 | null | 3 | 2 | 5 | 67.1 | 85.0% | reserva hídrica; único material útil na placa |
| casca-arroz-carbonizada | 3 | 3 | 4 | null | null | 3 | 3 | 65.3 | 75.0% | leve; útil como alternativa |
| argila-expandida | 2 | 2 | 5 | null | null | 5 | 2 | 60.0 | 75.0% | drenante, pouco apoio |
| pedra-pomes | 2 | 2 | 5 | null | null | 5 | 2 | 60.0 | 75.0% | excluída pela norma do catálogo |
| brita | 2 | 1 | 5 | null | null | 5 | 2 | 54.7 | 75.0% | pesada e seca demais |
| fibra-coco | 2 | 4 | 2 | null | null | 3 | 3 | 53.3 | 75.0% | fina, tende a compactar |
| vermiculita | 1 | 5 | 1 | null | null | 1 | 1 | 41.3 | 75.0% | retém água demais |
| areia-grossa | 1 | 2 | 2 | null | null | 4 | 1 | 34.7 | 75.0% | inadequada a epífita |
| terra-vegetal | 0 | 1 | 0 | null | null | 1 | 0 | 6.7 | 75.0% | incompatível com epífita |
| composto-organico | 0 | 1 | 0 | null | null | 1 | 0 | 6.7 | 75.0% | incompatível com epífita |

### MANA 1.0 — matriz principal (pesos 15/12/8/7/10/8/8/10/8/5/5/4)

| Modalidade | raízes | habitat | hábito | porte | crescimento | reservas | água | salinidade | ciclo | floração | substrato | evidência | Índice | Cobertura | Faixa |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Orgânica sólida (só vaso) | 2 | 2 | 2 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 2 | null | 51.7 | 96.0% | condicionada |
| Mineral liberação lenta (só vaso) | 2 | 2 | 2 | 3 | 3 | 3 | 3 | 2 | 3 | 3 | 2 | 2 | 49.2 | 100.0% | condicionada |
| Foliar / líquida | 4 | 4 | 5 | 4 | 4 | 3 | 4 | 4 | 4 | 3 | 5 | 2 | 78.4 | 100.0% | recomendada |

### MANA 1.0 — bioestimulantes (pesos 20/20/20/15/10/10/5)

| Produto | raízes | fase | ciência | espécie | segurança | compatibilidade | prática | Índice | Cobertura | Faixa |
|---|---|---|---|---|---|---|---|---|---|---|
| SeaCrop | 4 | 3 | null | null | 4 | 4 | 3 | 72.3 | 65.0% | recomendada |
| Rootex | 4 | 3 | null | null | 4 | 4 | null | 73.3 | 60.0% | recomendada |

Notas: escala 0–5; `null` = sem evidência (não zero); índice = 20 × Σ(nota × peso)/Σ(pesos válidos). Evidência científica `null` para todos os materiais: não há estudo de substrato para a espécie. Notas heurísticas, não experimentais.

### MACS 1.2 — famílias comparadas
1. **Pinus + carvão + chips de coco + esfagno** (escolhida): os quatro materiais estão entre os mais bem avaliados; equilibra retenção e aeração para raízes finas. Comportamento: retenção 3,00 · aeração 3,95 · secagem 3,60 · compactação 2,05 → 3/4/4/2.
2. **Perlita + casca de arroz carbonizada + turfa**: voltada a mudas; turfa não é material canônico; sem vantagem para epífita adulta. Não adotada.
3. **Brita + pinus fino**: pesada, baixa retenção, finos podem ocupar os macroporos. Inadequada a raízes finas. Não adotada.
- Alternativas qualitativas exibidas: (a) pinus + carvão + esfagno — família do relato de cultivador; (b) chips de coco + carvão + casca de arroz carbonizada.
- Nível de evidência: composição C; percentuais D (formulação estimada). Nível final da receita: D. Degradação projetada (qualitativa): pinus e esfagno perdem estrutura entre 12 e 24 meses; carvão estável aos 36 meses.

### MANA 1.0 — decisão
- A forma de cultivo principal é a placa; adubo sólido (orgânico ou mineral) é **condicionado ao vaso**. O texto diz "só em vaso" e "não use na placa".
- A foliar/líquida é a modalidade mais adequada para a placa. Dose de 1 g/L (½ colher de café rasa), por ser planta de porte pequeno, conforme a seção 2.2.
- Bioestimulantes: texto padrão (SeaCrop ou Rootex, nunca os dois juntos).
- Doses da seção 2.2 do modelo, que prevalecem sobre os exemplos do `REGRAS_MENU_ADUBACAO_MANA.md`.

## 8. RETS 1.0 — registro
| Item | Valor |
|---|---|
| A (palavras visíveis em Adubação, com título e alerta) | 157 |
| C = arredondar(0,75 × A) | 118 (faixa 113–123) |
| Elementos fixos de Cultivo | 28 |
| Meta narrativa | 90 (85–95) |
| Narrativa atual | 95 (resumo 39 + método principal 56) |
| Total visível de Cultivo | 123 — dentro da faixa |
| Alturas 1280 px (coluna de 557 px) | Cultivo 704 · Adubação 710 · diferença 6 px — **aprovado** |
| Alturas 1440 px (coluna de 583 px) | Cultivo 660 · Adubação 710 · diferença 50 px — **fora da meta (15 px)** |
| Mobile 390 px | empilhado (Cultivo e depois Adubação), sem rolagem horizontal |
| Status | exceção registrada em 1440 px |

Exceção: alcançar 15 px em 1440 px exigiria cerca de 25 palavras a mais na narrativa, ultrapassando a faixa C. Sugere-se recalibrar a proporção 0,75 no piloto de 10 fichas. As alturas foram medidas com Chromium local, após carregar as fontes, sem as fotos externas (bloqueadas no ambiente).

Adubação: 145 palavras, acima da meta de 90–140. As doses e as frases obrigatórias (alerta, "Período", texto padrão de bioestimulantes) não foram cortadas. Exceção registrada.

## 9. Testes executados
- `node --check` da ficha: OK. `scripts/verificar-sintaxe-fichas.mjs`: 158 fichas, 0 erros (o script ignora imports com `?v=`). `scripts/verificar_catalogo.py`: APROVADO.
- Auditoria estática própria (contagem de palavras, IDC, IAR, MACS, soma 100%, receita = itens): todas as metas cumpridas, exceto Adubação (145).
- Renderização local (Chromium) em 1280, 1440 e 390 px: ficha abre; Guia de cultivo em duas colunas; alerta amarelo presente; sem erros de JavaScript; sem rolagem horizontal. Imagens externas não carregaram (bloqueio de rede do ambiente).
- Não executados: workflow do GitHub (CI), teste com as fotos reais, galeria, navegação entre fichas.

## 10. Pendências
1. Fotos: abrir as 4 imagens de orquideasgauchas.net, confirmar o carregamento no site publicado e, se possível, salvar cópias locais. Autorização dada pelo responsável; recomenda-se também o consentimento do site de origem.
2. Renderizador (todas as fichas): o selo "🏆 Melhor escolha" ainda aparece no painel V5.0. A norma manda retirar.
3. RETS: diferença de 50 px em 1440 px (exceção registrada); piloto de calibração pendente.
4. Confirmar a ocorrência no Rio Grande do Sul (fora do POWO) e o sinônimo *E. althausenii*.
5. Calendário de floração com apenas 2 fontes brasileiras; maio sem estado reprodutivo verificado.
6. Branch, commit, CI e publicação aguardam a decisão do responsável.

## 11. Pós-publicação (2026-12-18)
- Fotos carregando no site publicado, com marca d'água de L. F. Varella; créditos atualizados.
- O selo "Perfumada" aparecia por engano: `ficha.js` procura "perfum" nas características, e o texto "Sem perfume relatado" disparava a regra. A característica foi trocada por "Flores sem aroma relatado". A regra do renderizador continua frágil para qualquer ficha que diga "sem perfume".
