import type { LocationData, Service } from './types';

export const CONTACT_PHONE = "554130766240"; // Landline WhatsApp format
export const CONTACT_DISPLAY = "(41) 3076-6240";
export const CONTACT_EMAIL = "pvs.decor@gmail.com";
export const CONTACT_ADDRESS = "Rua Izabel A Redentora, 1088, São José dos Pinhais - PR, 83030-500";
export const CONTACT_INSTAGRAM = "https://www.instagram.com/pvsdecore/";
export const GEO_COORDINATES = { lat: "-25.5348", long: "-49.2057" }; // Coordinates for SJP center approx or store

export const ACCORDION_ITEMS = [
  {
    title: "Pisos Laminados (Quick-Step, Durafloor)",
    content: "Destaque para a tecnologia Hydroseal (resistente à água) e sistema Uniclic (instalação sem cola). Ideal para quem busca rapidez e a estética perfeita da madeira. Trabalhamos com linhas de alto tráfego e resistência a riscos.",
    details: ["Sistema Click (Sem sujeira)", "Resistente à Água (Hydroseal)", "Consulte a garantia da linha"]
  },
  {
    title: "Pisos Vinílicos (Tarkett, Ospefloor)",
    content: "O queridinho das reformas. Silencioso, térmico e tem limpeza conforme o manual. Temos opções coladas e clicadas. Perfeito para cozinhas, quartos e quem tem pets.",
    details: ["Conforto Térmico e Acústico", "Limpeza conforme o fabricante", "Instalação sobre piso antigo"]
  },
  {
    title: "Rodapés e Acabamentos (Santa Luzia)",
    content: "O toque final que valoriza o imóvel. Rodapés de poliestireno que com indicação de uso conforme a composição e o fabricante. Acabamento premium em branco ou cores personalizadas.",
    details: ["Não mofa e não estufa", "Passa fio embutido", "Design moderno"]
  }
];

export const BRAND_PARTNERS = [
  { name: "Quick-Step", category: "Laminados", desc: "Tecnologia Hydroseal resistente à água" },
  { name: "Tarkett", category: "Vinílicos", desc: "Pisos vinílicos e soluções de revestimento" },
  { name: "Durafloor", category: "Laminados", desc: "Elegância com as linhas Street e Nature" },
  { name: "Santa Luzia", category: "Rodapés", desc: "Acabamentos sustentáveis" },
  { name: "Eucafloor", category: "Laminados", desc: "Custo-benefício Evidence e Prime" },
  { name: "Ospefloor", category: "Vinílicos", desc: "Texturas e cores modernas" },
  { name: "Floorest", category: "Laminados", desc: "Alta resistência e durabilidade" },
  { name: "VinilForte", category: "Vinílicos", desc: "Qualidade residencial" }
];

export const SERVICES: Service[] = [
  {
    id: 'laminado',
    title: 'Piso Laminado Click',
    description: 'Aconchego da madeira com instalação rápida. Opções resistentes à água (Hydroseal) para durabilidade extra.',
    icon: 'Grid',
    image: '/imagens/piso-laminado-carvalho-sala.webp'
  },
  {
    id: 'vinilico',
    title: 'Piso Vinílico',
    description: 'O equilíbrio perfeito entre conforto térmico e resistência. Ideal para quem busca silêncio e facilidade de limpeza.',
    icon: 'Layers',
    image: '/imagens/piso-vinilico-claro-quarto.webp'
  },
  {
    id: 'rodape',
    title: 'Rodapé Santa Luzia',
    description: 'O detalhe que define o ambiente. Rodapés de poliestireno com condições de uso definidas pelo fabricante e modernizam sua casa.',
    icon: 'Square',
    image: '/imagens/rodape-branco-acabamento-canto.webp'
  },
  {id:'spc',title:'Piso SPC',description:'Piso vinílico de núcleo rígido com encaixe. Consulte indicação de uso e condições do contrapiso.',icon:'Layers',image:'/imagens/piso-spc-pedra-cozinha.webp'}
];

export const GALLERY_IMAGES = [
  "/images/marcas/eucafloor-bg.jpg",
  "/images/marcas/durafloor-bg.jpg",
  "/images/marcas/quickstep-bg.jpg",
  "/images/marcas/santaluzia-bg.jpg",
  "/pisos-laminados-vinilicos-pvs-spj.png",
  "/piso_laminado_click.png",
  "/piso_vinilico.png",
  "/rodape_santa_luzia.png",
  "/vidros-esquadrias-pvs-decore-sao-jose-dos-pinhais.png",
  "/loja-pvs.jpg"
];

