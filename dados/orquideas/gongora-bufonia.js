// Refinamento Final — Lote 15.

export const gongoraBufonia = {
    id: "gongora-bufonia",
    nome: "Gongora bufonia",
    genero: "Gongora",
    sinonimo: "Gongora irrorata",
    tipo: "Espécie botânica",
    dificuldade: "Moderada",
    caracteristicas: ["Espécie brasileira", "Hastes pendentes", "Flores esculturais", "Perfume intenso", "Cultivo em cesto"],
    fotos: [
        "imagens/Gongora bufonia/Gongora bufonia1.jpeg",
        "imagens/Gongora bufonia/Gongora bufonia2.jpg",
        "imagens/Gongora bufonia/Gongora bufonia3.webp",
        "imagens/Gongora bufonia/Gongora bufonia4.webp"
    ],
    descricao: "Gongora bufonia é uma orquídea epífita brasileira que chama atenção pelas inflorescências longas e pendentes. Seus pseudobulbos sulcados sustentam folhas largas e plissadas, enquanto hastes que podem alcançar dezenas de centímetros exibem numerosas flores cerosas, de formato escultural e perfume marcante. As flores, com cerca de cinco centímetros, apresentam estruturas complexas associadas à polinização por abelhas das orquídeas. Nativa de florestas tropicais úmidas do Brasil, a espécie cresce apoiada em árvores, com raízes expostas à circulação de ar. O hábito floral descendente é uma característica especialmente importante de sua arquitetura natural.",
    origem: "Brasil",
    regiao: "Leste do Brasil, da Bahia e de Pernambuco a Santa Catarina · Mata Atlântica",
    habitat: "Epífita de florestas úmidas e sombreadas da Mata Atlântica, registrada em fragmento de baixa altitude em Santa Catarina e estudada em mata estacional a cerca de 850 metros, em Botucatu, no interior de São Paulo.",
    clima: "Quente a intermediário, com umidade ambiental regular, luz filtrada e circulação de ar ao redor do cesto suspenso.",
    climaFloracao: "Gosta de clima quente a intermediário, umidade elevada e boa ventilação, sendo adequada ao litoral. Na montanha, proteja do frio prolongado. Regue bem durante a formação dos pseudobulbos e mantenha umidade equilibrada depois da maturação. Não precisa de repouso seco para florescer. Deixe espaço livre abaixo da planta, pois suas hastes florais são longas e pendentes.",
    iluminacao: {
        sombrite: "60% a 70%",
        solDireto: "Não permitido",
        horario: "",
        observacoes: "Prefere luminosidade moderada e filtrada, em sombra clara, sem incidência direta de sol. Um sombrite de 60% a 70% é uma referência inicial, com ventilação constante para reduzir o aquecimento das folhas. Folhas firmes e crescimento regular indicam bom equilíbrio; folhas muito escuras, crescimento frouxo e floração escassa podem sugerir sombra excessiva. Amarelecimento rápido, manchas secas e folhas muito quentes pedem maior proteção. Ajuste a claridade gradualmente, sem expor a planta ao sol direto.",
        seloLuz: "amarelo"
    },
    mesesFloracao: [10,11,12,1,2],
    mesesFloracaoIndicativos: true,
    floracao: "Floresce principalmente da primavera ao verão, entre outubro e fevereiro. As hastes pendentes podem alcançar cerca de 80 cm e produzir até 30 flores exóticas, de aproximadamente 5 cm, em tons bege, rosados ou avermelhados com pintas escuras. O perfume é perceptível e costuma se intensificar no fim da manhã. Cada flor permanece vistosa por cerca de dois dias e começa a murchar entre o terceiro e o quarto; o conjunto da floração pode durar aproximadamente 15 dias.",
    adubacao: "🌿 Orgânica: Bokashi ou Himitsu (Alternativa: torta de mamona + farinha de osso), em porta-adubo ou aplicado longe dos brotos e raízes. 1 colher de chá (vaso pequeno, até cerca de 0,5 L) ou 1 colher de sopa (vaso grande, 1 L ou mais). <strong>Período:</strong> retire o adubo antigo e aplique uma nova dose 90 dias após a aplicação anterior.\n🧪 Mineral / Liberação lenta: FORTH Cote 15-09-12 5M, 4 g (1 colher de café) por vaso, em porta-adubo ou aplicado longe das raízes e dos brotos. <strong>Período:</strong> avalie a reposição a cada cinco meses após a aplicação.\n💧 Foliar / Líquido: FORTH Orquídeas Manutenção 20-20-20: 2 g (1 colher de café rasa) por litro de água. Hidrate previamente as raízes e aplique na face inferior das folhas. <strong>Período:</strong> repita a aplicação a cada 15 dias. Lave o substrato com água pura mensalmente; quando os pseudobulbos novos estiverem firmes, passe para 30 dias.\n🌱 Bioestimulantes / Raízes: <strong>SeaCrop</strong> (1 mL por litro de água, a cada 15 dias) ou <strong>Rootex</strong> (0,5 g por litro de água, a cada 30 dias). Aplique nas raízes utilizando <strong>apenas um</strong> dos produtos (nunca simultaneamente).",
    rega: "Durante a emissão de brotos e raízes, regue abundantemente e volte a molhar antes que o conjunto fique completamente seco. As raízes gostam de umidade, mas precisam de oxigênio contínuo. Após a maturação dos pseudobulbos, aumente discretamente o intervalo conforme a evaporação, sem permitir desidratação prolongada ou enrugamento acentuado.",
    suporte: "🥇 Cesto suspenso de madeira, com fundo e laterais bem abertos.\n🥈 Cesto plástico amplamente perfurado e suspenso.\n🥉 Cachepô muito vazado, instalado alto para permitir o livre caimento das hastes.",
    substrato: ["Casca de macadâmia média + Fibra de coco lavada + Casca de arroz carbonizada + Esfagno de fibra longa solto","Casca de pinus média + Fibra de coco lavada + Casca de arroz carbonizada + Carvão vegetal médio"],
    formasCultivo: {
        perfilVisual: "gongora-epifita-hastes-pendentes",
        destaque: "Cachepô de Madeira",
        resumo: "Epífita de florestas úmidas com hastes florais longas e descendentes. Precisa de cesto suspenso e aberto, sombra clara, raízes úmidas e ventiladas, sem bloqueio da saída das inflorescências. A estrutura aberta permite acompanhar os pseudobulbos e as raízes. A escolha deve considerar a resistência da madeira, a segurança da suspensão e a disponibilidade de hidratação regular.",
        metodos: [
            { nome: "Cachepô de Madeira", asset: "cesto-madeira", estrelas: 5, status: "Mais recomendado na ficha", texto: "Cesto suspenso, com fundo e laterais abertos, para que as hastes florais atravessem livremente a estrutura. Escolha um cesto resistente e proporcional à touceira, deixando espaço para novos crescimentos. Distribua a mistura indicada na ficha sem bloquear as aberturas inferiores ou laterais. Mantenha o rizoma superficial e fixe a planta caso esteja instável durante o enraizamento. Suspenda o conjunto longe de obstáculos que possam impedir o desenvolvimento das hastes pendentes. Observe a umidade interna antes de repetir a rega e permita o escoamento da água excedente. Confira regularmente a resistência da suspensão." },
            { nome: "Vaso plástico vasado", asset: "vaso-plastico-vasado", estrelas: 4, status: "Alternativa suspensa", texto: "Usar cesto plástico amplamente perfurado e suspenso, sem obstruir o fundo nem a passagem das hastes." },
            { nome: "Placa / tronco", asset: "placa-tronco", estrelas: 2, status: "Uso condicional", texto: "Montagem apenas onde seja possível garantir umidade frequente e espaço livre para hastes longas." },
            { nome: "Vaso de Barro", asset: "vaso-barro", estrelas: 1, status: "Pouco indicado", texto: "Vasos convencionais podem bloquear as hastes descendentes; preferir cesto suspenso com fundo aberto." }
        ]
    },
    substratoVisual: {
        titulo: "Substrato ideal",
        contexto: "Mistura para cesto suspenso com fundo aberto",
        resumo: "Substrato grosso e arejado, com reserva moderada de umidade para raízes ativas, sem compactação ou bloqueio das hastes.",
        justificativa: "Gongora bufonia produz hastes florais descendentes e precisa de cesto suspenso com fundo livre para a passagem das flores. A fibra de coco lavada e o esfagno solto ajudam a conservar umidade, enquanto a casca de pinus e a casca de arroz carbonizada mantêm a mistura estruturada e ventilada. Não compacte o esfagno nem bloqueie a saída das hastes; ajuste as regas à secagem observada.",
        receitaTexto: "Proposta horticultural NÃO HOMOLOGADA para cesto suspenso aberto: 35% fibra de coco lavada + 30% casca de pinus média + 20% casca de arroz carbonizada + 15% esfagno de fibra longa solto.",
        perfil: ["Epífita de floresta úmida", "Pseudobulbos sulcados", "Hastes pendentes", "Umidade regular", "Fundo do cesto aberto"],
        comportamento: [
            { nome: "Retenção", valor: 4, icone: "💧" },
            { nome: "Aeração", valor: 4, icone: "💨" },
            { nome: "Secagem", valor: 2, icone: "⚡" },
            { nome: "Compactação", valor: 2, icone: "🧱" }
        ],
        itens: [
            { asset: "fibra-coco", nome: "Fibra de coco lavada", proporcao: "35%", nota: "umidade", finalidade: "A fibra de coco lavada conserva água junto às raízes no cesto suspenso, devendo ser distribuída sem bloquear as aberturas utilizadas pelas hastes florais descendentes." },
            { asset: "casca-pinus", nome: "Casca de pinus média", proporcao: "30%", nota: "estrutura", finalidade: "O pinus médio oferece ancoragem aos pseudobulbos e mantém canais livres no cesto, permitindo a expansão das raízes e a passagem das inflorescências." },
            { asset: "casca-arroz-carbonizada", nome: "Casca de arroz carbonizada", proporcao: "20%", nota: "aeração", finalidade: "A casca de arroz carbonizada acrescenta porosidade com pouco peso ao cesto suspenso, favorecendo a drenagem após regas frequentes em condições de elevada umidade." },
            { asset: "esfagno", nome: "Esfagno de fibra longa solto", proporcao: "15%", nota: "retenção leve", finalidade: "O esfagno solto conserva água durante o crescimento dos pseudobulbos, devendo ficar em pequenas porções para não formar barreiras à saída das hastes florais." }
        ],
        alerta: "Não bloquear o fundo do cesto, apoiar a planta onde as hastes não possam descer ou usar vaso fechado. Evitar sol forte, seca completa e calor abafado.",
        notaEvidencia: "MACS 1.1 — revisão documental: Gongora bufonia é epífita de ambiente úmido com inflorescências descendentes; priorizar cachepô de madeira suspenso, aberto no fundo e nas laterais. Receita visual e textual coincidem: 35% fibra de coco lavada + 30% pinus médio + 20% casca de arroz carbonizada + 15% esfagno de fibra longa solto = 100%. Duas alternativas qualitativas editoriais, sem percentuais, com macadâmia/esfagno ou pinus/carvão, distintas da principal; antigas proporções 40/30/20/10 constam somente do histórico da matriz, sem validação experimental. Retenção e aeração devem ser ajustadas à secagem e o fundo jamais pode obstruir as hastes. Estrelas dos suportes são heurísticas. Não há homologação quantitativa específica nem consulta individualizada a até 25 produtores brasileiros; percentuais e estrelas NÃO HOMOLOGADOS",
    },
    errosComuns: [
    "Usar vaso que bloqueia as hastes pendentes.",
    "Deixar raízes secarem por vários dias.",
    "Manter o substrato constantemente encharcado.",
    "Manter a planta em sombra profunda.",
    "Expor folhas ao sol direto forte.",
    "Deixar pseudobulbos abafados por substrato compacto.",
    "Movimentar a planta durante a formação das hastes.",
    "Dividir touceiras com poucas reservas."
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
        "justificativa": "Cultivo quente; outra fonte cita de 9 a 26 °C.",
        "apoio": "direta",
        "fontes": [
          "https://orchidspecies.com/gonbufonia.htm",
          "https://orchid.guru/content/orchids/g/gongora/bufonia"
        ],
        "peso": 15
      },
      "rega": {
        "notaDificuldade": 3,
        "justificativa": "Rega regular, quase secando entre regas, sem deixar secar por completo.",
        "apoio": "direta",
        "fontes": [
          "https://orchid.guru/content/orchids/g/gongora/bufonia",
          "https://aos.org/orchid-care/care-sheets/gongora-culture-sheet"
        ],
        "peso": 15
      },
      "umidade": {
        "notaDificuldade": 4,
        "justificativa": "Umidade alta e constante; cerca de 76% a 82% para a espécie.",
        "apoio": "direta",
        "fontes": [
          "https://orchid.guru/content/orchids/g/gongora/bufonia",
          "https://aos.org/explore-orchids/the-genus-gongora"
        ],
        "peso": 10
      },
      "ventilacao": {
        "notaDificuldade": 4,
        "justificativa": "O gênero pede circulação de ar intensa e contínua.",
        "apoio": "indireta",
        "fontes": [
          "https://aos.org/orchid-care/care-sheets/gongora-culture-sheet",
          "https://aos.org/explore-orchids/the-genus-gongora"
        ],
        "peso": 10
      },
      "luminosidade": {
        "notaDificuldade": 2,
        "justificativa": "Meia-sombra, com faixa ampla de luz.",
        "apoio": "direta",
        "fontes": [
          "https://orchidspecies.com/gonbufonia.htm",
          "https://orchid.guru/content/orchids/g/gongora/bufonia",
          "https://aos.org/orchid-care/care-sheets/gongora-culture-sheet"
        ],
        "peso": 10
      },
      "raizesSubstrato": {
        "notaDificuldade": 3,
        "justificativa": "Cesto suspenso ou placa, por causa das hastes pendentes.",
        "apoio": "direta",
        "fontes": [
          "https://orchid.guru/content/orchids/g/gongora/bufonia",
          "https://aos.org/orchid-care/care-sheets/gongora-culture-sheet",
          "https://aos.org/explore-orchids/the-genus-gongora"
        ],
        "peso": 10
      },
      "sazonalidade": {
        "notaDificuldade": 1,
        "justificativa": "A maioria das espécies do gênero não tem dormência real.",
        "apoio": "indireta",
        "fontes": [
          "https://aos.org/explore-orchids/the-genus-gongora"
        ],
        "peso": 10
      },
      "floracao": {
        "notaDificuldade": 2,
        "justificativa": "Floresce sem exigir condição especial.",
        "apoio": "direta",
        "fontes": [
          "https://orchid.guru/content/orchids/g/gongora/bufonia"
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
    "metodo": "Estimativa provisória a partir dos campos de habitat, clima e clima para floração da própria ficha (fontes já registradas). Sem gatilho publicado, a nota de floração fica neutra. Mata Atlântica úmida e sombreada, de baixa altitude a cerca de 850 m; clima quente a intermediário e úmido; a ficha diz ser adequada ao litoral, pedir proteção do frio prolongado na montanha e não precisar de repouso seco.",
    "litoralQuente": {
      "indice": 88,
      "estrelas": 5,
      "fatores": {
        "habitatNatural": {
          "nota": 4,
          "peso": 30
        },
        "temperatura": {
          "nota": 5,
          "peso": 30
        },
        "aguaUmidade": {
          "nota": 5,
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
          "nota": 5,
          "peso": 5
        },
        "floracao": {
          "nota": 4,
          "peso": 20
        }
      }
    },
    "montanhaFrio": {
      "indice": 72,
      "estrelas": 4,
      "fatores": {
        "habitatNatural": {
          "nota": 4,
          "peso": 30
        },
        "temperatura": {
          "nota": 3,
          "peso": 30
        },
        "aguaUmidade": {
          "nota": 5,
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
          "nota": 5,
          "peso": 5
        },
        "floracao": {
          "nota": 3,
          "peso": 20
        }
      }
    }
  },
  "adaptacaoRegional": {
    "litoralQuente": {
      "texto": "Boa adaptação ao litoral quente: gosta de calor, umidade elevada e boa ventilação. Não precisa de repouso seco para florescer. Mantenha sombra clara, regue bem durante a formação dos pseudobulbos e mantenha a umidade equilibrada depois, sem deixar água parada."
    },
    "montanhaFrio": {
      "texto": "Adapta-se na montanha com proteção do frio prolongado e de noites muito frias. Floresce sem repouso seco, com umidade equilibrada o ano todo. Em dias frios, espace as regas, mantenha sombra clara e boa ventilação para o substrato escorrer e secar."
    }
  },

    dica: "🏆 O segredo desta Gongora é deixar espaço livre abaixo da planta para suas longas inflorescências pendentes. Prefira cesto suspenso ou recipiente elevado, verificando se as hastes poderão atravessar a borda sem dobrar ou quebrar. Mantenha raízes úmidas e bem ventiladas, com luz filtrada e regas regulares durante o crescimento. Não deixe o substrato compactar nem acumular água junto aos pseudobulbos. Evite movimentar a planta quando os botões estiverem se formando, pois as hastes são delicadas.",
    selosCultivo: {
        rega: { nivel: "frequente" },
        climaFloracao: { faixa: "intermediario" }
    },
    avaliacoes: { cultivo: 4, floracao: 4, perfume: 3, luminosidade: 3, agua: 5, raridade: 3 },
    notaAvaliacoes: "AOS: cultivo geralmente fácil no gênero, umidade contínua e ventilação; IOSPE: hastes multiflorais e flores perfumadas, meia-sombra. Intensidade do perfume e raridade comercial estimadas, sem medição. https://www.aos.org/orchid-care/care-sheets/gongora-culture-sheet ; https://www.orchidspecies.com/gonbufonia.htm"
};
