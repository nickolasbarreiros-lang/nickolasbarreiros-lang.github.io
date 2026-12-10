// Ficha comparada, consolidada e maximamente enriquecida — padrão editorial V4.

export const pabstiellaTrifida = {
    errosComuns: [
    "Deixar raízes finas secarem por vários dias.",
    "Compactar esfagno sobre a base dos caules.",
    "Cultivar em ambiente quente e abafado.",
    "Expor a miniatura ao sol direto.",
    "Usar vaso grande com secagem lenta.",
    "Aplicar fertilizante concentrado sobre as raízes.",
    "Dividir touceiras em poucos ramicaules.",
    "Cobrir com substrato as flores próximas à base."
],
  "indiceDificuldadeCultivo": {
    "versao": "IDC 3.2 — selo por facilidade",
    "escala": "dificuldade",
    "indice": 43,
    "classificacao": "Moderada",
    "cultivoEstrelas": 3,
    "criterios": {
      "temperatura": {
        "notaDificuldade": 3,
        "justificativa": "De quente a fresco, mas com registros em 1.000–1.200 m e 9–22 °C.",
        "apoio": "direta",
        "fontes": [
          "https://www.orchidspecies.com/pleurtrifida.htm",
          "https://orchid.guru/content/orchids/p/pleurothallis/trifida"
        ],
        "peso": 15
      },
      "rega": {
        "notaDificuldade": 3,
        "justificativa": "Regar quando o substrato ainda estiver levemente úmido.",
        "apoio": "indireta",
        "fontes": [
          "https://www.orchidweb.com/orchid-care/pleurothallidinae-orchid-care"
        ],
        "peso": 15
      },
      "umidade": {
        "notaDificuldade": 3,
        "justificativa": "Umidade em torno de 70%; vive em árvores com musgo em mata úmida.",
        "apoio": "indireta",
        "fontes": [
          "https://www.orchidweb.com/orchid-care/pleurothallidinae-orchid-care",
          "https://www.orchidspecies.com/pleurtrifida.htm"
        ],
        "peso": 10
      },
      "ventilacao": {
        "notaDificuldade": 3,
        "justificativa": "Ambiente ventilado.",
        "apoio": "sem fonte",
        "fontes": [],
        "peso": 10
      },
      "luminosidade": {
        "notaDificuldade": 2,
        "justificativa": "Sombra; cerca de 8.000 lux.",
        "apoio": "direta",
        "fontes": [
          "https://www.orchidspecies.com/pleurtrifida.htm",
          "https://orchid.guru/content/orchids/p/pleurothallis/trifida"
        ],
        "peso": 10
      },
      "raizesSubstrato": {
        "notaDificuldade": 3,
        "justificativa": "Mistura úmida e arejada, com troca periódica.",
        "apoio": "indireta",
        "fontes": [
          "https://www.orchidweb.com/orchid-care/pleurothallidinae-orchid-care"
        ],
        "peso": 10
      },
      "sazonalidade": {
        "notaDificuldade": 1,
        "justificativa": "Sem dormência definida.",
        "apoio": "indireta",
        "fontes": [
          "https://www.orchidweb.com/orchid-care/pleurothallidinae-orchid-care"
        ],
        "peso": 10
      },
      "floracao": {
        "notaDificuldade": 3,
        "justificativa": "Noites amenas favorecem a floração.",
        "apoio": "sem fonte",
        "fontes": [],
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
    "metodo": "Estimativa provisória a partir dos campos de habitat, clima e clima para floração da própria ficha (fontes já registradas). Sem gatilho publicado, a nota de floração fica neutra. Florestas úmidas e sombreadas, com registros entre cerca de 1.000 e 1.200 m, clima intermediário a fresco; a ficha diz que a montanha favorece a floração e que no litoral pede local protegido de noites abafadas.",
    "litoralQuente": {
      "indice": 52,
      "estrelas": 3,
      "fatores": {
        "habitatNatural": {
          "nota": 2,
          "peso": 30
        },
        "temperatura": {
          "nota": 2,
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
          "nota": 3,
          "peso": 20
        }
      }
    },
    "montanhaFrio": {
      "indice": 93,
      "estrelas": 5,
      "fatores": {
        "habitatNatural": {
          "nota": 5,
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
      "texto": "Cultivo difícil no litoral quente: a planta prefere clima intermediário a fresco e sofre com noites abafadas. Escolha o ponto mais fresco, sombreado e ventilado, com umidade alta e raízes sempre hidratadas, porque tem pouca reserva de água. O calor noturno pode dificultar a floração."
    },
    "montanhaFrio": {
      "texto": "Excelente adaptação à montanha: o clima intermediário a fresco, com umidade elevada e ventilação constante, favorece o crescimento e a floração. Mantenha sombra luminosa e raízes hidratadas, pois tem pouca reserva de água. Proteja apenas de geada e de correntes de ar frio."
    }
  },

    dica: "🏆 Esta Pabstiella forma pequenas touceiras de folhas estreitas e raízes delicadas, que precisam de umidade regular sem abafamento. Prefira suporte rugoso com uma camada fina de esfagno solto, em local sombreado e ventilado. Regue conforme a secagem, evitando que a montagem permaneça completamente seca por longos períodos. Não cubra as bases dos caules com material compacto, pois as flores pequenas podem surgir próximas à folhagem. Preserve grupos enraizados e evite divisões frequentes, que retardam a recuperação.",
    "id": "pabstiella-trifida",
    "nome": "Pabstiella trifida",
    "genero": "Pabstiella",
    "sinonimo": "Pleurothallis trifida",
    "tipo": "Espécie botânica",
    "dificuldade": "Difícil",
    "caracteristicas": [
        "Pleurothallidinae brasileira",
        "Miniatura sem pseudobulbos",
        "Ramicaules cespitosos",
        "Raízes capilares sensíveis",
        "Aprecia noites amenas",
        "Cultivo montado"
    ],
    "fotos": [
        "imagens/Pabstiella trifida/Pabstiella trifida1.jpg",
        "imagens/Pabstiella trifida/Pabstiella trifida2.jpg",
        "imagens/Pabstiella trifida/Pabstiella trifida3.jpg",
        "imagens/Pabstiella trifida/Pabstiella trifida4.jpg"
    ],
    "descricao": "Pabstiella trifida é uma pequena orquídea epífita brasileira, de crescimento cespitoso, com ramicaules delicados e folhas estreitas e firmes. Suas inflorescências discretas podem apresentar até duas flores abertas simultaneamente, um detalhe que vale observar de perto. O nome da espécie faz referência à forma dividida em três partes de uma estrutura floral. Encontrada em florestas úmidas do leste e sul do Brasil, ocorre inclusive em altitudes inferiores a mil metros, perto de cursos d’água em alguns registros. Sem pseudobulbos evidentes, forma touceiras compactas sobre superfícies vegetais, com raízes finas expostas à umidade do ambiente florestal.",
    "origem": "Brasil",
    "regiao": "Leste e Sul do Brasil",
    "habitat": "Epífita de florestas úmidas e sombreadas do leste e do sul do Brasil, sobre troncos cobertos de musgo. Pode crescer junto a cursos d'água e há registros em montanhas, entre cerca de 1.000 e 1.200 metros de altitude.",
    "clima": "Intermediário a fresco, com umidade regular, luz filtrada de baixa intensidade e ventilação sem ressecamento prolongado.",
    "climaFloracao": "Prefere clima intermediário a fresco, sombra luminosa, umidade elevada e ventilação constante. A montanha favorece a floração; no litoral quente, procure um local protegido das noites abafadas. Como tem pouca reserva de água, precisa de raízes hidratadas durante todo o ano. Não faça repouso seco. Temperaturas noturnas amenas e crescimento saudável ajudam na formação das flores.",
    "iluminacao": {
        "sombrite": "70% a 80%",
        "solDireto": "Não permitido",
        "horario": "",
        "observacoes": "Prefere baixa luminosidade, com sombra clara e fresca, sem sol direto. Um sombrite de 70% a 80% é uma referência inicial, em local bem ventilado e afastado de telhas ou paredes aquecidas. Folhas firmes e crescimento regular sugerem equilíbrio; caules muito alongados, moles e ausência de flores podem indicar sombra profunda demais. Amarelecimento, avermelhamento intenso e manchas secas pedem mais proteção. Ajuste a claridade gradualmente.",
        "seloLuz": "azul"
    },
    "floracao": "Pode florescer em março e maio, conforme o ambiente. As inflorescências curtas surgem próximas à base das folhas e abrem as flores sucessivamente, geralmente uma ou duas de cada vez. As flores são pequenas e delicadas, com sépalas de cerca de 6 mm, em tons amarelos com listras acastanhadas ou alaranjados, conforme o exemplar. O perfume e a duração das flores ainda são pouco conhecidos.",
    "mesesFloracao": [3, 5],
    "mesesFloracaoIndicativos": true,
    "adubacao": "🌿 Orgânica: Não recomendada: as raízes finas desta planta queimam com facilidade perto de adubo sólido.\n🧪 Mineral / Liberação lenta: Não recomendada: o adubo de liberação lenta concentra sais perto das raízes finas desta planta.\n💧 Foliar / Líquido: FORTH Orquídeas Manutenção 20-20-20: 1 g (½ colher de café rasa) por litro de água. Hidrate previamente as raízes e aplique na face inferior das folhas. <strong>Período:</strong> repita a aplicação a cada 15 dias. Intercale regas com água de baixa salinidade e lave o suporte mensalmente.\n🌱 Bioestimulantes / Raízes: <strong>SeaCrop</strong> (1 mL por litro de água, a cada 15 dias) ou <strong>Rootex</strong> (0,5 g por litro de água, a cada 30 dias). Aplique nas raízes utilizando <strong>apenas um</strong> dos produtos (nunca simultaneamente).",
    "rega": "Em placas, regue diariamente durante o calor, no fim da tarde (no inverno, de manhã), permitindo secagem parcial com forte ventilação. O suporte não deve secar por vários dias nem permanecer ensopado. Use água de chuva, filtrada ou de baixa salinidade quando possível. Pontas secas podem indicar ar seco, sais ou raízes mortas; base do ramicaule escurecendo indica abafamento; murchamento com suporte úmido sugere perda radicular.",
    "suporte": "🥇 Placa de cortiça ou madeira rugosa com fina lâmina de esfagno: melhor equilíbrio entre água e oxigênio.\n🥈 Cachepô muito pequeno e vazado: alternativa para ambiente mais seco.\n🥉 Vaso de barro minúsculo: apenas com mistura extremamente aerada.\nPosicione na bancada mais baixa, próxima ao solo e cercada por outras plantas, sem encostar em áreas quentes.",
    substrato: ["Esfagno de fibra longa solto + Casca de pinus fina + Casca de arroz carbonizada","Casca de pinus fina + Carvão vegetal pequeno + Esfagno de fibra longa solto"],
    formasCultivo: {
        perfilVisual: "pabstiella-miniatura-pleurothallidinae-fresca",
        destaque: "Placa / tronco",
        resumo: "Miniatura epífita de raízes capilares sensíveis, típica de ambiente úmido e fresco. Placa rugosa com esfagno mínimo favorece oxigenação e hidratação, desde que o microclima não superaqueça e as regas sejam regulares e bem distribuídas.",
        metodos: [
            { nome: "Placa / tronco", asset: "placa-tronco", estrelas: 5, status: "Mais recomendado na ficha", texto: "Cortiça ou madeira rugosa com fina lâmina de esfagno, em posição baixa, sombreada e bem ventilada. Fixe a base delicadamente, sem pressionar as folhas ou as pontas radiculares. Distribua o esfagno de maneira solta, com os pontos de crescimento livres. Observe a umidade durante o dia e proteja a montagem de vento quente e seco." },
            { nome: "Cachepô de Madeira", asset: "cesto-madeira", estrelas: 4, status: "Alternativa", texto: "Cachepô minúsculo e muito vazado, com umidade acompanhada e raízes sem compactação." },
            { nome: "Vaso de Barro", asset: "vaso-barro", estrelas: 3, status: "Uso condicional", texto: "Vaso minúsculo com mistura muito aerada; observar secagem e temperatura das raízes." },
            { nome: "Vaso plástico vasado", asset: "vaso-plastico-vasado", estrelas: 3, status: "Uso condicional", texto: "Recipiente muito pequeno e vazado, apenas em microclima fresco e com substrato solto." }
        ]
    },
    substratoVisual: {
        titulo: "Substrato ideal",
        contexto: "Montagem em cortiça ou madeira rugosa com esfagno mínimo",
        resumo: "A montagem principal usa apenas fina lâmina de esfagno sob as raízes. Para recipientes minúsculos, mistura muito leve com umidade moderada e alta aeração.",
        justificativa: "Pabstiella trifida é uma miniatura de raízes capilares que prefere ambiente úmido, ventilado e relativamente fresco. A montagem em cortiça ou madeira rugosa com fina camada de esfagno solto mantém as raízes expostas. Em recipiente minúsculo e muito perfurado, a fibra de coco lavada conserva umidade, o pinus fino oferece apoio e a casca de arroz carbonizada favorece a aeração. Em períodos quentes, proteja a planta do calor excessivo e evite compactação.",
        receitaTexto: "Proposta horticultural NÃO HOMOLOGADA, somente para recipiente minúsculo e perfurado: 40% fibra de coco lavada + 30% casca de pinus fina + 30% casca de arroz carbonizada.",
        perfil: ["Pleurothallidinae miniatura", "Sem pseudobulbos", "Raízes capilares", "Noites frescas", "Umidade constante"],
        comportamento: [
            { nome: "Retenção", valor: 3, icone: "💧" },
            { nome: "Aeração", valor: 5, icone: "💨" },
            { nome: "Secagem", valor: 4, icone: "⚡" },
            { nome: "Compactação", valor: 1, icone: "🧱" }
        ],
        itens: [
            { asset: "fibra-coco", nome: "Fibra de coco lavada", proporcao: "40%", nota: "umidade", finalidade: "A fibra de coco lavada conserva água junto às raízes capilares, compensando a evaporação do recipiente minúsculo sem formar uma camada saturada nas condições frescas." },
            { asset: "casca-pinus", nome: "Casca de pinus fina", proporcao: "30%", nota: "estrutura", finalidade: "O pinus fino oferece ancoragem proporcional às raízes delicadas da miniatura, mantendo espaços livres semelhantes aos encontrados entre musgos e irregularidades dos troncos." },
            { asset: "casca-arroz-carbonizada", nome: "Casca de arroz carbonizada", proporcao: "30%", nota: "aeração", finalidade: "A casca de arroz carbonizada separa a fibra dos fragmentos de pinus, favorecendo a oxigenação durante regas frequentes em condições de floresta montana sombreada." }
        ],
        alerta: "O substrato não compensa calor excessivo: manter a planta longe do telhado quente, em sombra clara e ventilação. Evitar esfagno compactado, sais, adubação forte e divisão de touceiras pequenas.",
        notaEvidencia: "MACS 1.1 — revisão documental: Pabstiella trifida é miniatura epífita sem pseudobulbos e de raízes capilares, associada a umidade elevada e noites relativamente frescas. Suporte principal placa/tronco com fina lâmina de esfagno solto. Receita visual alternativa para recipiente minúsculo e muito perfurado: 40% fibra de coco lavada + 30% pinus fino + 30% casca de arroz carbonizada = 100%; receitaTexto e itens concordam. Duas alternativas editoriais qualitativas, sem percentuais, distintas da receita principal; as antigas proporções 50/30/20 e 45/30/25 são apenas hipóteses históricas da matriz e não foram validadas. Temperatura e umidade do microclima são limitações independentes da mistura. Estrelas dos suportes são heurísticas. Sem ensaio quantitativo específico nem consulta individualizada a até 25 produtores brasileiros; percentuais e estrelas NÃO HOMOLOGADOS",
    },
    selosCultivo: {
        rega: { nivel: "muito-frequente" },
        climaFloracao: { faixa: "ameno" }
    },
    avaliacoes: { cultivo: 2, floracao: 2, perfume: 2, luminosidade: 1, agua: 5, raridade: 4 },
    notaAvaliacoes: "Kew confirma epífita de bioma úmido; estudo Hoehnea documenta 1–2 flores simultâneas e ocorrência junto a curso de água; IOSPE indica sombra intensa. Cultivo 2 e água 5 são inferências horticulturais; perfume 2 e raridade 4 são estimativas de baixa confiança, sem medição ou levantamento comercial. https://powo.science.kew.org/taxon/77094139-1 ; https://www.orchidspecies.com/pleurtrifida.htm ; https://new.scielo.br/j/hoehnea/a/WSxwFWtMWhZMNkjBJnmCqyp/"
};