export const FAQS = [
  {
    question: "Qual o preço do metro quadrado instalado?",
    answer: "O valor depende do modelo, da área e da preparação do contrapiso. Solicite orçamento com materiais e instalação discriminados."
  },
  {
    question: "Vocês atendem em São José dos Pinhais?",
    answer: "Sim! Nossa sede fica em São José dos Pinhais (Rua Izabel A Redentora), mas atendemos Curitiba inteira, Pinhais, Colombo, Araucária e toda a região metropolitana conforme disponibilidade para o endereço."
  },
  {
    question: "Quanto tempo demora a instalação?",
    answer: "O prazo é definido após a medição e avaliação do contrapiso. Considere preparação, instalação, acabamento e cura do adesivo quando necessário."
  },
  {
    question: "Piso Vinílico tem limpeza conforme o manual?",
    answer: "Depende da linha. Use pano levemente umedecido e siga o manual do fabricante. Pisos clicados não devem ser lavados ou encharcados; consulte a autorização de lavagem para modelos colados."
  },
  {
    question: "Preciso quebrar o piso antigo?",
    answer: "A instalação sobre revestimento existente depende do estado da base e das instruções do sistema escolhido. Solicite avaliação antes de decidir sobre a remoção do piso antigo e confirme as condições e eventuais custos dessa avaliação com a PVS."
  }
];

export const TESTIMONIALS: {name:string;location:string;text:string;rating:number}[] = [];

export interface RichPageData {
  title: string;
  seoDescription: string;
  type: 'product' | 'service';
  contentBlocks: { title: string; content: string }[];
  faq?: { question: string; answer: string }[];
}

