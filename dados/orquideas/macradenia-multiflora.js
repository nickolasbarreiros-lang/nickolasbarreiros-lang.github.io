// Ficha criada no padrão editorial atual do Orquidário Digital.
// Taxonomia prioriza POWO/WCVP; a divergência com Flora e Funga do Brasil
// (que trata M. multiflora sob M. paraensis) é registrada na revisão científica.

export const macradeniaMultiflora = {
    id: "macradenia-multiflora",
    nome: "Macradenia multiflora",
    genero: "Macradenia",
    sinonimo: "Trichopilia multiflora",
    tipo: "Espécie botânica",
    dificuldade: "Muito fácil",

    caracteristicas: [
        "Epífita",
        "Porte compacto",
        "Inflorescência pendente",
        "Multiflora",
        "Flores de ~2 cm",
        "Umidade regular"
    ],

    fotos: [
        "imagens/Macradenia multiflora/Macradenia4.jpg",
        "imagens/Macradenia multiflora/Macradenia1.jpg",
        "imagens/Macradenia multiflora/Macradenia2.jpg",
        "imagens/Macradenia multiflora/Macradenia3.jpg"
    ],

    descricao: "Macradenia multiflora é uma orquídea epífita sul-americana de pseudobulbos pequenos, comprimidos, com uma folha estreita e alongada. Seu destaque aparece na floração: hastes pendentes de até cerca de 20 cm reúnem numerosas flores delicadas, com aproximadamente 2 cm, em tons castanhos, vinho e verde-amarelados. As flores podem ser perfumadas e, vistas em conjunto, formam uma cortina leve abaixo da folhagem. A espécie ocorre no Brasil e no Paraguai, associada a ambientes florestais tropicais com sazonalidade. Apesar do porte relativamente compacto, as inflorescências longas dão à planta uma aparência exuberante quando floresce.",

    origem: "América do Sul",
    regiao: "Brasil (Norte · Centro-Oeste · Sudeste · Sul) · Paraguai",
    habitat: "Epífita de matas densas e secundárias, matas ciliares e formações úmidas ligadas ao Cerrado e à floresta tropical. Ocorre desde terras baixas até cerca de 1.000 metros de altitude, conforme a região.",
    clima: "Intermediário a quente · úmido · boa circulação de ar.",

    climaFloracao: "Gosta de clima quente a intermediário, umidade regular e boa ventilação. Pode florescer no litoral e na montanha, desde que não passe frio intenso. Mantenha luz filtrada, raízes ativas e regas regulares ao longo do ano. Plantas bem estabelecidas podem produzir novas hastes e repetir a floração. Não precisa de repouso seco nem de noites muito frias para formar flores.",

    iluminacao: {
        sombrite: "50% a 60%",
        solDireto: "Não permitido",
        horario: "",
        observacoes: "Prefere luminosidade moderada e filtrada, em meia-sombra clara, sem sol direto sobre folhas e raízes. Um sombrite de 50% a 60% é uma referência inicial, com boa ventilação para evitar o superaquecimento. Folhas firmes e crescimento compacto sugerem equilíbrio; folhagem muito escura e floração escassa podem indicar pouca luz. Amarelecimento brusco, manchas secas e folhas aquecidas pedem mais proteção. Ajuste a luminosidade gradualmente, sem expor a planta ao sol direto.",
        seloLuz: "amarelo"
    },

    floracao: "Pode florescer em março, abril, maio, junho, novembro e dezembro, às vezes com mais de uma florada ao ano. As hastes laterais e pendentes, com cerca de 8 a 20 cm, carregam de 12 a 26 flores pequenas, de aproximadamente 2 cm. Sépalas e pétalas púrpuras ou castanho-vinho, com margens verde-amareladas, contrastam com o labelo branco manchado de arroxeado. As flores são perfumadas. A duração da floração varia com o cultivo.",

    adubacao: "🌿 Orgânica: Bokashi ou Himitsu (Alternativa: torta de mamona + farinha de osso), em porta-adubo ou aplicado longe dos brotos e raízes. 1 colher de chá (vaso pequeno, até cerca de 0,5 L) ou 1 colher de sopa (vaso grande, 1 L ou mais). <strong>Período:</strong> substitua o adubo antigo por uma nova dose a cada 90 dias.\n🧪 Mineral / Liberação lenta: Não recomendada: o adubo de liberação lenta concentra sais perto das raízes finas desta planta.\n💧 Foliar / Líquido: FORTH Orquídeas Manutenção 20-20-20: 1 g (½ colher de café rasa) por litro de água. Hidrate previamente as raízes e aplique na face inferior das folhas. <strong>Período:</strong> repita a aplicação a cada 15 dias. Nas demais regas, use apenas água; não imponha seca para estimular flores.\n🌱 Bioestimulantes / Raízes: <strong>SeaCrop</strong> (1 mL por litro de água, a cada 15 dias) ou <strong>Rootex</strong> (0,5 g por litro de água, a cada 30 dias). Aplique nas raízes utilizando <strong>apenas um</strong> dos produtos (nunca simultaneamente).",

    rega: "Regue com frequência, mantendo disponibilidade regular de umidade durante todo o ano. O substrato pode perder parte da umidade superficial entre as regas, mas não deve permanecer seco por períodos longos. Ao mesmo tempo, as raízes precisam de drenagem e oxigenação: substrato constantemente saturado aumenta o risco de deterioração radicular. Em placas ou troncos, a frequência deve aumentar no calor e em períodos de baixa umidade.",

    suporte: [
        "🥇 Cachepô ou cesto pequeno de madeira, permitindo boa drenagem e acomodando a haste pendente.",
        "🥈 Placa de madeira, cortiça ou tronco, especialmente em ambientes onde seja possível regar com frequência.",
        "🥉 Vaso pequeno e muito perfurado, com mistura leve e de secagem moderada."
    ],

    substrato: ["Casca de pinus + pequena fração de esfagno solto + perlita grossa","Chips de coco médios lavados + carvão vegetal + perlita grossa"],

    formasCultivo: {
        perfilVisual: "epifita-compacta-inflorescencia-pendente",
        destaque: "Cachepô de Madeira",
        resumo: "Epífita compacta com inflorescência pendente multifloral. Favorecer cachepô pequeno e ventilado, com espaço livre sob a planta, luz filtrada e umidade regular sem encharcamento. A estrutura aberta permite observar a condição das raízes e facilita a circulação de ar junto à base da planta. O tamanho do cesto deve acompanhar o volume da touceira sem acumular mistura desocupada. A escolha depende da possibilidade de manter hidratação regular e espaço adequado para as inflorescências.",
        metodos: [
            { nome: "Cachepô de Madeira", asset: "cesto-madeira", estrelas: 5, status: "Mais recomendado na ficha", texto: "Cachepô pequeno e vazado, suspenso para permitir queda livre da haste floral e boa drenagem. Escolha um cesto resistente e proporcional à massa radicular, com aberturas livres. Distribua a mistura indicada na ficha sem compactar os componentes junto às raízes. Mantenha a base da planta superficial e fixe a touceira caso esteja instável. Instale o conjunto em posição que permita o desenvolvimento natural das hastes pendentes. Observe a umidade interna antes de repetir a rega, evitando saturação persistente. Confira regularmente a resistência das ripas e dos pontos de suspensão durante o cultivo." },
            { nome: "Placa / tronco", asset: "placa-tronco", estrelas: 4, status: "Alternativa", texto: "Cortiça ou madeira durável, com regas mais frequentes para impedir desidratação prolongada." },
            { nome: "Vaso de Barro", asset: "vaso-barro", estrelas: 4, status: "Alternativa", texto: "Vaso pequeno e muito perfurado, com mistura leve e espaço livre para a haste pendente." },
            { nome: "Vaso plástico vasado", asset: "vaso-plastico-vasado", estrelas: 4, status: "Alternativa", texto: "Vaso pequeno e bem vazado, sem acúmulo de água e com a inflorescência desobstruída." }
        ]
    },
    substratoVisual: {
        titulo: "Substrato ideal",
        contexto: "Mistura aberta para cachepô pequeno e suspenso",
        resumo: "Substrato leve de secagem moderada, com raízes ventiladas e umidade regular durante o crescimento.",
        justificativa: "Macradenia multiflora se beneficia de cachepô pequeno e suspenso, com raízes ventiladas, sombra adequada e umidade regular. A proporção 45/30/25 é um ponto de partida; ajuste conforme a secagem. A casca de pinus média oferece apoio, enquanto a perlita grossa e o carvão mantêm a mistura aberta e drenante. Observe a secagem do recipiente para ajustar as regas e evite compactação. A montagem em tronco é outra opção quando a umidade pode ser mantida.",
        receitaTexto: "Proposta horticultural NÃO HOMOLOGADA para a espécie: 45% casca de pinus média + 30% perlita grossa + 25% carvão vegetal.",
        perfil: ["Epífita compacta", "Inflorescência pendente", "Umidade regular", "Raízes ventiladas", "Secagem moderada"],
        comportamento: [
            { nome: "Retenção", valor: 3, icone: "💧" },
            { nome: "Aeração", valor: 5, icone: "💨" },
            { nome: "Secagem", valor: 3, icone: "⚡" },
            { nome: "Compactação", valor: 1, icone: "🧱" }
        ],
        itens: [
            { asset: "casca-pinus", nome: "Casca de pinus média", proporcao: "45%", nota: "estrutura e umidade", finalidade: "Oferece apoio radicular e umidade moderada sem compactação." },
            { asset: "perlita", nome: "Perlita grossa", proporcao: "30%", nota: "aeração", finalidade: "Amplia espaços de ar e drenagem." },
            { asset: "carvao-vegetal", nome: "Carvão vegetal", proporcao: "25%", nota: "porosidade", finalidade: "Mantém estrutura aberta e drenante." }
        ],
        alerta: "Evitar sol direto forte, seca prolongada em montagem, substrato encharcado e repouso seco intenso. Deixar a haste floral pender livremente.",
        notaEvidencia: "MACS 1.1 — revisão documental: Orquídeas & Cia tem página específica com meia-sombra sem sol direto, rega frequente e opções de pinus, esfagno ou tronco (https://www.orquideacia.com.br/macradenia-multiflora). As referências anteriores a outros produtores não foram reconfirmadas nesta passagem e não são contadas como receitas verificadas. POWO aceita Macradenia multiflora e o sinônimo Trichopilia multiflora, com distribuição Brasil e Paraguai. Não há validação publicada nesta passagem para a receita visual 45% pinus médio + 30% perlita grossa + 25% carvão = 100%. Receita principal 45% pinus + 30% perlita + 25% carvão coincide com o visual; pinus, esfagno e perlita são apenas uma alternativa qualitativa sem percentuais. Cachepô suspenso 5 estrelas, placa e vasos 4: plausibilidade pela haste pendente, sem ensaio comparativo. Percentuais e estrelas NÃO HOMOLOGADOS; meta de até 25 produtores não atingida. Receita principal, duas alternativas e demais campos preservados nesta revisão documental."
    },
    errosComuns: [
    "Expor folhas ao sol direto forte.",
    "Manter o substrato permanentemente encharcado.",
    "Deixar a montagem secar por muitos dias.",
    "Manter a planta em sombra profunda.",
    "Usar vaso grande com substrato fino.",
    "Impor à planta um repouso seco severo.",
    "Prender a haste floral pendente.",
    "Compactar material retentor sobre as raízes."
],

    dica: "🏆 Nesta espécie, as hastes florais surgem pendentes e precisam de espaço livre abaixo da planta. Escolha cesto suspenso ou montagem ventilada, evitando prateleiras que possam dobrar ou esconder as inflorescências. Durante o crescimento, mantenha umidade regular e luz filtrada, com drenagem rápida após as regas. Não compacte material retentor em torno das raízes: aeração é tão importante quanto hidratação. Quando os botões estiverem se formando, evite mudar a posição da planta e preserve a estabilidade do suporte.",

    revisaoCientificaIAR: {
        nome: "Macradenia multiflora (Kraenzl.) Cogn.",
        statusTaxonomico: "Nome aceito por POWO/WCVP, publicado em Flora Brasiliensis 3(6): 115 (1904). Há divergência taxonômica relevante: a Flora e Funga do Brasil 2020 trata M. multiflora como sinônimo heterotípico de Macradenia paraensis Barb.Rodr.; o catálogo segue POWO como referência taxonômica principal.",
        sinonimosPrincipais: "Trichopilia multiflora Kraenzl. é o basiônimo/homotípico reconhecido por POWO. A Flora e Funga do Brasil inclui M. multiflora no conceito de M. paraensis, divergindo do POWO.",
        morfologiaDimensoes: "Estudo brasileiro no Xingu descreve plantas de 14–17 cm, pseudobulbos de 3–6 × 0,7–1,7 cm, folhas de 8–13 × 1,7–3,5 cm, inflorescências de 8–14 cm com 12–26 flores e flores de aproximadamente 2 cm. Flora do Brasil, sob M. paraensis, descreve plantas de 10–25 cm, pseudobulbos de 2–7 cm, folhas de 6,5–20 × 1–3 cm e racemos multifloros.",
        habitatAltitudeClima: "Epífita. POWO associa a espécie a bioma tropical sazonalmente seco; estudos brasileiros documentam ocorrência em mata ciliar no Centro-Oeste. Referências horticulturais a tratam como planta de clima frio a quente/intermediário e indicam cultivo desde terras baixas até aproximadamente 1.000 m.",
        distribuicaoGeografica: "POWO/WCVP: Brasil (Centro-Oeste, Sudeste e Sul) e Paraguai. A Flora e Funga do Brasil, sob o conceito taxonômico de M. paraensis, registra ocorrências também no Norte e em Minas Gerais; essa diferença é mantida explicitamente na ficha em vez de fundir bases taxonômicas incompatíveis.",
        cultivoPremiacao: "Comparativo brasileiro: Orquidário Paulista recomenda 50% de sombreamento, 10–35 °C e substrato de secagem moderada com boa drenagem. Orquídeas & Cia recomenda meia-sombra sem sol direto, rega frequente e pinus/esfagno/tronco. Merten Orquídeas relata boa umidade, bom sombreamento, tolerância a até 35 °C e floração predominante no verão, podendo repetir no ano. ORCHIDS.ORG/IOSPE registra cultivares premiados e descreve flores fragrantes.",
        confianca: "alta",
        fontes: ["https://new.scielo.br/j/bjb/a/ngkT7MLKFzXfzCbYnbtMfVr/?lang=en", "https://www.orchidspecies.com/macmultiflora.htm",
            "POWO/WCVP 2026",
            "World Flora Online",
            "Flora e Funga do Brasil 2020",
            "IOSPE / Orchids.org",
            "Rodriguésia / estudos florísticos brasileiros",
            "Orquidário Paulista",
            "Orquídeas & Cia",
            "Merten Orquídeas"
        ]
    },

    indiceDificuldadeCultivo: {
        "versao": "IDC 3.2 — selo por facilidade",
        "escala": "dificuldade",
        "indice": 16,
        "classificacao": "Muito fácil",
        "cultivoEstrelas": 5,
        "criterios": {
            "temperatura": {
                "notaDificuldade": 1,
                "peso": 15
            },
            "rega": {
                "notaDificuldade": 2,
                "peso": 15
            },
            "umidade": {
                "notaDificuldade": 2,
                "peso": 10
            },
            "ventilacao": {
                "notaDificuldade": 1,
                "peso": 10
            },
            "luminosidade": {
                "notaDificuldade": 2,
                "peso": 10
            },
            "raizesSubstrato": {
                "notaDificuldade": 2,
                "peso": 10
            },
            "sazonalidade": {
                "notaDificuldade": 1,
                "peso": 10,
                "justificativa": "Umidade regular ao longo do ano sem repouso seco. Estimativa editorial conforme ficha atual; validação externa pendente.",
                "apoio": "indireta"
            },
            "floracao": {
                "notaDificuldade": 2,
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

    indiceAdaptacaoRegional: {
        versao: "IAR 2.0 — revisão científica",
        escala: "compatibilidade regional",
        metodo: "notas atribuídas após confronto entre habitat, distribuição natural e cultivo documentado no Brasil",
        litoralQuente: {
            indice: 80,
            estrelas: 4,
            fatores: {
                habitatNatural: { nota: 4, peso: 30 },
                temperatura: { nota: 4, peso: 30 },
                aguaUmidade: { nota: 4, peso: 5 },
                ventilacao: { nota: 4, peso: 5 },
                luminosidade: { nota: 4, peso: 5 },
                sazonalidade: { nota: 4, peso: 5 },
                floracao: { nota: 4, peso: 20 }
            }
        },
        montanhaFrio: {
            indice: 90,
            estrelas: 5,
            fatores: {
                habitatNatural: { nota: 4, peso: 30 },
                temperatura: { nota: 5, peso: 30 },
                aguaUmidade: { nota: 4, peso: 5 },
                ventilacao: { nota: 4, peso: 5 },
                luminosidade: { nota: 4, peso: 5 },
                sazonalidade: { nota: 4, peso: 5 },
                floracao: { nota: 5, peso: 20 }
            }
        }
    },

    adaptacaoRegional: {
        litoralQuente: "Boa adaptação: produtores brasileiros relatam tolerância a temperaturas de até 35 °C, mas evite calor com substrato encharcado. Floresce sem repouso seco nem frio intenso. No litoral quente, use 50% a 60% de sombreamento, ventilação constante e rega frequente com drenagem rápida.",
        montanhaFrio: "Vai muito bem na montanha, e não precisa de frio para florescer. No inverno, ajuste a rega ao ritmo mais lento de secagem e não faça seca forte. Mantenha luz filtrada, boa ventilação e raízes ativas. Proteja do frio forte."
    },

    mesesFloracao: [3, 4, 5, 6, 11, 12],

    selosCultivo: {
        rega: { nivel: "frequente" },
        climaFloracao: { faixa: "intermediario", quedaTermica: false }
    },

    avaliacoes: {
        cultivo: 4,
        floracao: 4,
        perfume: 3,
        luminosidade: 3,
        agua: 4,
        raridade: 2
    }
};
