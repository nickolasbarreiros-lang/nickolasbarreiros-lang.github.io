# ORQUIDÁRIO DIGITAL — FICHA MODELO OFICIAL PARA CRIAÇÃO DE NOVAS FICHAS
**Padrão editorial:** V5.1 | **Protocolo de criação:** FMO 1.0 (2026-11-04) | **Métodos:** IDC 3.2, IAR 2.0, MACS 1.1/1.2, MANA 1.0. Faixas de palavras: Protocolo V4.9 de 29/11/2026, exceto os campos de cultivo regidos pela RETS 1.0.
**Finalidade:** documento-mestre reutilizável em novos chats. É um roteiro de criação, NÃO uma espécie real nem uma ficha cientificamente homologada.
**Comando:** "Com base em documentacao/FICHA-MODELO-OFICIAL-V5-CRIACAO.md, crie e homologue integralmente a ficha de [ESPÉCIE OU HÍBRIDO], sem pular etapas; confira as metodologias originais no GitHub, registre fontes, publique somente após auditoria funcional."

## 0. Precedência e integridade
1. Antes de criar, ler este documento, `documentacao/indices/IDC-METODOLOGIA.js`, `documentacao/indices/IAR-METODOLOGIA.js`, `auditorias/MACS-1.1-METODOLOGIA-HOMOLOGACAO.md`, a ficha de referência `dados/orquideas/acianthera-auriculata.js`, `inventario_layouts_v4_9.json`, componentes reais do site e convenções de assets.
2. A metodologia original de cada índice prevalece sobre resumos deste modelo. Divergências exigem registro e decisão explícita; não alterar fórmula silenciosamente.
3. Não confundir o layout V4.9 com a versão deste documento. Preservar compatibilidade com o código atual; não inserir campos que quebrem o renderizador.
4. Não inventar fonte, medida, altitude, período de floração, porcentagem publicada, foto, produtor, teste ou aprovação. Documentar lacunas. Nunca concluir validação funcional sem execução.
5. Não citar cidades/estados brasileiros nos textos de comparação climática exibidos nas fichas; usar "litoral quente" e "regiões de montanha/noites frescas". Distribuição botânica pode citar regiões quando pertinente e verificável.
6. Uma ficha é finalizada apenas quando pesquisa, índices, substrato, assets, publicação e testes aplicáveis foram concluídos. Impedimentos reais ficam marcados como bloqueios, não como aprovações.

## 1. Esquema editorial — cada menu e conteúdo mínimo
**Contagem:** palavras separadas por espaços nos textos narrativos; nomes científicos, números, percentuais e listas não são enchimento. Faixas são metas editoriais; insuficiência de evidência prevalece sobre a meta.