export const PAGE_CONTENT: Record<string, RichPageData> = {
  "piso-vinilico": {
    "title": "Piso vinílico em Curitiba: modelos e instalação",
    "seoDescription": "Piso vinílico em Curitiba e São José dos Pinhais: compare LVT colado e SPC clicado com a PVS Decore. Entenda ambiente, contrapiso e limpeza antes de solicitar o orçamento.",
    "type": "product",
    "contentBlocks": [
      {
        "title": "Onde usar",
        "content": "Informe se o ambiente é residencial ou comercial, sua rotina de limpeza e a circulação de pessoas. A escolha deve seguir a indicação da linha, não apenas a cor ou espessura."
      },
      {
        "title": "LVT colado e SPC clicado",
        "content": "O LVT colado depende de base preparada e adesivo compatível. O SPC utiliza núcleo rígido e encaixes. Ambos precisam de avaliação do contrapiso e instalação conforme o manual."
      },
      {
        "title": "Água e contrapiso",
        "content": "Resistência à água não significa impermeabilização do ambiente. Verifique infiltrações e umidade antes da instalação; o uso em áreas sujeitas a água depende da autorização específica do fabricante."
      },
      {
        "title": "Limpeza e proteção",
        "content": "Remova a poeira e siga o manual da linha para limpeza úmida. Evite encharcar sistemas clicados e proteja os pés dos móveis. Consulte as instruções do fabricante para produtos de limpeza."
      },
      {
        "title": "Vinílico colado e SPC: como comparar a proposta",
        "content": "No colado, inclua preparação, regularização e adesivo indicado para a linha. No SPC clicado, confira o manual de encaixe, a base admitida e os acessórios exigidos; não acrescente manta por conta própria. Peça a identificação do fabricante e do modelo, não apenas a descrição genérica vinílico. Sistemas diferentes podem mudar tanto o orçamento quanto a forma de reparar uma peça."
      },
      {
        "title": "Pode colocar vinílico na cozinha?",
        "content": "Depende da linha e das condições do ambiente. Uma cozinha residencial não tem a mesma exposição à água que um box, uma lavanderia com ralo ou uma área externa. Resistência do revestimento à água não corrige infiltração e não torna o contrapiso impermeável. Confirme por escrito a aplicação admitida pelo fabricante e informe à equipe como o local é usado e lavado."
      },
      {
        "title": "Sol direto, móveis e rotina de uso",
        "content": "Ao enviar fotos, mostre portas envidraçadas, pontos que recebem sol e móveis pesados. Limites de temperatura, dilatação, cargas e rodízios dependem do produto. Para salas comerciais, compare a classe de uso e a camada de uso quando aplicável; a espessura total isolada não explica o desempenho. Registre na proposta os acessórios e os cuidados exigidos para aquela linha."
      },
      {
        "title": "Piso vinílico em Curitiba e São José dos Pinhais",
        "content": "A loja da PVS Decore fica na Rua Izabel A Redentora, 1088, em São José dos Pinhais, e atende Curitiba e região — Pinhais, Colombo e Araucária — conforme a disponibilidade para o endereço. Em Curitiba, o vinílico é uma escolha frequente para apartamentos no Centro, no Batel, no Água Verde, no Cabral, no Portão e no Juvevê, onde silêncio e instalação sem quebra pesam na decisão. Leve fotos dos ambientes, informe se há móveis no local e diga como o piso será limpo no dia a dia."
      },
      {
        "title": "Vinílico em apartamento: barulho, condomínio e vizinhos",
        "content": "O piso vinílico é mais silencioso que o laminado ao caminhar, o que ajuda em apartamentos, mas não dispensa verificar o regulamento do condomínio: horários de obra, documentação e exigências de isolamento variam por edifício. A manta, quando admitida, deve ser a indicada no manual da linha — não trate qualquer manta como garantia de isolamento acústico. Informe à equipe se há vizinhos abaixo e qual é a rotina de uso do ambiente."
      },
      {
        "title": "Vinílico sobre cerâmica: quando vale a pena",
        "content": "Instalar sobre cerâmica evita a quebra do piso antigo, mas só funciona quando a base está firme, nivelada e sem peças soltas. Rejuntes profundos, desníveis e umidade precisam de avaliação antes de qualquer decisão. O guia da PVS sobre piso vinílico sobre cerâmica explica quando a sobreposição é possível e o que conferir na visita. Envie fotos do piso atual e informe a idade e o estado do revestimento."
      },
      {
        "title": "SPC ou LVT colado: como decidir",
        "content": "O SPC tem núcleo rígido e encaixe clicado; o LVT colado depende de base preparada e adesivo compatível. Para decidir, compare a base que você já tem, a possibilidade de reparo de uma peça, a rotina de limpeza e a indicação de uso da linha. Em cozinhas e áreas de circulação intensa, confirme por escrito a aplicação admitida pelo fabricante. Peça que a proposta identifique fabricante e modelo, não apenas a descrição genérica vinílico."
      }
    ],
    "faq": [
      {
        "question": "Piso vinílico pode ser instalado sobre cerâmica?",
        "answer": "Depende do estado da base e do manual da linha. A cerâmica precisa estar firme, nivelada e sem peças soltas, e a sobreposição deve ser admitida pelo sistema escolhido. Solicite uma avaliação antes de decidir."
      },
      {
        "question": "Piso vinílico faz barulho em apartamento?",
        "answer": "O vinílico é mais silencioso que o laminado ao caminhar, mas o desempenho acústico depende do sistema, da base e da manta indicada no manual. Verifique também o regulamento do condomínio e os horários permitidos para a obra."
      },
      {
        "question": "Piso vinílico pode molhar?",
        "answer": "Depende da linha e do sistema. Resistência à água não significa que o piso pode ser lavado ou encharcado: sistemas clicados não devem ser lavados, e a autorização de lavagem de modelos colados deve ser confirmada no manual do fabricante."
      }
    ]
  },
  "piso-laminado": {
    "title": "Piso laminado em Curitiba: escolha e instalação",
    "seoDescription": "Piso laminado em Curitiba e São José dos Pinhais: compare padrões Eucafloor, Quick-Step e Durafloor, instalação click e condições de uso com a PVS Decore.",
    "type": "product",
    "contentBlocks": [
      {
        "title": "Visual e uso do ambiente",
        "content": "Compare amostras com a luz e os móveis do cômodo. Confira a classe de uso e a aplicação indicada para a linha, especialmente em comércio ou ambientes com cadeiras de rodízios."
      },
      {
        "title": "Sistema de encaixe",
        "content": "A instalação flutuante precisa respeitar juntas, perfis e acessórios especificados. Uma manta não substitui correções no contrapiso. Solicite avaliação antes de fechar o serviço."
      },
      {
        "title": "Cuidados com água",
        "content": "O laminado convencional é destinado a áreas secas. Linhas com resistência à água têm condições próprias de instalação e limpeza. Consulte o manual e não presuma proteção contra infiltrações."
      },
      {
        "title": "Como planejar a compra",
        "content": "Inclua rodapés, transições entre ambientes, portas e recortes na medição. Peça orçamento com material e instalação separados, disponibilidade e cronograma definidos."
      },
      {
        "title": "Laminado ou vinílico: o que muda na decisão?",
        "content": "Não escolha apenas pela aparência de madeira. Compare a composição, o sistema de instalação, a indicação de uso e o manual de limpeza de cada linha. Para quartos e salas secas, o laminado pode entrar na comparação; exposição à água, base existente e mobiliário exigem avaliação própria. Leve à loja fotos com luz natural e artificial e identifique duas ou três amostras pelo nome completo, evitando decidir apenas por uma foto na tela."
      },
      {
        "title": "O preço por metro quadrado não é o custo completo",
        "content": "Uma proposta de laminado deve discriminar quantidade de réguas, manta e acessórios compatíveis, rodapés, perfis, preparação da base e instalação. A área dos cômodos não determina sozinha a quantidade comprada: recortes, paginação e embalagem influenciam o aproveitamento. Peça medição e comparação do mesmo escopo, sem aplicar uma porcentagem de sobra universal."
      },
      {
        "title": "Apartamento: confira as exigências antes da compra",
        "content": "Consulte o regulamento de reforma, a documentação solicitada pelo condomínio e os horários permitidos. Manta e revestimento devem ser avaliados como um sistema; não trate qualquer manta como garantia de isolamento acústico. Quando houver requisito de desempenho, solicite a documentação técnica pertinente e orientação do responsável pelo projeto antes de fechar a especificação."
      },
      {
        "title": "Piso laminado em Curitiba e São José dos Pinhais",
        "content": "A loja da PVS Decore fica na Rua Izabel A Redentora, 1088, em São José dos Pinhais, com showroom para comparar amostras com a luz do ambiente. O atendimento cobre Curitiba — no Batel, no Centro, no Água Verde, no Cabral, no Portão, no Juvevê, no Pinheirinho e no Santa Felicidade — e as cidades vizinhas Pinhais, Colombo e Araucária, conforme a disponibilidade para o endereço. Leve fotos dos cômodos, as medidas e, se houver, o regulamento do condomínio."
      },
      {
        "title": "Laminado no clima de Curitiba: o que observar",
        "content": "Curitiba tem frio e umidade, e o laminado é um revestimento para ambientes internos secos: infiltrações, vazamentos e umidade ascendente precisam ser resolvidos antes da instalação, pois nenhuma linha corrige um problema de base. Linhas com resistência à água têm condições próprias de instalação e limpeza no manual — não presuma proteção contra água parada. Ventilação do ambiente e limpeza com pano bem torcido, conforme o fabricante, fazem parte da rotina."
      },
      {
        "title": "Eucafloor, Quick-Step e Durafloor: linhas que a PVS trabalha",
        "content": "A PVS trabalha com as principais linhas de laminado: Eucafloor Prime Click, com encaixe click e padrões como Carvalho Rústico e Nogueira Málaga; Quick-Step, com tecnologia Hydroseal resistente à água e sistema Uniclic; e Durafloor, com as linhas Street e Nature. Compare as linhas por classe de uso, espessura, garantia e disponibilidade do padrão — não apenas pela cor. A página do Eucafloor Prime Click detalha réguas, classe de uso e garantia dessa linha."
      },
      {
        "title": "Quanto tempo dura um piso laminado?",
        "content": "A durabilidade depende da classe de uso da linha, da qualidade da instalação e da manutenção. Linhas residenciais de alto tráfego, instaladas sobre base avaliada e com manta compatível, duram mais do que uma linha de classe inferior no mesmo ambiente. A garantia varia por linha e por uso — residencial ou comercial — e deve ser confirmada na ficha do modelo. Proteja os pés dos móveis com feltro, use capacho na entrada e siga o manual de limpeza."
      }
    ],
    "faq": [
      {
        "question": "Piso laminado pode ser instalado em apartamento em Curitiba?",
        "answer": "Sim, desde que o regulamento do condomínio permita e a linha seja indicada para o uso do ambiente. Verifique horários de obra, documentação exigida e a manta indicada no manual antes de fechar a compra."
      },
      {
        "question": "Piso laminado aguenta o frio e a umidade de Curitiba?",
        "answer": "O laminado é indicado para ambientes internos secos. Infiltrações e umidade na base devem ser resolvidas antes da instalação. Linhas com resistência à água têm condições próprias no manual e não dispensam a avaliação do local."
      },
      {
        "question": "Qual a diferença entre piso laminado e piso vinílico?",
        "answer": "O laminado tem base de HDF com visual de madeira e instalação flutuante por encaixe; o vinílico é mais flexível, mais silencioso e tem linhas próprias para áreas com mais exposição à água. A escolha depende do ambiente, da base e da rotina de limpeza — o guia da PVS compara os dois lado a lado."
      }
    ]
  },
  "eucafloor-prime-click": {
    "title": "Eucafloor Prime Click em Curitiba: padrões e instalação",
    "seoDescription": "Piso laminado Eucafloor Prime Click em Curitiba e São José dos Pinhais: padrões Carvalho Rústico, Nogueira Málaga e Carvalho Maiorca, réguas de 7 mm com encaixe click. Compare e solicite um orçamento na PVS Decore.",
    "type": "product",
    "contentBlocks": [
      {
        "title": "O que é o Eucafloor Prime Click",
        "content": "O Prime Click é a linha de piso laminado clicado da Eucafloor, marca da Eucatex. As réguas se encaixam pelo sistema click, sem cola, em instalação flutuante sobre manta compatível — o que deixa a obra mais rápida e limpa do que a instalação colada. O visual reproduz a madeira em textura Wood, com veios e tons que variam por padrão. É uma linha de custo-benefício para quem quer o aconchego da madeira em quartos, salas e escritórios."
      },
      {
        "title": "Padrões da linha Prime Click",
        "content": "A linha tem padrões em tons claros, médios e escuros, entre eles Carvalho Rústico, Carvalho Maiorca, Carvalho Canela, Carvalho Coimbra, Nogueira Málaga, Cappuccino, Elmo Natural, Terracota, Valencia e Fresno Decapê. O Nogueira Málaga tem tom marrom alaranjado e marcante; o Cappuccino é suave e claro; os carvalhos variam do rústico ao clássico. Como a cor muda com a luz do ambiente, compare as amostras no showroom da PVS ou peça fotos do padrão sob luz natural antes de decidir."
      },
      {
        "title": "Réguas, espessura e classe de uso",
        "content": "Segundo as informações do fabricante para a linha, as réguas têm 1.357 x 217 mm e 7 mm de espessura, com embalagem de 2,36 m², textura Wood e uso AC3 — residencial de alto tráfego. A garantia informada para a linha é de 12 anos para uso residencial e 2 anos para uso comercial de baixo tráfego. As especificações podem variar por modelo, por isso confirme espessura, classe e garantia na ficha do padrão escolhido antes de fechar o orçamento."
      },
      {
        "title": "Onde usar o Prime Click",
        "content": "O Prime Click é indicado para quartos, salas, corredores e escritórios residenciais, além de comércio de baixo tráfego, sempre conforme a classe de uso da linha. Não é indicado para banheiros, áreas de serviço, áreas externas ou locais com exposição direta e constante à água. Em cozinhas, a aplicação depende da linha e das condições do ambiente — confirme por escrito a aplicação admitida pelo fabricante e informe como o local é usado e lavado."
      },
      {
        "title": "Instalação click em Curitiba e região",
        "content": "A instalação é flutuante: as réguas se encaixam sobre manta compatível, respeitando juntas de dilatação, perfis e acessórios especificados. Antes de instalar, a equipe avalia o contrapiso — desníveis e umidade precisam ser tratados, pois a manta não corrige problemas de base. A PVS Decore atende São José dos Pinhais, Curitiba e região (Pinhais, Colombo e Araucária), conforme a disponibilidade para o endereço. Envie cidade, bairro e CEP com fotos dos ambientes para planejar a visita e a medição."
      },
      {
        "title": "Prime Click ou outras linhas: como comparar",
        "content": "Compare o Prime Click com as outras linhas que a PVS trabalha — Eucafloor Evidence, Quick-Step e Durafloor — pelos mesmos critérios: classe de uso, espessura, garantia, disponibilidade do padrão e prazo de entrega. Uma linha mais espessa ou de classe superior pode valer a pena em salas de grande circulação ou em imóveis com cadeiras de rodízios. Peça propostas do mesmo escopo, com material e instalação separados, e identifique o padrão pelo nome completo, não apenas pela cor na tela."
      },
      {
        "title": "Antes de fechar: medição e orçamento",
        "content": "Meça cada cômodo e inclua rodapés, perfis de transição, portas e recortes na conta — a área do piso não determina sozinha a quantidade comprada, porque paginação, recortes e embalagem influenciam o aproveitamento. Peça que o orçamento discrimine quantidade de réguas, manta e acessórios compatíveis, preparação da base e instalação, além de disponibilidade e cronograma. Disponibilidade, prazo, preço e garantia dependem do orçamento e da linha escolhida."
      }
    ],
    "faq": [
      {
        "question": "O Eucafloor Prime Click pode ser instalado sobre cerâmica?",
        "answer": "Depende do estado do revestimento existente e do manual da linha. A cerâmica precisa estar firme e nivelada, e a sobreposição deve ser admitida pelo sistema. Solicite uma avaliação da base antes de decidir."
      },
      {
        "question": "Qual é a garantia do Eucafloor Prime Click?",
        "answer": "Segundo as informações do fabricante para a linha, a garantia é de 12 anos para uso residencial e 2 anos para uso comercial de baixo tráfego. Confirme a garantia na ficha do modelo escolhido, pois as condições podem variar."
      },
      {
        "question": "Onde comprar Eucafloor Prime Click em Curitiba?",
        "answer": "Na PVS Decore, com showroom na Rua Izabel A Redentora, 1088, em São José dos Pinhais, e atendimento em Curitiba e região. Consulte a disponibilidade do padrão desejado e solicite um orçamento com material e instalação."
      }
    ]
  },
  "rodape-poliestireno": {
    "title": "Rodapés de poliestireno e acabamentos",
    "seoDescription": "Compare alturas, perfis e cores de rodapés com a PVS Decore. Planeje cantos, portas e acabamento junto com seu piso.",
    "type": "product",
    "contentBlocks": [
      {
        "title": "Proporção e estilo",
        "content": "Compare altura e perfil do rodapé com portas, paredes e móveis. Uma amostra ajuda a avaliar a cor no ambiente antes de definir o acabamento."
      },
      {
        "title": "Encontros e recortes",
        "content": "Meça os trechos de parede e considere cantos, batentes e interrupções. A quantidade de peças deve incluir o aproveitamento dos cortes, sem depender apenas da área do piso."
      },
      {
        "title": "Fixação e pintura",
        "content": "Cola, preparo da parede, tratamento das emendas e pintura variam por modelo. Verifique o manual do fabricante e registre no orçamento o acabamento contratado."
      },
      {
        "title": "Como calcular rodapé sem confundir metro linear e metro quadrado",
        "content": "O piso costuma ser quantificado por área; o rodapé, pelo comprimento das paredes que receberão acabamento. Meça os trechos, desconte as aberturas pertinentes e identifique cantos, pilares e armários. Depois confira o comprimento das barras e a distribuição dos cortes. A mesma metragem de piso pode exigir quantidades muito diferentes de rodapé em dois imóveis."
      },
      {
        "title": "Parede com umidade ou desnível pede preparação",
        "content": "O rodapé não deve esconder a origem de infiltrações. Antes da fixação, verifique o estado da pintura, o alinhamento e a firmeza da superfície. Alguns pontos exigem correção prévia para permitir um acabamento adequado. Combine quem fará a preparação, quais produtos são compatíveis e o que será entregue em relação a juntas, emendas e pintura."
      },
      {
        "title": "O que comparar na amostra",
        "content": "Observe altura, espessura, desenho do perfil e encontro com os batentes. Compare o branco ou a cor escolhida sob a iluminação do ambiente. Confirme se a linha aceita pintura e qual preparação é indicada. A ficha e a identificação do modelo ajudam a solicitar complementos futuros, mas disponibilidade e correspondência de lotes devem ser consultadas."
      }
    ]
  },
  "instalacao-residencial": {
    "title": "Instalação de pisos em residências",
    "seoDescription": "Planeje instalação de pisos em casas e apartamentos com a PVS Decore. Avaliação da base, ambientes ocupados, rodapés e orçamento.",
    "type": "service",
    "contentBlocks": [
      {
        "title": "Casa ocupada ou imóvel vazio",
        "content": "Informe se haverá móveis e moradores durante o serviço. Discuta a ordem dos cômodos e o espaço para armazenar materiais antes de marcar a instalação."
      },
      {
        "title": "Avaliação antes do acabamento",
        "content": "A equipe precisa verificar a base, eventuais infiltrações e a compatibilidade do revestimento existente. A instalação sobre outro piso depende da condição encontrada e do manual da linha."
      },
      {
        "title": "Portas, rodapés e transições",
        "content": "A altura final do conjunto pode interferir em portas e encontros com outros revestimentos. Inclua esses pontos na avaliação e detalhe no orçamento os ajustes necessários."
      },
      {
        "title": "Antes de marcar a reforma em São José dos Pinhais e região",
        "content": "Envie cidade, bairro e CEP junto com fotos dos cômodos. A loja da PVS fica em São José dos Pinhais; condições de visita, transporte e execução são confirmadas para o endereço. Informe se existem escadas, elevador ou horários restritos. Essas informações permitem discutir o planejamento sem presumir atendimento imediato ou prazo fixo para qualquer imóvel."
      },
      {
        "title": "Um roteiro para casas com moradores",
        "content": "Liste os ambientes que precisam permanecer em uso, identifique um local protegido para materiais e combine a movimentação de móveis. Confirme se a remoção de revestimentos ou rodapés faz parte do serviço. Preparação, cura e liberação não devem ser comprimidas para antecipar o uso: siga os produtos e procedimentos especificados para cada etapa."
      },
      {
        "title": "Conferência final e orientações de entrega",
        "content": "Antes de considerar o serviço encerrado, confira com o responsável os encontros entre ambientes, perfis, rodapés e portas. Peça as orientações de liberação para circulação e móveis, além do manual de manutenção. Guarde proposta, notas, identificação da linha e eventual sobra, pois esses registros ajudam em futuras dúvidas ou consultas sobre reparo."
      }
    ]
  },
  "instalacao-comercial": {
    "title": "Instalação de pisos comerciais",
    "seoDescription": "Consulte pisos e instalação para lojas e escritórios. Planeje tráfego, limpeza, preparação e organização do serviço com a PVS Decore.",
    "type": "service",
    "contentBlocks": [
      {
        "title": "A rotina define a especificação",
        "content": "Informe fluxo de pessoas, equipamentos, mobiliário e método de limpeza. A ficha técnica da linha precisa ser compatível com o uso comercial pretendido."
      },
      {
        "title": "Planejar a operação",
        "content": "Combine áreas de trabalho, proteção e acesso para materiais com o responsável pelo espaço. Prazo e liberação dependem do sistema escolhido, preparação da base e condições do imóvel."
      },
      {
        "title": "Orçamento e documentação",
        "content": "Peça descrição dos materiais, preparação, instalação, transporte e condições de garantia. Guarde a identificação do produto e as orientações de manutenção para a equipe de limpeza."
      },
      {
        "title": "Loja, escritório ou sala de atendimento: especifique o uso real",
        "content": "Descreva quantas áreas terão circulação, onde haverá cadeiras com rodízios e como ocorrerá a limpeza. Compare a indicação comercial da linha e os requisitos do projeto, em vez de presumir que todo vinílico ou laminado atende qualquer operação. Exigências de acessibilidade e segurança devem ser verificadas pelo profissional responsável, considerando o imóvel e a atividade."
      },
      {
        "title": "Troca de piso sem prometer funcionamento sem interrupções",
        "content": "Separar a obra por áreas pode ajudar no planejamento, mas a viabilidade depende de acessos, preparação e produtos utilizados. Combine isolamento das áreas de trabalho, transporte e armazenamento, responsabilidades e autorização de acesso. Registre as condições para reabrir cada ambiente. Um cronograma precisa considerar a situação encontrada e não apenas a metragem anunciada."
      },
      {
        "title": "Compare propostas técnicas, não apenas o menor total",
        "content": "Verifique se as propostas incluem a mesma linha, quantidade, preparação, retirada do material existente, instalação e acabamento. Confirme condições de pagamento, entrega e garantia diretamente com a equipe. Para a limpeza posterior, deixe uma orientação acessível aos funcionários com produtos e procedimentos aprovados para o revestimento escolhido."
      }
    ]
  },
  "manutencao": {
    "title": "Cuidados e manutenção de pisos",
    "seoDescription": "Consulte a PVS sobre cuidados, avaliação e manutenção de pisos laminados e vinílicos. Identifique o material antes de escolher o procedimento.",
    "type": "service",
    "contentBlocks": [
      {
        "title": "Identifique o material",
        "content": "Guarde a embalagem ou envie fotos e a identificação da linha, se disponível. Produtos visualmente semelhantes podem exigir cuidados diferentes."
      },
      {
        "title": "Quando pedir avaliação",
        "content": "Peças soltas, manchas de umidade ou deformações precisam de análise da causa. Evite encobrir um problema de base apenas com um novo revestimento. A possibilidade de reparo depende do sistema e da disponibilidade de peças."
      },
      {
        "title": "Rotina de limpeza",
        "content": "Siga a orientação do fabricante para o material instalado. Evite abrasivos e excesso de água; use utensílios suaves e proteja móveis para reduzir desgaste."
      },
      {
        "title": "Piso levantando ou fazendo ruído: registre antes de intervir",
        "content": "Fotografe o local e os encontros com paredes e portas, anote quando começou e informe mudanças recentes, vazamentos ou deslocamento de móveis. Não tente resolver com cola ou cortes sem conhecer o sistema. Peças levantadas podem ter causas diferentes; uma avaliação é necessária antes de definir se há reparo, substituição ou correção da base."
      },
      {
        "title": "É possível trocar apenas uma régua?",
        "content": "A possibilidade depende do sistema, do acesso à peça e da disponibilidade de material compatível. Cor parecida não garante o mesmo encaixe, dimensão ou acabamento. Envie identificação da linha e lote, se disponíveis, e informe se há sobras guardadas. O orçamento deve esclarecer a intervenção e seus limites, sem garantir que uma peça nova terá aparência idêntica ao restante."
      },
      {
        "title": "Limpeza preventiva sem receitas improvisadas",
        "content": "Siga o manual para remover partículas e fazer a limpeza recomendada. Evite adotar cera, solvente, abrasivo ou equipamento a vapor sem autorização do fabricante. Confira feltros e rodízios e remova resíduos que possam riscar a superfície. Se houver umidade persistente, investigue a origem antes de intensificar a limpeza ou trocar o revestimento."
      }
    ]
  }
};

