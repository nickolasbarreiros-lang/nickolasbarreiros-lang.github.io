// Refinamento final — Lote 17.
// Nome de coleção preservado; Kew atualmente inclui as formas alba em Cattleya lundii.

export const laeliaLundiiAlba = {
    errosComuns: [
    "Usar vaso grande e profundo.",
    "Compactar esfagno sobre raízes finas.",
    "Manter a planta em sombra excessiva.",
    "Deixar a montagem secar por vários dias.",
    "Impor à planta um repouso seco severo.",
    "Manter raízes encharcadas em noites frias.",
    "Dividir touceiras ainda pequenas demais.",
    "Tratar a forma alba como mais tolerante à sombra."
],
  "indiceDificuldadeCultivo": {
    "versao": "IDC 3.2 — selo por facilidade",
    "escala": "dificuldade",
    "indice": 36,
    "classificacao": "Moderada",
    "cultivoEstrelas": 3,
    "criterios": {
      "temperatura": {
        "notaDificuldade": 2,
        "justificativa": "Intermediário a quente; há registro de 9 a 22 °C.",
        "apoio": "direta",
        "fontes": [
          "https://orchidspecies.com/laelialundii.htm",
          "https://orchid.guru/content/orchids/l/laelia/lundii",
          "https://cattleyaorchidsource.blogspot.com/2010/02/laelia-lundii.html"
        ],
        "peso": 15
      },
      "rega": {
        "notaDificuldade": 3,
        "justificativa": "Prefere ficar mais para o seco, mas pode pedir rega diária no calor.",
        "apoio": "direta",
        "fontes": [
          "https://orchid.guru/content/orchids/l/laelia/lundii"
        ],
        "peso": 15
      },
      "umidade": {
        "notaDificuldade": 2,
        "justificativa": "Habitat em interior seco e ventilado.",
        "apoio": "indireta",
        "fontes": [
          "https://www.aos.org/laelia-sec-microlaelia"
        ],
        "peso": 10
      },
      "ventilacao": {
        "notaDificuldade": 3,
        "justificativa": "Boa circulação de ar é indispensável.",
        "apoio": "direta",
        "fontes": [
          "https://cattleyaorchidsource.blogspot.com/2010/02/laelia-lundii.html",
          "https://www.aos.org/laelia-sec-microlaelia"
        ],
        "peso": 10
      },
      "luminosidade": {
        "notaDificuldade": 3,
        "justificativa": "Luz forte; média a alta.",
        "apoio": "direta",
        "fontes": [
          "https://cattleyaorchidsource.blogspot.com/2010/02/laelia-lundii.html",
          "https://orchid.guru/content/orchids/l/laelia/lundii",
          "https://www.orchidweb.com/orchids/cattleya-alliance/species/laelia-lundii"
        ],
        "peso": 10
      },
      "raizesSubstrato": {
        "notaDificuldade": 3,
        "justificativa": "Mistura grossa e drenante, cesto ou placa.",
        "apoio": "direta",
        "fontes": [
          "https://orchid.guru/content/orchids/l/laelia/lundii",
          "https://cattleyaorchidsource.blogspot.com/2010/02/laelia-lundii.html"
        ],
        "peso": 10
      },
      "sazonalidade": {
        "notaDificuldade": 2,
        "justificativa": "Habitat com estação seca; sem repouso obrigatório descrito.",
        "apoio": "indireta",
        "fontes": [
          "https://www.aos.org/laelia-sec-microlaelia"
        ],
        "peso": 10
      },
      "floracao": {
        "notaDificuldade": 2,
        "justificativa": "Floresce sem exigir condição especial.",
        "apoio": "direta",
        "fontes": [
          "https://orchid.guru/content/orchids/l/laelia/lundii"
        ],
        "peso": 20
      }
    },
    "faixas": {
      "muitoFacil": "0–25",
      "facil": "26–35",
      "moderada": "36–50",
      "dificil": "51–89",
      "muitoDificil": "90–100"
    }
  },
  "indiceAdaptacaoRegional": {
    "versao": "IAR 2.0 — revisão científica",
    "escala": "compatibilidade regional",
    "metodo": "Estimativa provisória a partir dos campos de habitat, clima e clima para floração da própria ficha (fontes já registradas). Sem gatilho publicado, a nota de floração fica neutra. Matas úmidas a sazonalmente secas, cerca de 740 a 1.000 m, clima quente a intermediário e bem ventilado; floresce em litoral e montanha com proteção do frio intenso.",
    "litoralQuente": {
      "indice": 75,
      "estrelas": 4,
      "fatores": {
        "habitatNatural": {
          "nota": 3,
          "peso": 30
        },
        "temperatura": {
          "nota": 4,
          "peso": 30
        },
        "aguaUmidade": {
          "nota": 4,
          "peso": 5
        },
        "ventilacao": {
          "nota": 5,
          "peso": 5
        },
        "luminosidade": {
          "nota": 4,
          "peso": 5
        },
        "sazonalidade": {
          "nota": 4,
          "peso": 5
        },
        "floracao": {
          "nota": 4,
          "peso": 20
        }
      }
    },
    "montanhaFrio": {
      "indice": 81,
      "estrelas": 5,
      "fatores": {
        "habitatNatural": {
          "nota": 4,
          "peso": 30
        },
        "temperatura": {
          "nota": 4,
          "peso": 30
        },
        "aguaUmidade": {
          "nota": 4,
          "peso": 5
        },
        "ventilacao": {
          "nota": 5,
          "peso": 5
        },
        "luminosidade": {
          "nota": 4,
          "peso": 5
        },
        "sazonalidade": {
          "nota": 4,
          "peso": 5
        },
        "floracao": {
          "nota": 4,
          "peso": 20
        }
      }
    }
  },
  "adaptacaoRegional": {
    "litoralQuente": {
      "texto": "Boa adaptação ao litoral quente, com ventilação forte e muita claridade filtrada. Não precisa de frio para florescer. Mantenha regas regulares no crescimento, reduza depois da maturação dos pseudobulbos e evite local abafado, que favorece doenças, e não deixe água parada junto à base dos pseudobulbos."
    },
    "montanhaFrio": {
      "texto": "Ótima adaptação à montanha, de clima quente a intermediário, desde que proteja do frio intenso e de noites muito frias. Floresce com claridade filtrada e boa ventilação. Em dias frios e úmidos, espace as regas para o substrato secar entre uma e outra."
    }
  },

    dica: "🏆 A forma alba de Cattleya lundii precisa dos mesmos cuidados básicos da espécie, independentemente da cor clara das flores. Mantenha a touceira compacta em suporte durável ou vaso pequeno, com rizoma superficial e raízes ventiladas. Ofereça luminosidade intensa filtrada e regas regulares durante a brotação, permitindo secagem rápida. Evite separar pequenos grupos de pseudobulbos apenas para multiplicar a planta: divisões frágeis podem demorar a florescer. Preserve raízes ativas e reduza a água gradualmente quando o crescimento desacelerar.",
    id: "laelia-lundii-alba",
    nome: "Cattleya lundii f. alba",
    genero: "Cattleya",
    sinonimo: "Laelia lundii f. alba; nome aceito da espécie: Cattleya lundii",
    tipo: "Forma alba horticultural de espécie botânica",
    dificuldade: "Moderada",
    caracteristicas: [
        "Forma alba rara",
        "Miniatura epífita",
        "Flores claras de 3–4 cm",
        "Cultivo montado favorecido"
    ],
    fotos: [
        "imagens/Cattleya lundii f. alba/Cattleya lundii f. alba1.webp",
        "imagens/Cattleya lundii f. alba/Cattleya lundii f. alba2.webp",
        "imagens/Cattleya lundii f. alba/Cattleya lundii f. alba3.jpg",
        "imagens/Cattleya lundii f. alba/Cattleya lundii f. alba4.jpg"
    ],
    descricao: "Cattleya lundii f. alba é a designação horticultural da forma de flores claras de Cattleya lundii, pequena orquídea epífita sul-americana. A planta forma touceiras compactas, com pseudobulbos delicados e folhas estreitas, quase cilíndricas. Suas flores brancas contrastam com a coloração mais pigmentada de outras seleções da espécie; as flores medem cerca de três a quatro centímetros. A espécie ocorre em ambientes tropicais sujeitos à sazonalidade das chuvas, incluindo formações vegetais brasileiras. O porte reduzido e a arquitetura das raízes epífitas tornam a planta particularmente interessante para cultivo montado em suportes pequenos.",
    origem: "América do Sul",
    regiao: "Forma clara de C. lundii · espécie nativa do Brasil, Bolívia, Paraguai e Argentina",
    habitat: "Como a espécie, vive como epífita, raramente sobre rochas, em matas úmidas a sazonalmente secas de regiões quentes, com registros entre cerca de 740 e 1.000 metros de altitude, onde as raízes recebem boa ventilação.",
    clima: "Quente a intermediário, com ventilação regular, luminosidade filtrada e alternância sazonal na disponibilidade de água.",
    climaFloracao: "Gosta de clima quente a intermediário, boa ventilação e bastante claridade filtrada. Pode florescer no litoral e na montanha, com proteção contra frio intenso. A coloração branca das flores não significa que precise de sombra forte. Mantenha regas regulares enquanto os pseudobulbos crescem e aumente um pouco os intervalos depois da maturação. Não precisa de repouso seco rigoroso; touceiras adultas tendem a florescer melhor.",
    iluminacao: {
        sombrite: "50% a 60%",
        solDireto: "Permitido com restrição",
        horario: "Início da manhã ou final da tarde",
        observacoes: "Prefere luminosidade alta e filtrada, suficiente para manter crescimento compacto e pseudobulbos firmes. Um sombrite de 50% a 60% é uma referência inicial, com boa ventilação e proteção contra calor excessivo. Depois de aclimatada, admite sol suave no início da manhã ou no final da tarde, evitando o sol forte. Folhas firmes e crescimento compacto indicam bom equilíbrio; folhas muito escuras, pseudobulbos fracos e poucas flores podem sugerir pouca luz. Amarelecimento brusco e manchas secas pedem mais proteção. Faça mudanças gradualmente.",
        seloLuz: "vermelho"
    },
    mesesFloracao: [5, 6, 7, 8, 9],
    floracao: "Floresce principalmente no inverno e na primavera, entre maio e setembro, podendo variar conforme o ambiente. As hastes curtas produzem geralmente uma ou duas flores, ocasionalmente três, com aproximadamente 3 a 4 cm. Na forma alba, sépalas e pétalas são brancas, e o labelo permanece predominantemente claro, sem a pigmentação púrpura das formas típicas. O perfume pode ser suave, embora pouco caracterizado nesta forma. As flores podem durar cerca de três semanas em cultivo.",
    adubacao: "🌿 Orgânica: Não recomendada: as raízes finas desta planta queimam com facilidade perto de adubo sólido.\n🧪 Mineral / Liberação lenta: Não recomendada: o adubo de liberação lenta concentra sais perto das raízes finas desta planta.\n💧 Foliar / Líquido: FORTH Orquídeas Manutenção 20-20-20: 1 g (½ colher de café rasa) por litro de água. Hidrate previamente as raízes e aplique na face inferior das folhas. <strong>Período:</strong> repita a aplicação a cada 15 dias. Quando os pseudobulbos novos estiverem firmes e as folhas expandidas, passe para 30 dias e retome o intervalo de 15 dias quando surgirem novos brotos.\n🌱 Bioestimulantes / Raízes: <strong>SeaCrop</strong> (1 mL por litro de água, a cada 15 dias) ou <strong>Rootex</strong> (0,5 g por litro de água, a cada 30 dias). Aplique nas raízes utilizando <strong>apenas um</strong> dos produtos (nunca simultaneamente).",
    rega: "Na brotação e emissão de raízes, regue bem e permita secagem rápida. Em montagem no verão, pode exigir regas diárias. Quando o crescimento desacelerar, aumente o intervalo entre irrigações, sem permitir desidratação severa dos pequenos pseudobulbos.",
    suporte: "🥇 Cortiça, galho ou madeira dura.\n🥈 Pequeno cachepô ou cesto de madeira.\n🥉 Vaso de barro pequeno, muito perfurado e preenchido com material grosseiro.",
    substrato: ["Casca de pinus média + Carvão vegetal médio + Fibra de coco lavada + Argila expandida pequena","Casca de macadâmia média + Casca de pinus média + Carvão vegetal médio + Argila expandida pequena"],
    formasCultivo: {
        perfilVisual: "miniatura-epifita-forma-alba",
        destaque: "Placa / tronco",
        resumo: "Forma alba miniatura de crescimento em touceira. Favorecer montagem firme em cortiça ou madeira durável, raízes arejadas, boa luz filtrada e secagem rápida entre regas. A superfície aberta permite observar a aderência radicular e a expansão dos pequenos pseudobulbos.",
        metodos: [
            { nome: "Placa / tronco", asset: "placa-tronco", estrelas: 5, status: "Mais recomendado na ficha", texto: "Cortiça, galho rugoso ou madeira dura, com espaço para a expansão da touceira e fixação estável. Fixe os segmentos antigos delicadamente, sem pressionar os brotos ou as pontas radiculares. Mantenha o rizoma descoberto e hidrate toda a superfície radicular. Observe a secagem e ajuste a frequência à temperatura e à ventilação. Preserve as raízes aderidas ao ampliar o suporte." },
            { nome: "Cachepô de Madeira", asset: "cesto-madeira", estrelas: 4, status: "Alternativa", texto: "Cestinho pequeno e muito ventilado, com partículas grosseiras e regas adaptadas à secagem." },
            { nome: "Vaso de Barro", asset: "vaso-barro", estrelas: 4, status: "Alternativa", texto: "Vaso pequeno, muito perfurado, com substrato grosso e arejado." },
            { nome: "Árvore viva", asset: "arvore-viva", estrelas: 3, status: "Uso condicional", texto: "Fixação em galho rugoso com claridade filtrada e regas regulares durante o estabelecimento." }
        ]
    },
    substratoVisual: {
        titulo: "Substrato ideal",
        contexto: "Montagem principal em placa; mistura alternativa para cesto ou vaso pequeno",
        resumo: "Mistura grosseira, arejada e de secagem perceptível, sem compactar raízes ou base da touceira.",
        justificativa: "A forma alba de Cattleya lundii mantém porte miniatura e se beneficia de montagem em placa ou tronco, com raízes bem ventiladas. Em cesto ou vaso pequeno, as cascas de macadâmia e pinus oferecem sustentação, enquanto a casca de arroz carbonizada e o carvão preservam espaços de ar. Escolha partículas proporcionais às raízes, fixe a planta com firmeza e permita secagem perceptível entre regas.",
        receitaTexto: "Proposta horticultural NÃO HOMOLOGADA, apenas para cesto ou vaso pequeno: 35% casca de macadâmia média + 30% casca de pinus média + 20% casca de arroz carbonizada + 15% carvão vegetal médio.",
        perfil: ["Forma alba", "Miniatura epífita", "Touceira compacta", "Raízes arejadas", "Luz filtrada abundante"],
        comportamento: [
            { nome: "Retenção", valor: 2, icone: "💧" },
            { nome: "Aeração", valor: 5, icone: "💨" },
            { nome: "Secagem", valor: 4, icone: "⚡" },
            { nome: "Compactação", valor: 1, icone: "🧱" }
        ],
        itens: [
            { asset: "casca-macadamia", nome: "Casca de macadâmia média", proporcao: "35%", nota: "estrutura", finalidade: "A macadâmia média oferece apoio durável à miniatura em cesto pequeno, permitindo que as raízes se fixem sem preencher todo o espaço disponível com cascas." },
            { asset: "casca-pinus", nome: "Casca de pinus média", proporcao: "30%", nota: "apoio radicular", finalidade: "O pinus médio conserva água durante a emissão de raízes novas, complementando a macadâmia sem impedir a secagem necessária à forma alba entre as regas." },
            { asset: "casca-arroz-carbonizada", nome: "Casca de arroz carbonizada", proporcao: "20%", nota: "aeração", finalidade: "A casca de arroz carbonizada acrescenta porosidade com pouco peso, mantendo canais de ar no recipiente reduzido durante os períodos de irrigação mais frequente." },
            { asset: "carvao", nome: "Carvão vegetal médio", proporcao: "15%", nota: "porosidade", finalidade: "O carvão médio separa os fragmentos orgânicos e preserva espaços livres junto às raízes, favorecendo a ventilação da miniatura durante a alternância sazonal de umidade." }
        ],
        alerta: "Evitar sombra excessiva, sol forte direto, vaso grande, esfagno compactado, raízes constantemente molhadas e divisões frequentes de touceiras pequenas.",
        notaEvidencia: "MACS 1.1 — revisão documental: Cattleya lundii f. alba (nome histórico Laelia lundii f. alba), miniatura epífita de touceira compacta; principal suporte placa/tronco, raízes arejadas e secagem entre regas. Receita visual alternativa para recipiente pequeno: 35% macadâmia média + 30% pinus médio + 20% casca de arroz carbonizada + 15% carvão vegetal médio = 100%; receitaTexto e itens concordam. Duas alternativas editoriais qualitativas distintas, sem percentuais; antigas proporções 45/25/20/10 e 40/30/20/10 constam somente do histórico da matriz, sem validação experimental. Assets de macadâmia, pinus, casca de arroz carbonizada e carvão cadastrados na biblioteca de cultivo. Estrelas dos suportes são heurísticas, não ensaios. Não há homologação quantitativa específica nem consulta individualizada a até 25 produtores brasileiros; percentuais e estrelas NÃO HOMOLOGADOS",
    },
    selosCultivo: {
        rega: { nivel: "frequente" },
        climaFloracao: { faixa: "quente" }
    },
    avaliacoes: { cultivo: 4, floracao: 3, perfume: 2, luminosidade: 4, agua: 2, raridade: 4 },
    notaAvaliacoes: "Mantém parâmetros da espécie típica do catálogo; Smithsonian documenta 1 a 3 flores e perfume agradável, Kew registra bioma sazonalmente seco. Intensidade do perfume e raridade da forma alba estimadas, sem dados específicos. https://gardens.si.edu/collections/explore/object/ofeo-sg_2008-1129A ; https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:60448106-2"
};