| Menu/campo real | Meta de palavras | Conteúdo obrigatório |
|---|---:|---|
| `nome`, `genero`, `tipo`, `sinonimo` | campos estruturados | Nome aceito, autoria/sinônimos principais quando comprovados, espécie x híbrido x cf.; para híbridos confirmar registro RHS/OrchidRoots |
| `descricao` — Sobre a espécie | **90–120** | Porte/arquitetura; hábito; número/tamanho/cor das flores e perfume quando comprovados; distribuição/habitat; ligação leve com cultivo; narrativa acessível, sem receita/adubação |
| `caracteristicas` | **6–9 itens**, 2–8 palavras cada | Traços distintivos verificáveis; evitar repetição de adjetivos |
| `origem`, `regiao`, `habitat` | habitat **mínimo 30; alvo 30–60** | Distribuição, bioma, altitude apenas se documentada; epífita/terrestre/rupícola e microhabitat |
| `clima` | **12–30** | Faixa térmica descritiva, amplitude diurna/noturna, umidade/ventilação conforme evidência |
| `climaFloracao` | **mínimo 60; alvo 60–100** | Maturação, estação, luz, noites, repouso e limites das inferências; não inventar gatilho de floração |
| `iluminacao.observacoes` | **mínimo 65; alvo 65–100** | Intensidade, sombreamento como faixa inicial e não garantia, sinais de excesso/falta, segurança de sol direto |
| `iluminacao.horario` | campo padronizado | Apenas: "Somente início da manhã"; "Início da manhã ou final da tarde"; "Não permitido". Se `solDireto` = "Não permitido", horário também deve ser "Não permitido" |
| `floracao` e `mesesFloracao` | **mínimo 50; alvo 50–90** | Estação e meses sustentados por fonte e hemisfério; haste, duração e recorrência se documentadas; meses numéricos consistentes |
| `rega` | **mínimo 80; alvo 80–130** | Regra de secagem por suporte, crescimento/repouso, risco de saturação, sintomas e manejo em clima quente/frio |
| `adubacao` | **mínimo 90; alvo 90–140** | Orgânica, mineral/foliar, liberação lenta se adequada, concentração conservadora, sazonalidade, lavagem e cautelas; não prescrever dose específica sem base |
| `suporte` | **35–80** ou lista | Formas principais e condicionais, motivos físicos e restrições |
| `formasCultivo.resumo` | **variável — RETS 1.0** | Arquitetura, raízes, rizoma quando aplicável, perfil hídrico, aeração e justificativa da forma principal |
| `formasCultivo.metodos[].texto` | **principal variável — RETS 1.0; cada alternativa 25–45** | Orientações práticas de montagem, posicionamento, fixação, espaço para crescimento, drenagem, umidade e manutenção; vantagem, limitação e condições de uso; método ideal + alternativas relevantes; estrelas apenas quando justificadas independentemente |
| `substratoVisual.contexto` e `resumo` | **12–25 / 25–50** | Tipo de suporte, aeração/retenção, situação de uso |
| `substratoVisual.justificativa` | **mínimo 60; alvo 60–90** | Papel de cada material, granulometria, raízes, umidade, drenagem, riscos e recipiente; sem discurso interno sobre homologação |
| `substratoVisual.receitaTexto` | fórmula concisa | Receita principal por volume totalizando 100%, salvo montagem/raízes livres, quando a mistura para vaso deve ser explicitamente opcional |
| `substratoVisual.itens[].finalidade` | **mínimo 20; alvo 20–40 por ingrediente** | Função física, limite e preparo quando necessário; nomes e percentuais coincidem com receita |
| `substratoVisual.alerta` | **35–70** | Erros críticos, degradação, calor, compactação, manejo do suporte |
| `substrato` — Outras misturas | **2 alternativas**, sem % no site | Alternativas realmente distintas, não duplicar principal; fundamento e limitações na matriz científica |
| `errosComuns` | **exatamente 8 itens**, mínimo 5 palavras cada, frases curtas | Erros específicos e preventivos, simples e diretos; sem alongar nem repetir alertas genéricos. Um erro por frase, sem justificativa científica |
| `adaptacaoRegional.litoralQuente.texto` | **mínimo 40; alvo 40–65** | Ver seção 2.1: como a planta se adapta ao litoral quente, o que ela precisa para florescer e o que fazer. Sem cidades/estados |
| `adaptacaoRegional.montanhaFrio.texto` | **mínimo 40; alvo 40–65** | Ver seção 2.1: adaptação a montanha e noites frias, exigência de frio para florescer e o que fazer |
| `dica` — Dica de Ouro | **60–80 (limite máximo)** | Uma orientação diferenciada e operacional, com motivo fisiológico; não repetir rega/substrato |
| `revisaoCientificaIAR` | campos técnicos, sem mínimo | Taxonomia, sinônimos, morfologia, habitat/altitude, distribuição, confiança, fontes e incertezas |
| `substratoVisual.notaEvidencia` | **120–250**, ou documento externo mais extenso | Estado MACS, origem de percentuais, níveis A–D separados, limitações, fontes, número real de produtores, decisão e rastreabilidade |
| `fotos` | **4 imagens verificadas** | Identificação segura, origem, licença/permissão, crédito, URL original, arquivo local e conferência visual |