const RAW_BAIRROS = [
  "Vila Parolin", "Vila Torres", "Jardim Schaffer", "Vila Sabará", "Boqueirão de Baixo", "Boqueirão de Cima", "Tanguá",
  "Vila Zumbi", "Abranches de Baixo", "Abranches de Cima", "Vila Nossa Senhora da Luz", "Vila Tecnológica", "Vila Oficinas",
  "Vila Fanny", "Vila Hauer", "Batel Soho", "Alto da Rua XV", "CIC Norte", "CIC Central", "CIC Sul", "Vila Guaíra",
  "Centro Histórico", "Ecoville", "Carmo Abranches", "Água Verde", "Ahú", "Alto Boqueirão", "Alto da Glória", "Alto da XV",
  "Atuba", "Augusta", "Bacacheri", "Bairro Alto", "Barreirinha", "Batel", "Bigorrilho", "Boa Vista", "Bom Retiro",
  "Boqueirão", "Butiatuvinha", "Cabral", "Cachoeira", "Cajuru", "Campina do Siqueira", "Campo Comprido", "Campo de Santana",
  "Capão da Imbuia", "Capão Raso", "Cascatinha", "Caximba", "Centro", "Centro Cívico", "Cidade Industrial de Curitiba", "Cristo Rei", "Fanny",
  "Fazendinha", "Ganchinho", "Guabirotuba", "Guaíra", "Hauer", "Hugo Lange", "Jardim Botânico", "Jardim das Américas",
  "Jardim Social", "Juvevê", "Lamenha Pequena", "Lindóia", "Mercês", "Mossunguê", "Novo Mundo", "Orleans", "Parolin",
  "Pilarzinho", "Pinheirinho", "Portão", "Prado Velho", "Rebouças", "Riviera", "Santa Cândida", "Santa Felicidade",
  "Santa Quitéria", "Santo Inácio", "São Braz", "São Francisco", "São João", "São Lourenço", "São Miguel", "Vila Pantanal",
  "Seminário", "Sítio Cercado", "Taboão", "Tarumã", "Tatuquara", "Tingui", "Uberaba", "Umbará", "Vila Izabel",
  "Vista Alegre", "Xaxim", "Santa Quitéria Velha", "Portão Velho", "Guaíra Velho", "Uberaba de Cima", "Uberaba de Baixo",
  "São Braz Velho", "Vila Verde", "Vila Barigui", "Caiuá", "Xaxim Velho", "Fazendinha-Portão", "Campo Comprido Velho",
  "Bacacheri Velho", "Capão da Imbuia Velho", "Pinheirinho Velho", "Vila São Pedro", "Vila Osternack", "Conjunto Caiuá",
  "Conjunto Parigot de Souza", "Vila Reno", "Vila Audi"
];

const RAW_CIDADES = [
  "Adrianópolis", "Agudos do Sul", "Almirante Tamandaré", "Araucária", "Balsa Nova", "Bocaiúva do Sul",
  "Campina Grande do Sul", "Campo do Tenente", "Campo Largo", "Campo Magro", "Cerro Azul", "Colombo", "Contenda",
  "Doutor Ulysses", "Fazenda Rio Grande", "Itaperuçu", "Lapa", "Mandirituba", "Piên", "Pinhais", "Piraquara",
  "Quatro Barras", "Quitandinha", "Rio Branco do Sul", "Rio Negro", "São José dos Pinhais", "Tijucas do Sul",
  "Tunas do Paraná", "Curitiba"
];

const slugify = (text: string) => {
  return text.toString().toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

export const LOCATIONS: LocationData[] = [
  ...RAW_BAIRROS.map(name => ({ name, slug: slugify(name), type: 'bairro' as const })),
  ...RAW_CIDADES.map(name => ({ name, slug: slugify(name), type: 'cidade' as const }))
];