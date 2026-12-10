// Refinamento final — Lote 23.

export const phalaenopsisMannii = {
    errosComuns: [
    "Manter raízes em substrato compacto.",
    "Deixar água acumulada na coroa.",
    "Expor folhas ao sol direto forte.",
    "Cultivar em ambiente abafado, sem circulação de ar.",
    "Usar vaso grande com secagem lenta.",
    "Cortar hastes verdes que ainda podem florescer.",
    "Deixar a montagem secar por muitos dias.",
    "Aplicar adubo concentrado nas raízes."
],
  "indiceDificuldadeCultivo": {
    "versao": "IDC 3.2 — selo por facilidade",
    "escala": "dificuldade",
    "indice": 39,
    "classificacao": "Moderada",
    "cultivoEstrelas": 3,
    "criterios": {
      "temperatura": {
        "notaDificuldade": 2,
        "justificativa": "Clima quente a ameno. Estimativa editorial baseada na ficha atual; validação bibliográfica pendente.",
        "apoio": "indireta",
        "fontes": [
          "https://github.com/nickolasbarreiros-lang/nickolasbarreiros-lang.github.io/blob/main/dados/orquideas/phalaenopsis-mannii.js"
        ],
        "peso": 15
      },
      "rega": {
        "notaDificuldade": 3,
        "justificativa": "Regar conforme secagem do suporte. Estimativa editorial baseada na ficha atual; validação bibliográfica pendente.",
        "apoio": "indireta",
        "fontes": [
          "https://github.com/nickolasbarreiros-lang/nickolasbarreiros-lang.github.io/blob/main/dados/orquideas/phalaenopsis-mannii.js"
        ],
        "peso": 15
      },
      "umidade": {
        "notaDificuldade": 3,
        "justificativa": "Florestas úmidas. Estimativa editorial baseada na ficha atual; validação bibliográfica pendente.",
        "apoio": "indireta",
        "fontes": [
          "https://github.com/nickolasbarreiros-lang/nickolasbarreiros-lang.github.io/blob/main/dados/orquideas/phalaenopsis-mannii.js"
        ],
        "peso": 10
      },
      "ventilacao": {
        "notaDificuldade": 2,
        "justificativa": "Boa ventilação. Estimativa editorial baseada na ficha atual; validação bibliográfica pendente.",
        "apoio": "indireta",
        "fontes": [
          "https://github.com/nickolasbarreiros-lang/nickolasbarreiros-lang.github.io/blob/main/dados/orquideas/phalaenopsis-mannii.js"
        ],
        "peso": 10
      },
      "luminosidade": {
        "notaDificuldade": 2,
        "justificativa": "Luz filtrada. Estimativa editorial baseada na ficha atual; validação bibliográfica pendente.",
        "apoio": "indireta",
        "fontes": [
          "https://github.com/nickolasbarreiros-lang/nickolasbarreiros-lang.github.io/blob/main/dados/orquideas/phalaenopsis-mannii.js"
        ],
        "peso": 10
      },
      "raizesSubstrato": {
        "notaDificuldade": 3,
        "justificativa": "Evitar água estagnada e perda radicular. Estimativa editorial baseada na ficha atual; validação bibliográfica pendente.",
        "apoio": "indireta",
        "fontes": [
          "https://github.com/nickolasbarreiros-lang/nickolasbarreiros-lang.github.io/blob/main/dados/orquideas/phalaenopsis-mannii.js"
        ],
        "peso": 10
      },
      "sazonalidade": {
        "notaDificuldade": 2,
        "justificativa": "Redução moderada no inverno, sem seca extrema. Estimativa editorial baseada na ficha atual; validação bibliográfica pendente.",
        "apoio": "indireta",
        "fontes": [
          "https://github.com/nickolasbarreiros-lang/nickolasbarreiros-lang.github.io/blob/main/dados/orquideas/phalaenopsis-mannii.js"
        ],
        "peso": 10
      },
      "floracao": {
        "notaDificuldade": 3,
        "justificativa": "Exigência floral não quantificada; nota neutra. Estimativa editorial baseada na ficha atual; validação bibliográfica pendente.",
        "apoio": "indireta",
        "fontes": [
          "https://github.com/nickolasbarreiros-lang/nickolasbarreiros-lang.github.io/blob/main/dados/orquideas/phalaenopsis-mannii.js"
        ],
        "peso": 20
      }
    },
    "faixas": {
      "muitoFacil": "0–25",
      "facil": "26–35",
      "moderada": "36–50",
      "dificil": "51–89",
      "extrema": "90–100"
    }
  },
  "indiceAdaptacaoRegional": {
    "versao": "IAR 2.0 — revisão científica",
    "escala": "compatibilidade regional",
    "metodo": "Estimativa provisória a partir dos campos de habitat, clima e clima para floração da própria ficha (fontes já registradas). Sem gatilho publicado, a nota de floração fica neutra. Epífita de florestas úmidas entre cerca de 500 e 1.500 m, clima quente a ameno, inverno mais seco; floresce em litoral e montanha, e plantas de regiões altas podem preferir noites amenas.",
    "litoralQuente": {
      "indice": 80,
      "estrelas": 4,
      "fatores": {
        "habitatNatural": {
          "nota": 3,
          "peso": 30
        },
        "temperatura": {
          "nota": 5,
          "peso": 30
        },
        "aguaUmidade": {
          "nota": 4,
          "peso": 5
        },
        "ventilacao": {
          "nota": 4,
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
      "indice": 80,
      "estrelas": 4,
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
          "nota": 4,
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
      "texto": "Boa adaptação ao litoral quente: gosta de calor e boa umidade, com ventilação. Floresce com raízes ativas e regas regulares no crescimento; no inverno mais seco, reduza as regas quando a atividade diminuir. Evite água parada na coroa à noite e ar abafado."
    },
    "montanhaFrio": {
      "texto": "Boa adaptação à montanha, de clima quente a ameno; plantas de regiões altas podem preferir noites amenas. Floresce com raízes ativas e regas regulares no crescimento. Proteja do frio forte e, em dias frios, regue só de manhã e reduza no inverno mais seco."
    }
  },

    dica: "🏆 Esta Phalaenopsis de crescimento naturalmente inclinado ou pendente precisa de raízes arejadas e umidade regular, sem substrato compacto. Prefira vaso ventilado ou montagem que permita observar a secagem das raízes, com luz filtrada e proteção contra sol forte. Regue no verão no fim da tarde e no inverno de manhã, e evite água parada na coroa das folhas. Não corte hastes ainda verdes automaticamente após a queda das flores: observe se permanecem ativas antes de removê-las. A estabilidade da planta favorece enraizamento e novas florações.",
    "id": "phalaenopsis-mannii",
    "nome": "Phalaenopsis mannii",
    "genero": "Phalaenopsis",
    "sinonimo": "Polychilos mannii",
    "tipo": "Espécie botânica",
    "dificuldade": "Moderada",
    "caracteristicas": [
        "Epífita de porte pequeno a médio",
        "Crescimento levemente pendente",
        "Flores cerosas de 3–5 cm",
        "Perfume cítrico/mandarina",
        "Hastes longas e multiflorais",
        "Habitat próximo a rios e córregos",
        "500–1.500 m",
        "Inverno relativamente mais seco"
    ],
    "fotos": [
        "imagens/Phalaenopsis mannii/Phalaenopsis mannii1.jpg",
        "imagens/Phalaenopsis mannii/Phalaenopsis mannii2.jpg",
        "imagens/Phalaenopsis mannii/Phalaenopsis mannii3.jpg",
        "imagens/Phalaenopsis mannii/Phalaenopsis mannii4.jpg"
    ],
    "descricao": "Uma Phalaenopsis bem diferente das híbridas de floricultura! A Phalaenopsis mannii tem crescimento naturalmente um pouco pendente e produz flores cerosas de 3 a 5 cm, amarelo-esverdeadas e marcadas por castanho-avermelhado. Além do desenho marcante, as flores podem exalar um agradável perfume lembrando mandarina. Na natureza cresce sobre cascas rugosas em florestas úmidas próximas a rios e córregos, geralmente entre 500 e 1.500 m. Suas hastes podem chegar perto de 45 cm e carregar muitas flores sucessivas, por isso não devem ser cortadas enquanto permanecerem verdes e ativas.",
    "origem": "Himalaia Oriental e sul da China",
    "regiao": "Nepal · Assam · Myanmar · Vietnã · Yunnan",
    "habitat": "Epífita de florestas úmidas e sombreadas, junto a rios e córregos, do leste do Himalaia ao sul da China e Vietnã. Cresce sobre árvores de casca áspera, entre cerca de 500 e 1.500 metros de altitude.",
    "clima": "Quente a ameno, com luz filtrada, umidade regular e redução moderada das chuvas no inverno.",
    "climaFloracao": "Prefere clima quente a intermediário, boa umidade e ventilação. Pode florescer no litoral e na montanha, mas plantas de regiões mais altas podem preferir noites amenas. No período de crescimento, mantenha raízes ativas e regas regulares. Quando a atividade diminuir, espace moderadamente as regas para acompanhar a estação mais seca, sem desidratar a planta. Noites um pouco mais frescas podem favorecer as hastes.",
    "iluminacao": {
        "sombrite": "65% a 80%",
        "solDireto": "Não permitido",
        "horario": "",
        "observacoes": "Prefere baixa luminosidade, com luz difusa e clara, sem sol direto sobre as folhas. Um sombrite de 65% a 80% é uma referência inicial, com boa ventilação para evitar o aquecimento. Folhas firmes e crescimento regular sugerem equilíbrio; folhas muito escuras e crescimento frouxo podem indicar sombra excessiva. Amarelecimento localizado e manchas secas pedem maior proteção. Ajuste a claridade gradualmente.",
        "seloLuz": "azul"
    },
    "floracao": "Produz hastes finas, arqueadas ou pendentes, que podem alcançar cerca de 45 cm e abrir numerosas flores sucessivamente. As flores cerosas medem aproximadamente 3 a 5 cm, são amarelas ou amarelo-esverdeadas e apresentam manchas e faixas castanhas bem marcadas. O perfume é cítrico, lembrando mexerica. A floração da haste pode se prolongar por até três meses, graças à abertura gradual dos botões. Na região de origem, floresce na primavera.",
    "mesesFloracao": [3, 4],
    "mesesFloracaoIndicativos": true,
    "statusCalendarioFloracao": "indeterminado",
    "adubacao": "🌿 Orgânica: Não recomendada: as raízes finas desta planta queimam com facilidade perto de adubo sólido.\n🧪 Mineral / Liberação lenta: Não recomendada: o adubo de liberação lenta concentra sais perto das raízes finas desta planta.\n💧 Foliar / Líquido: FORTH Orquídeas Manutenção 20-20-20: 1 g (½ colher de café rasa) por litro de água. Hidrate previamente as raízes e aplique na face inferior das folhas. <strong>Período:</strong> repita a aplicação a cada 15 dias. Se no frio não houver pontas radiculares verdes em expansão nem folhas novas, passe para 30 dias.\n🌱 Bioestimulantes / Raízes: <strong>SeaCrop</strong> (1 mL por litro de água, a cada 15 dias) ou <strong>Rootex</strong> (0,5 g por litro de água, a cada 30 dias). Aplique nas raízes utilizando <strong>apenas um</strong> dos produtos (nunca simultaneamente).",
    "rega": "Na fase ativa, regue abundantemente quando as raízes perderem o verde e o suporte estiver quase seco. No inverno, aumente moderadamente o intervalo, imitando a estação mais seca do habitat sem desidratar a planta. Evite água parada na coroa e nas axilas, principalmente durante a noite.",
    "suporte": "🥇 Placa de cortiça ou madeira com pequena almofada de esfagno — acompanha muito bem o hábito pendente.\n🥈 Vaso transparente pequeno e muito perfurado.\n🥉 Cesto vazado com casca grossa.\nEvite recipientes profundos e abafados.",
    substrato: ["casca de pinus média + chips de coco médios preparados + carvão vegetal médio","casca de macadâmia média + casca de pinus média + chips de coco médios preparados"],
    formasCultivo: {
        perfilVisual: "phalaenopsis-epifita-pendente-raizes-aereas",
        destaque: "Placa / tronco",
        resumo: "Espécie epífita de crescimento levemente pendente. Montagem em cortiça ou madeira rugosa com esfagno mínimo acompanha o hábito natural e favorece ventilação radicular. A superfície aberta permite observar as raízes e acomodar as folhas, com reserva hídrica ajustada à evaporação.",
        metodos: [
            { nome: "Placa / tronco", asset: "placa-tronco", estrelas: null, status: "Mais recomendado na ficha", texto: "Cortiça ou madeira rugosa com pequena almofada de esfagno sob as raízes; manter folhas e hastes com espaço para pender. Fixe a base delicadamente, sem pressionar as folhas ou as pontas radiculares. Distribua o esfagno de maneira solta e posicione a montagem para a água escorrer das folhas. Observe a umidade ao longo do dia e ajuste a hidratação. Revise as amarrações e preserve as raízes aderidas." },
            { nome: "Vaso plástico vasado", asset: "vaso-plastico-vasado", estrelas: null, status: "Alternativa", texto: "Vaso transparente pequeno e muito perfurado, com mistura grossa e circulação de ar." },
            { nome: "Cachepô de Madeira", asset: "cesto-madeira", estrelas: null, status: "Alternativa", texto: "Cesto vazado com casca grossa, favorecendo raízes arejadas e crescimento pendente." },
            { nome: "Vaso de Barro", asset: "vaso-barro", estrelas: null, status: "Uso condicional", texto: "Recipiente pequeno e aberto, com atenção à secagem e sem abafamento das raízes." }
        ]
    },
    substratoVisual: {
        titulo: "Substrato ideal",
        contexto: "Mistura aerada para vaso ou cesto; placa com esfagno mínimo",
        resumo: "Raízes epífitas precisam de ar e umidade moderada, com secagem parcial entre regas. Em placa, basta pequena almofada de esfagno sob as raízes.",
        justificativa: "Phalaenopsis mannii apresenta hábito levemente pendente e se beneficia de raízes ventiladas e umidade regular. A montagem em placa ou tronco com pequena almofada de esfagno solto permite boa circulação de ar. Em vaso vasado ou cesto, o pinus e os chips de coco preparados oferecem apoio, enquanto a brita limpa e o carvão mantêm a drenagem. Evite água acumulada na coroa e secagem prolongada; em períodos mais frios, reduza as regas apenas moderadamente.",
        receitaTexto: "35% casca de pinus média + 30% chips de coco médios preparados + 25% brita pequena limpa e sem pó + 10% carvão vegetal médio.",
        perfil: ["Epífita pendente", "Raízes aeradas", "Umidade no crescimento", "Inverno ligeiramente mais seco", "Hastes persistentes"],
        comportamento: [
            { nome: "Retenção", valor: 3, icone: "💧" },
            { nome: "Aeração", valor: 5, icone: "💨" },
            { nome: "Secagem", valor: 4, icone: "⚡" },
            { nome: "Compactação", valor: 1, icone: "🧱" }
        ],
        itens: [
            { asset: "casca-pinus", nome: "Casca de pinus média", proporcao: "35%", nota: "estrutura", finalidade: "O pinus médio oferece pontos de fixação às raízes da epífita pendente, mantendo espaços livres no cesto que substitui a montagem sobre casca áspera." },
            { asset: "chips-coco", nome: "Chips de coco médios preparados", proporcao: "30%", nota: "umidade", finalidade: "Os chips médios preparados conservam água junto às raízes durante o crescimento, compensando a evaporação do cesto sem impedir a redução moderada das regas no inverno." },
            { asset: "brita-fina", nome: "Brita pequena limpa e sem pó", proporcao: "25%", nota: "aeração", finalidade: "A brita pequena lavada fornece apoio mineral às raízes e estabilidade ao recipiente, mantendo espaços livres para escoamento sem acumular pó junto à planta." },
            { asset: "carvao", nome: "Carvão vegetal médio", proporcao: "10%", nota: "porosidade", finalidade: "O carvão médio separa os chips das cascas, preservando canais de ar quando a umidade das condições florestais retarda a secagem do suporte." }
        ],
        alerta: "Evitar água acumulada na coroa, sol forte, vasos abafados e substrato permanentemente molhado no inverno. Não cortar hastes ainda verdes; reduzir regas apenas moderadamente na estação mais seca.",
        notaEvidencia: "MACS 1.1 — revisão documental: Phalaenopsis mannii é epífita levemente pendente, de raízes ventiladas, com umidade no crescimento e inverno moderadamente mais seco. Placa/tronco com pequena almofada de esfagno de fibra longa solto é suporte principal; estrelas dos suportes permanecem sem atribuição por ausência de classificação técnica individual fundamentada. Receita visual alternativa para vaso vasado/cesto: 35% pinus médio + 30% chips coco médios preparados + 25% brita pequena limpa e sem pó + 10% carvão vegetal médio = 100%; receitaTexto e itens concordam. Duas alternativas qualitativas sem percentuais; somente a receita principal é quantificada. Não há demonstração experimental de superioridade. Preservar hastes verdes, evitar água na coroa e observar secagem sem repouso seco severo. Sem ensaio quantitativo específico nem consulta individualizada a até 25 produtores brasileiros; percentuais e estrelas NÃO HOMOLOGADOS ERRATA MACS 1.1 (2026-11-04): duas misturas alternativas sem percentuais; somente a principal totaliza 100%. Materiais escolhidos por adequação horticultural, não por disponibilidade de assets. Revisão corretiva validada em Chromium na execução 41836176480; alterações posteriores exigem nova validação.",
    },
    selosCultivo: {
        rega: { nivel: "frequente", regime: "reduzir-inverno" },
        climaFloracao: { faixa: "quente" }
    },
    avaliacoes: { cultivo: 3, floracao: 5, perfume: 2, luminosidade: 2, agua: 4, raridade: 4 },
    notaAvaliacoes: "IOSPE e Smithsonian documentam flores sucessivas, perfume cítrico e habitat sombreado úmido. Manual Orchid Cambodia descreve perfume leve. AOS relata raridade em cultivo, sem levantamento comercial brasileiro atual. Cultivo e água são inferências horticulturais, com redução no inverno. Fontes: https://www.orchidspecies.com/phalmannii.htm ; https://collections.si.edu/search/detail/edanmdm%3Aofeo-sg_2017-0519A ; https://www.aos.org/orchid-care/phalaenopsis-the-genus"
};