Os mínimos acima seguem o Protocolo V4.9 de 29/11/2026, com as exceções RETS 1.0 para formasCultivo; as faixas superiores são orientativas, exceto descrição e Dica de Ouro. Os limites são **metas de padronização novas**, não regras que já estavam implantadas em todas as fichas anteriores.

## 2. Índices matemáticos — definições oficiais
### IDC 3.2 — dificuldade (0–100)
Ler `documentacao/indices/IDC-METODOLOGIA.js`. Pesos: temperatura 15, rega 15, umidade 10, ventilação 10, luminosidade 10, raízes/substrato 10, sazonalidade/repouso 10, exigência para florescer 20. A soma é 100.
Registrar **notaDificuldade** por critério e escala utilizada, justificando cada nota com evidência; calcular o índice conforme `documentacao/indices/IDC-3.2-METODOLOGIA.txt`: (soma ponderada − 100) / 4, arredondado ao inteiro mais próximo (0,5 para cima).
Faixas de dificuldade: 0–25 Fácil; 26–50 Moderada; 51–89 Difícil; 90–100 Extrema.
**Estrelas de facilidade de cultivo (inversas ao IDC):** 0–25 ★★★★★; 26–35 ★★★★☆; 36–50 ★★★☆☆; 51–89 ★★☆☆☆; 90–100 ★☆☆☆☆.
Não confundir dificuldade e facilidade, nem converter estrelas MACS em IDC.

### IAR 2.0 — adaptação regional (dois cenários independentes)
Ler `documentacao/indices/IAR-METODOLOGIA.js`. Para litoral quente e montanha/noites frescas atribuir notas de compatibilidade de **0 a 5** para cada fator: habitat/altitude 30, temperatura 30, água/umidade 5, ventilação 5, luminosidade 5, sazonalidade 5, probabilidade de floração 20.
**IAR = Σ[(nota/5) × peso]**, de 0 a 100. Selos: 0–20 ★☆☆☆☆; 21–40 ★★☆☆☆; 41–60 ★★★☆☆; 61–80 ★★★★☆; 81–100 ★★★★★.
Notas fundamentadas por fontes, não por palavras do texto da ficha. IDC e IAR são independentes.

### 2.1 Menu "Adaptação regional" — finalidade e como escrever
**Finalidade:** dizer, segundo as fontes, se a orquídea se adapta bem ao litoral quente e à montanha/noites frescas, o que ela precisa para florescer em cada um e o que o cultivador deve fazer para adaptá-la. Não é o menu de cultivo: luz, rega, vaso e substrato já têm menu próprio e não devem ser repetidos aqui, exceto no que muda por causa do clima.
**Estrelas:** vêm do `indiceAdaptacaoRegional` (IAR 2.0), uma nota por cenário, litoral e montanha. O texto e as estrelas precisam concordar: planta que não floresce no calor (ex.: *Coelogyne cristata* e *Cymbidium*) fica com poucas estrelas no litoral e o texto diz o motivo.
**Cada texto (40–65 palavras) responde, nesta ordem:** (1) vai bem ou mal nessa região; (2) o que a floração exige (frio noturno, amplitude térmica, repouso) ou "sem exigência publicada"; (3) a ação prática para adaptar. Frases curtas e diretas, sem cidades ou estados, sem citar o IAR, fontes ou metodologia no texto público.
**Exemplos:** *Coelogyne cristata* (litoral 2★: "o cultivo é difícil, sem noites frias pode crescer sem florescer…"; montanha 5★). Quando as fontes não trazem gatilho de floração, escrever isso e usar nota neutra (3) no fator de floração, marcada como provisória.
**Tom do texto:** simples e dinâmico, como conversa de orquidário, não como artigo científico. Frases de até cerca de 18 palavras, verbos de ação ("proteja", "use", "regue menos"), sem jargão. Troque "indução floral" por "florescer", "amplitude térmica" por "diferença entre dia e noite", "saturado" por "encharcado", "procedência" por "origem", "umidade atmosférica" por "umidade do ar", "choque térmico" por "choque de temperatura". Não escreva "tende a", "potencial", "compatível com", "registros". Mesmo sendo simples, cada texto fica entre 40 e 65 palavras.
**Ao alterar textos de cultivo em várias fichas**, conferir também este menu: ele repete regras de rega, e a rega deve seguir a regra vigente (seção 2.2).

### 2.2 Decisões vigentes do responsável (prevalecem sobre exemplos antigos)
- Fontes brasileiras prevalecem. Sem época de floração achada, manter o calendário original do orquidário como indicativo (`mesesFloracaoIndicativos: true`).
- Textos simples e objetivos; nada de tom de defesa científica. Se não achou referência, não remover o que já existe.
- Adubação em colheres, nunca em "siga a embalagem": foliar FORTH 20-20-20 a 2 g (1 colher de café rasa) por litro, ou 1 g (½ colher) em porte pequeno, repetindo a cada 15 dias, sem reduzir para 20 ou 30 dias; mineral FORTH Cote 15-09-12 5M, 4 g (1 colher de café) por vaso, em porta-adubo ou longe das raízes e dos brotos, reavaliando a reposição a cada cinco meses; orgânica "Bokashi ou Himitsu (Alternativa: torta de mamona + farinha de osso), em porta-adubo ou aplicado longe dos brotos e raízes. 1 colher de chá (vaso pequeno, até cerca de 0,5 L) ou 1 colher de sopa (vaso grande, 1 L ou mais).", renovando a cada 90 dias. Sem marca em tom de propaganda.
- Rega: no verão, fim da tarde; no inverno e nos dias frios, de manhã. Plantas que acumulam água na coroa, nas bainhas ou nos brotos mantêm a ressalva "molhar só o substrato, sem água parada na base à noite".
- IDC fica de fora até nova ordem; o IAR é calculado em toda ficha nova. Não alterar índices e avaliações de fichas existentes sem pedido.
- Fluxo: relatar primeiro, o responsável decide, só então aplicar em branch, validar, esperar o CI e publicar.

### MACS 1.1 — matriz de adequação de substrato
Ler `auditorias/MACS-1.1-METODOLOGIA-HOMOLOGACAO.md`. Pesos: adequação hídrica 30, aeração 25, suporte/volume 20, estabilidade/decomposição/salinidade 15, clima 10.
Quando há fundamento para notas ordinais 0–5, **índice exploratório = Σ[(nota/5) × peso]**, 0–100; **não é medição física nem probabilidade de sucesso**. Sem evidências comparativas suficientes, não atribuir desempenho numérico inventado.
Separar evidência para ecologia, composição, proporções e estrelas de suporte: **A experimental direta, B horticultural específica, C convergência técnico-científica, D provisória**. Percentuais por volume, soma 100%. Se não houver proporção publicada, identificar claramente como formulação estimada e não atribuí-la a fonte externa. Nível final da receita não supera o pior nível fundamentado entre composição e percentuais. Comparar 2–3 candidatas quando houver base.
**As duas alternativas são qualitativas na interface**, sem percentuais. Documentar comparações internas sem inventar validação quantitativa.

## 3. Hierarquia de fontes obrigatória (verificar espécie e relevância, não citar por formalidade)
**Taxonomia e distribuição:** https://powo.science.kew.org/ ; https://www.worldfloraonline.org/ ; https://www.ipni.org/ ; https://www.gbif.org/ ; https://floradobrasil.jbrj.gov.br/ ; https://ferramentasreflora.jbrj.gov.br/ .
**Ecologia/morfologia:** espécimes de herbário, descrições originais, literatura revisada por pares, https://www.biodiversitylibrary.org/ , https://www.orchidspecies.com/ (IOSPE), https://www.orchidroots.com/ para genealogia de híbridos e registro RHS quando disponível.
**Cultivo:** https://www.aos.org/ , publicações técnicas universitárias e institucionais, trabalhos experimentais, documentação de cultivadores com espécie identificada.
**Pesquisa bibliográfica:** https://scholar.google.com/ ; https://www.scielo.br/ ; https://www.crossref.org/ ; https://www.biodiversitylibrary.org/ .
**Imagens:** https://commons.wikimedia.org/ ; https://www.inaturalist.org/ ; https://www.gbif.org/ ; https://ferramentasreflora.jbrj.gov.br/ ; herbários e fotógrafos com licença ou autorização verificável. Página com foto NÃO é automaticamente licença de republicação.
Regra: registrar fonte exata, URL, autor, data de acesso, alegação suportada, grau de correspondência com espécie e limites.

## 4. Protocolo brasileiro — até 25 produtores/orquidários
Pesquisar a espécie e sinônimos, em português e com nome aceito. Começar pelos produtores efetivamente documentados nas matrizes anteriores: **Orquidário Oriental, Orquivitro, Orquidário Nhá Mercedes, Orquídeas Encanto e Paixão, Orquídeas no Apê**; ampliar a lista por pesquisa verificável e pertinente à espécie até 25 produtores independentes quando possível.
**Não é lista de 25 produtores previamente verificados**. Cada fonte só conta após confirmação de identidade, página/registro específico, URL e conteúdo aproveitável. Diferenciar anúncio de venda, recomendação de cultivo, receita qualitativa e proporção quantitativa. Não contar duplicatas nem híbridos diferentes como evidência da espécie. Registrar busca negativa e quantidades: identificados, relevantes, com cultivo, com receita, com percentuais, ensaios.

### Protocolo de evidências do menu Floração — espécies brasileiras e estrangeiras
1. **Separar o objetivo:** fenologia no habitat natural não é automaticamente calendário de floração em cultivo brasileiro. Para espécies nativas, pesquisar os dois contextos; para exóticas, priorizar registros de cultivo brasileiro e não converter meses de outro hemisfério por regra fixa.
2. **Taxonomia e identificação:** confirmar espécie e sinônimos em fontes botânicas; não misturar variedades, híbridos e espécies distintas.
3. **Floração no habitat brasileiro:** priorizar estudos fenológicos de campo, herbários com data de coleta e evidência explícita de flor aberta. Data de coleta sem estado reprodutivo não prova floração.
4. **Floração em cultivo brasileiro:** priorizar observações datadas, identificadas e rastreáveis de orquidários e cultivadores brasileiros; relatos vagos como "floresce no verão" sustentam tendência sazonal, não todos os meses dessa estação.
5. **Confronto, não sobreposição automática:** ponderar qualidade, independência, número de ciclos, região e clima. Estudo específico de vários anos pode superar descrições comerciais repetidas; registros fotográficos datados podem ser mais pertinentes ao cultivo que descrições genéricas.
6. **Calendário mensal:** marcar apenas meses com sustentação específica suficiente, distinguir mês confirmado, estimativa sazonal e período indeterminado. Não marcar 12 meses por ausência de dados, nem converter datas estrangeiras automaticamente. Calendário vazio exige mensagem explícita e nunca deve significar que a planta não floresce.
7. **Descrição floral:** registrar porte e quantidade de flores, cores, forma, abertura simultânea ou sucessiva, perfume (inclusive ausência/incerteza), duração de **cada flor** versus duração do **conjunto da haste**, recorrência e limites por variedade. Não extrapolar uma variedade para toda a espécie.
8. **Redação ao cultivador:** texto claro e natural, sem formato de agenda científica ou citação bibliográfica no corpo; preservar rastreabilidade das fontes na documentação da auditoria. Não afirmar "orquidários brasileiros indicam" sem registros brasileiros verificáveis.
9. **Homologação por ficha:** conferir conteúdo, meses, status de calendário, componente de exibição, consistência com fontes e integridade funcional antes de avançar; registrar explicitamente testes não executados, sem chamar a ficha de totalmente homologada.

## 5. Fotografias — origem, licença, verificação e armazenamento
1. Buscar nome aceito + sinônimos em Wikimedia Commons, iNaturalist, GBIF, Reflora, herbários, fontes botânicas e acervo autorizado.
2. Selecionar **4 fotografias distintas da mesma espécie/cultivar**: flor frontal, flor lateral/detalhe, planta inteira/hábito e inflorescência ou outro ângulo; adaptar conforme disponibilidade, sem substituir por espécie parecida.
3. Registrar **URL da página de origem, URL do arquivo, autor, licença exata, atribuição exigida e data de acesso**; confirmar que a licença permite o uso pretendido e modificações necessárias. Se não houver autorização, não copiar a imagem.
4. Priorizar cópias locais otimizadas (WebP/JPG) na pasta `imagens/[Nome científico]/`, preservando crédito em registro associado; se usar URL externa, testar disponibilidade e política de hotlink. Não usar URL de miniatura temporária como fonte permanente.
5. Inspecionar identidade da flor, resolução, duplicatas, enquadramento, cor e carregamento. Não declarar 4 fotos aprovadas se apenas 2 forem verificadas. Foto ausente/licença incerta bloqueia publicação completa ou exige autorização.
6. Imagem de cultivo ideal é **asset ilustrativo separado** da fotografia botânica; nunca usar imagem de outra espécie como prova de identificação.

## 6. Regras de suporte e materiais
Usar nomes canônicos: Casca de pinus, Chips de coco, Carvão vegetal, Esfagno, Perlita, Casca de macadâmia, Casca de arroz carbonizada, Brita, Argila expandida, Fibra de coco, Cacos de cerâmica. Não confundir chips com fibra. Tratamento (lavagem/condicionamento) é instrução, não nome de novo ingrediente.
Suportes existentes: Placa / tronco, Vaso de Barro, Vaso plástico, Vaso plástico vasado, Cachepô de Madeira, Árvore viva, Raízes soltas. Usar IDs de assets efetivamente cadastrados; conferir nomes/caminhos antes de salvar. Não introduzir pedra-pomes. Não trocar perlita por brita ou argila sem fundamentação física. Estrelas de suporte são independentes do IDC/IAR e exigem evidência; se não houver, usar `null`, não inventar.

## 7. Fluxo de criação obrigatória
**A. Inventário:** conferir se a espécie já existe por nome aceito/sinônimos, evitar duplicação, definir slug e arquivo JS, registro em índice/importações.
**B. Pesquisa:** montar matriz de fontes e produtores, taxonomia, ecologia, morfologia, flores, clima, fenologia, imagens e licenças.
**C. Redação:** preencher cada menu conforme seção 1, aplicar RETS 1.0, conferir metas, precisão, tom claro e ausência de cidades/estados nas comparações regionais.
**D. Índices:** calcular IDC 3.2 e IAR 2.0 em ambos os cenários, justificar notas e testar faixas/estrelas.
**E. MACS:** comparar receita principal e candidatas, classificar ingredientes/percentuais separadamente, conferir soma e coerência visual, selecionar exatamente duas alternativas sem percentuais.
**F. Implementação:** seguir a estrutura JS real do site e layout V5.1, cadastrar fotos/assets e índices; preservar padrões de export/import.
**G. Auditoria estática:** validar sintaxe JS, imports, campos, contagem de palavras, somas, assets, URLs, foto/licença, taxonomia, índices, fonte de cada afirmação e ausência de contradições.
**H. Auditoria funcional:** executar testes no Chromium/Playwright desktop/mobile; abrir card, ficha, galeria, menus, cultivo ideal, substrato, outras misturas, índices e navegação; verificar console, rede, imagens, responsividade e regressões. Capturas e execução precisam ser registradas; não declarar sucesso sem evidência.
**I. Encerramento:** gravar ficha, matriz de evidências, controle e commits no GitHub; informar status separado: pesquisa documental, MACS, integração, licença de imagens, testes funcionais e pendências. Só declarar **FICHA COMPLETA** se todos os itens obrigatórios estiverem aprovados; nível MACS D pode ser documentalmente concluído, mas não chamado de homologação científica quantitativa.

## 8. Checklist de aceite para qualquer conversa futura
- [ ] Nome aceito e sinônimos confirmados; híbrido/cf. tratado corretamente.
- [ ] Todos os menus e mínimos editoriais revisados, sem preenchimento artificial.
- [ ] Fontes rastreáveis para alegações botânicas e recomendações.
- [ ] Até 25 produtores brasileiros procurados, contagem real documentada.
- [ ] IDC 3.2 calculado, faixa e estrelas conferidas.
- [ ] IAR 2.0 calculado separadamente para litoral e montanha.
- [ ] MACS 1.1 com evidências independentes de ingredientes e percentuais.
- [ ] Receita principal 100% por volume quando aplicável; montagem principal respeitada.
- [ ] Exatamente 2 alternativas sem percentuais na interface.
- [ ] Quatro fotografias identificadas, licenciadas e carregando.
- [ ] Assets existentes e adequados; cultivo ideal não reduzido a miniatura indevida.
- [ ] RETS 1.0: contagem, alturas naturais, tolerância e evidências desktop/mobile registradas.
- [ ] Sintaxe/importações, renderização desktop/mobile e regressão aprovadas.
- [ ] Matriz, ficha, fontes, créditos, commits e testes documentados.
- [ ] Nenhuma pendência oculta ou homologação alegada sem evidência.

## 9. Saída obrigatória ao usuário
Informar nome da espécie, arquivo criado, classificação taxonômica, fontes e produtores efetivamente consultados, foto/crédito/licença, IDC, IAR litoral/montanha, MACS composição/percentuais, receita principal, duas alternativas, resultados dos testes, commits e pendências. Quando um recurso estiver indisponível, explicitar bloqueio e não substituir por afirmação de sucesso.

## 10. RETS 1.0 — Equilíbrio textual e simetria (layout V5.1)
Contar todos os tokens visíveis do painel Adubação recomendada (A), incluindo títulos, doses, períodos e alerta; excluir ícones e elementos ocultos. Separar por espaços e contar tokens com letras ou números. A proporção de 75% foi testada em 10 fichas e REJEITADA como regra de dimensionamento: nenhuma ficha atingiu a faixa textual e nenhuma das 20 medições desktop ficou dentro de 15 px. Portanto, 75% não é meta vigente nem deve ser aplicada às fichas. Subtrair do orçamento os títulos, selos, nome do suporte e perfil radicular/hídrico; distribuir o saldo entre resumo e texto do método principal conforme necessidade técnica. Não contar alternativas ocultas. As metas fixas anteriores do resumo e método principal ficam substituídas; alternativas mantêm 25–45 palavras no modelo do repositório.
A hipótese de 75% foi rejeitada. A preferência editorial definida para a RETS é manter o menu Adubação compacto, sem distribuição artificial de espaços entre seus quatro blocos, e ajustar o menu Cultivo por síntese textual. Reduzir redundâncias no resumo e no método principal, preservando integralmente os requisitos botânicos, o manejo essencial e a precisão técnica; alternativas permanecem nos dados. A contagem de palavras é diagnóstico auxiliar, nunca alvo fixo. A diferença de altura desktop até 15 px continua como meta de validação, sem alongar cartões de adubação. Meta de diferença absoluta até 15 pixels CSS em desktop, com colunas iguais e alinhadas no topo. Testar larguras desktop de 1280 e 1440 px e mobile de 390 px; no mobile empilhar sem exigir alturas iguais. Não alterar fontes, imagens, doses, índices, receitas ou conteúdo essencial; não preencher artificialmente. Se a meta não for atingível sem perda técnica, registrar exceção. Preservar alternativas nos dados. Registrar por ficha A, C, meta, alturas, diferença, largura e status; não declarar homologação sem teste. Manter quatro blocos de adubação abertos, alerta amarelo, selo Recomendação principal e retirar selo Melhor escolha redundante.
Histórico V5.0: verificação editorial registrada em 157 fichas, 314 textos, 16 blocos. Piloto RETS em 10 fichas: 30 medições Chromium; 0/20 medições desktop dentro de 15 px; hipótese de 75% rejeitada. Não homologado; nova calibração visual pendente.
