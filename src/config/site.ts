/**
 * ================================================================
 *  DADOS DA EMPRESA — edite APENAS este arquivo para personalizar
 *  o site inteiro (textos, contatos, serviços, galeria, SEO).
 *  Campos vazios ("") ficam escondidos no site automaticamente.
 * ================================================================
 */

export type Servico = { titulo: string; descricao: string };
export type Trabalho = { titulo: string; categoria: string; src: string; descricao?: string };
export type Projeto = { nome: string; tag: string; descricao: string; fotos: string[]; credito: string };
export type Evento = {
  nome: string;
  data: string;
  dataExibicao: string;
  local: string;
  descricao: string;
  parceiros: string;
  passado: boolean;
  foto: string;
  ano?: string; // quando não há data exata
};
export type Categoria = { id: string; nome: string; resumo: string; itens: Servico[] };
export type Produto = {
  nome: string;
  categoria: string; // id de uma das `categoriasProdutos`
  descricao: string;
  inclui: string[];
  foto: string; // "" = mostra o desenho da categoria
  preco: string; // "" = "Preço sob consulta"
  feitoNaBruta?: boolean;
};

export const site = {
  nome: "Bruta Suspensões",
  marca: "BRUTA",
  submarca: "Suspensões · Mecânica em geral",
  slogan: "Fábrica de Sonhos",
  descricao: "Suspensão fixa, a ar e rosca, motor, câmbio, embreagem e solda em Palhoça, na Grande Florianópolis.",
  // endereço público do site; na Vercel vem da variável NEXT_PUBLIC_SITE_URL
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bruta-suspensoes.vercel.app",

  contato: {
    // Número com DDI + DDD, só dígitos (ex.: "5548999999999").
    // Com o número, as mensagens já vão preenchidas no WhatsApp.
    // Sem ele, os botões usam o link público abaixo.
    whatsapp: "5548999597920",
    whatsappLinkPublico: "https://w.app/brutaautocenter",
    telefoneExibicao: "(48) 99959-7920",
    email: "",
    instagram: ["bruta_suspensao", "bruta_suspensoes048"],
    mapsLink: "https://maps.app.goo.gl/qvj9RKqSojGPK9WJA",
  },

  endereco: {
    rua: "Av. Pref. Nelson Martins, 04",
    bairro: "Centro",
    cidade: "Palhoça",
    estado: "SC",
    cep: "88130-101",
  },

  horarios: [
    { dias: "Segunda a Sexta", horas: "08h às 18h" },
    { dias: "Sábado", horas: "08h às 12h" },
    { dias: "Domingo", horas: "Fechado" },
  ],

  /**
   * Expediente usado no aviso "Aberto agora" e no agendamento.
   * Chave = dia da semana (0 = domingo … 6 = sábado), valor = [abre, fecha] em horas.
   * Horário de Brasília.
   */
  expediente: {
    1: [8, 18],
    2: [8, 18],
    3: [8, 18],
    4: [8, 18],
    5: [8, 18],
    6: [8, 12],
  } as Record<number, [number, number]>,

  /**
   * Textos da página Sobre. Trechos entre [[colchetes duplos]] aparecem marcados
   * como "a confirmar" — troque pelo texto real e apague os colchetes.
   */
  sobre: {
    historia: [
      "A Bruta Suspensões nasceu dentro da cena do rebaixado da Grande Florianópolis: gente que vive carro baixo, encontro e garagem. Hoje a oficina fica na Av. Pref. Nelson Martins, no Centro de Palhoça.",
      "O nome diz o jeito de trabalhar: serviço bruto, bem feito, do jeito que tem que ser. A especialidade é suspensão fixa, a ar e rosca, mas o carro sai inteiro, com mecânica em geral e solda para peças que pouca oficina encara.",
      "Além da oficina, a Bruta organiza encontros e ações para a comunidade, como o churrasco beneficente feito com a Floripa Racing para ajudar uma família que perdeu tudo no Rio Grande do Sul.",
      "[[Desde quando a oficina existe e quem está à frente (nome do dono, anos de experiência).]]",
    ],
    numeros: [
      { valor: "[[ano]]", rotulo: "desde" },
      { valor: "[[nº]]", rotulo: "carros rebaixados" },
      { valor: "3", rotulo: "tipos de suspensão: fixa, rosca e ar" },
      { valor: "4", rotulo: "metais na solda: alumínio, antimônio, ferro fundido e inox" },
    ],
    marcas: ["[[Marca de amortecedor]]", "[[Marca de mola]]", "[[Marca de kit a ar]]", "[[Marca de rosca/coilover]]"],
    garantia: [
      "[[Prazo de garantia]] de garantia em peças e serviço, com nota fiscal.",
      "Orçamento antes de começar: nada é trocado sem você aprovar.",
      "[[Formas de pagamento: Pix, cartão, parcelamento?]]",
    ],
  },

  /** Perguntas frequentes. Mesma regra dos [[colchetes]] acima. */
  faq: [
    {
      p: "Rebaixar estraga o carro?",
      r: "Feito com as peças certas e a altura bem regulada, não. O que estraga é mola cortada e amortecedor que não combina com a altura: o carro bate, desgasta pneu e quebra peça. Por isso a Bruta dimensiona mola e amortecedor para a altura que você quer.",
    },
    {
      p: "Carro rebaixado é legal? Passa na vistoria?",
      r: "Pode ser legalizado. A Resolução 916/2022 do Contran permite suspensão fixa ou regulável (rosca ou ar) em carros de até 3.500 kg, desde que o carro rode com pelo menos 10 cm do solo ao ponto mais baixo da carroceria e que a roda não encoste em nada ao esterçar. É preciso tirar o CSV e anotar a alteração no documento. [[A Bruta ajuda com o CSV?]]",
    },
    {
      p: "Fixa, rosca ou ar: qual escolher?",
      r: "Fixa é a mais em conta: o carro fica numa altura só. Rosca permite regular a altura quando quiser, com acerto fino. Ar sobe e desce no botão: baixo para estacionar, alto para rodar e passar em lombada. Na avaliação a gente indica o melhor para o seu uso.",
    },
    {
      p: "Dá para usar no dia a dia?",
      r: "Dá. Um rebaixado de dia a dia pede altura um pouco maior e um acerto mais macio. Com suspensão a ar ou rosca você muda a altura conforme o rolê.",
    },
    {
      p: "Quanto tempo leva o serviço?",
      r: "[[Prazo médio: ex. fixa em 1 dia, rosca em 1–2 dias, ar em 2–3 dias.]] O prazo certo sai no orçamento, depois da avaliação.",
    },
    {
      p: "Precisa agendar?",
      r: "É melhor. Agende a avaliação pelo site ou chame no WhatsApp para a gente reservar um horário e olhar o carro com calma.",
    },
  ],

  fachada: { src: "/galeria/fachada-oficina.jpg", legenda: "A fachada da Bruta, em Palhoça" },

  abertura: {
    // foto de fundo do topo da página inicial (placa do carro borrada)
    foto: "/galeria/abertura-bruta.jpg",
    fotoAlt: "Fachada da Bruta à noite, com a logo iluminada em roxo e uma Mercedes branca na rampa",
    texto:
      "A Bruta rebaixa, regula e mantém: suspensão fixa, a ar e rosca, mais motor, câmbio, embreagem, freio, troca de óleo e solda especial. Seu carro em boas mãos.",
  },

  destaques: [
    { titulo: "Fixa, ar e rosca", texto: "Do daily baixo ao carro de encontro no chão." },
    { titulo: "Mecânica em geral", texto: "Motor, câmbio, embreagem, freio e óleo." },
    { titulo: "Solda especial", texto: "Alumínio, antimônio, ferro fundido e inox." },
    { titulo: "Encontros", texto: "A oficina também organiza a cena." },
  ],

  categorias: [
    {
      id: "suspensao",
      nome: "Suspensão",
      resumo: "O coração da Bruta: deixar o carro na altura que você sonhou, com segurança.",
      itens: [
        {
          titulo: "Suspensão fixa",
          descricao: "Rebaixamento com molas e amortecedores dimensionados para a altura escolhida.",
        },
        {
          titulo: "Suspensão a ar",
          descricao: "Kit com bolsas, compressor e comando: sobe para rodar, desce para estacionar.",
        },
        {
          titulo: "Suspensão rosca",
          descricao: "Coilover com regulagem de altura para acertar o carro milímetro a milímetro.",
        },
        {
          titulo: "Amortecedores e molas",
          descricao: "Troca e revisão para o carro voltar a ficar firme e sem barulho.",
        },
        {
          titulo: "Revisão de suspensão",
          descricao: "Buchas, pivôs, bandejas e bieletas checados antes que virem problema.",
        },
      ],
    },
    {
      id: "motor",
      nome: "Mecânica em geral",
      resumo: "Mecânica em geral para o projeto andar tão bem quanto aparece.",
      itens: [
        { titulo: "Motor", descricao: "Diagnóstico, manutenção e reparo de motor." },
        { titulo: "Câmbio", descricao: "Reparo e manutenção de câmbio." },
        { titulo: "Embreagem", descricao: "Troca de kit de embreagem e regulagem." },
        { titulo: "Freio", descricao: "Pastilhas, discos e revisão do sistema de freio." },
        { titulo: "Troca de óleo", descricao: "Óleo e filtros trocados na quilometragem certa." },
      ],
    },
    {
      id: "solda",
      nome: "Solda",
      resumo: "Solda para peça que ninguém mais quer encarar.",
      itens: [
        { titulo: "Solda em alumínio", descricao: "Cabeçotes, cárteres, rodas e peças em alumínio." },
        { titulo: "Solda em antimônio", descricao: "Reparo de peças em antimônio." },
        { titulo: "Solda em ferro fundido", descricao: "Blocos, coletores e peças em ferro fundido." },
        { titulo: "Solda em inox", descricao: "Escapamentos, suportes e peças em inox." },
      ],
    },
  ] as Categoria[],

  /**
   * Produtos vendidos na loja, com instalação na oficina.
   * "preco" vazio aparece como "Preço sob consulta" (ex.: "R$ 1.890" ou "a partir de R$ 990").
   * "foto" vazia mostra um desenho no lugar; fotos reais vão em /public/produtos/.
   */
  categoriasProdutos: [
    { id: "kits", nome: "Kits de suspensão" },
    { id: "pecas", nome: "Peças de suspensão" },
    { id: "mecanica", nome: "Mecânica" },
    { id: "bruta", nome: "Feito na Bruta" },
  ],

  produtos: [
    {
      nome: "Kit suspensão fixa",
      categoria: "kits",
      descricao:
        "Molas e amortecedores casados para a altura que você escolher. O jeito mais em conta de deixar o carro baixo.",
      inclui: ["Molas dianteiras e traseiras", "Amortecedores para a altura escolhida", "Batentes e coifas novos"],
      foto: "",
      preco: "",
    },
    {
      nome: "Kit suspensão rosca",
      categoria: "kits",
      descricao: "Coilover com regulagem de altura: acerta o carro milímetro a milímetro e muda quando quiser.",
      inclui: ["Corpo roscado com amortecedor", "Molas", "Chaves de regulagem"],
      foto: "",
      preco: "",
    },
    {
      nome: "Kit suspensão a ar",
      categoria: "kits",
      descricao: "Sobe para rodar e passar na lombada, desce no chão para estacionar. Tudo no comando.",
      inclui: ["Bolsas de ar", "Compressor e reservatório", "Válvulas, mangueiras e comando"],
      foto: "/projetos/suspensao-por-baixo.jpg",
      preco: "",
    },
    {
      nome: "Amortecedores",
      categoria: "pecas",
      descricao: "Para rebaixado ou altura original. Carro firme de novo, sem quicar e sem barulho.",
      inclui: ["Dianteiros e traseiros", "Medida certa para a altura do carro"],
      foto: "/projetos/amortecedores.jpg",
      preco: "",
    },
    {
      nome: "Molas",
      categoria: "pecas",
      descricao: "Molas esportivas para rebaixar ou molas originais para devolver a altura de fábrica.",
      inclui: ["Esportivas ou originais", "Par dianteiro e par traseiro"],
      foto: "",
      preco: "",
    },
    {
      nome: "Kit batente e coxim",
      categoria: "pecas",
      descricao: "Coxim, batente e coifa novos para o amortecedor trabalhar sem pancada.",
      inclui: ["Coxim", "Batente", "Coifa"],
      foto: "/galeria/oficina-amortecedores.jpg",
      preco: "",
    },
    {
      nome: "Buchas, pivôs e bieletas",
      categoria: "pecas",
      descricao: "As peças pequenas que fazem o barulho e a folga sumirem.",
      inclui: ["Buchas de bandeja", "Pivôs", "Bieletas", "Terminais de direção"],
      foto: "/projetos/suspensao-dianteira.jpg",
      preco: "",
    },
    {
      nome: "Kit de embreagem",
      categoria: "mecanica",
      descricao: "Disco, platô e rolamento trocados juntos, com a regulagem feita na oficina.",
      inclui: ["Disco", "Platô", "Rolamento"],
      foto: "/galeria/oficina-embreagem.jpg",
      preco: "",
    },
    {
      nome: "Pastilhas e discos de freio",
      categoria: "mecanica",
      descricao: "Freio novo para acompanhar o carro mais baixo e mais firme.",
      inclui: ["Pastilhas", "Discos", "Fluido de freio"],
      foto: "",
      preco: "",
    },
    {
      nome: "Óleo e filtros",
      categoria: "mecanica",
      descricao: "Óleo certo para o motor e filtros trocados na quilometragem certa.",
      inclui: ["Óleo do motor", "Filtro de óleo", "Filtros de ar e de combustível"],
      foto: "",
      preco: "",
    },
    {
      nome: "Chapa de proteção de cárter",
      categoria: "bruta",
      descricao: "Feita e fixada na oficina: o cárter fica protegido mesmo com o carro bem baixo.",
      inclui: ["Chapa sob medida para o carro", "Fixação"],
      foto: "/projetos/protecao-carter.jpg",
      preco: "",
      feitoNaBruta: true,
    },
    {
      nome: "Proteção de assoalho",
      categoria: "bruta",
      descricao: "Chapas por baixo do carro para o assoalho não sofrer em lombada e valeta.",
      inclui: ["Chapas sob medida", "Fixação"],
      foto: "/projetos/protecao-assoalho.jpg",
      preco: "",
      feitoNaBruta: true,
    },
    {
      nome: "Suportes e peças sob medida",
      categoria: "bruta",
      descricao: "Suporte, reforço ou peça que não existe para comprar: a Bruta faz e solda.",
      inclui: ["Projeto para o seu carro", "Solda em aço, inox ou alumínio"],
      foto: "/projetos/suporte-soldado.jpg",
      preco: "",
      feitoNaBruta: true,
    },
  ] as Produto[],

  /**
   * "Conheça um pouco do nosso trabalho"
   * Fotos atuais tiradas do Instagram da oficina (@bruta_suspensao).
   * Coloque fotos (.jpg/.png/.webp) ou vídeos curtos (.mp4) em /public/galeria/
   * e informe o caminho em "src" (ex.: "/galeria/celta-fixa.jpg").
   * Sem "src", aparece um placeholder. "categoria" alimenta os filtros.
   */
  trabalhos: [
    {
      titulo: "Amortecedores: velhos e novos",
      categoria: "Suspensão",
      descricao: "Os gastos ao lado dos novos, com coxim e batente, prontos para montar.",
      src: "/galeria/oficina-amortecedores.jpg",
    },
    {
      titulo: "Pistões e bielas",
      categoria: "Mecânica",
      descricao: "Motor desmontado peça por peça na bancada.",
      src: "/galeria/oficina-pistoes.jpg",
    },
    {
      titulo: "Motor com a mão na massa",
      categoria: "Mecânica",
      descricao: "Capô aberto e diagnóstico no box da oficina.",
      src: "/galeria/oficina-uno-motor.jpg",
    },
    {
      titulo: "Câmbio aberto",
      categoria: "Mecânica",
      descricao: "Caixa desmontada para reparo.",
      src: "/galeria/oficina-cambio.jpg",
    },
    {
      titulo: "Kit de embreagem",
      categoria: "Mecânica",
      descricao: "Disco e platô novos antes da montagem.",
      src: "/galeria/oficina-embreagem.jpg",
    },
    {
      titulo: "Peça aberta na bancada",
      categoria: "Mecânica",
      descricao: "Reparo de componente, do jeito que tem que ser.",
      src: "/galeria/oficina-peca.jpg",
    },
    {
      titulo: "Cofre em primer",
      categoria: "Preparação",
      descricao: "Cofre protegido e preparado para a pintura.",
      src: "/galeria/oficina-cofre-primer.jpg",
    },
    {
      titulo: "Kombi no box",
      categoria: "Clássicos",
      descricao: "Clássico também é bem-vindo na Bruta.",
      src: "/galeria/oficina-kombi.jpg",
    },
  ] as Trabalho[],

  /**
   * Projetos (seção em formato de story). Fotos tiradas dos destaques
   * "Projetos" e dos posts do Instagram da oficina. A primeira foto é a capa.
   */
  /** Fotos do perfil da oficina no Google Maps (placas borradas). */
  projetos: [
    {
      nome: "Sandero prata no chão",
      tag: "Rebaixado",
      descricao:
        "Da suspensão desmontada à entrega: Sandero prata baixo, com rodas de aro maior e para-lama em cima do pneu.",
      fotos: [
        "/projetos/sandero-traseira.jpg",
        "/projetos/sandero-na-oficina.jpg",
        "/projetos/sandero-roda.jpg",
        "/projetos/sandero-lateral.jpg",
      ],
      credito: "",
    },
    {
      nome: "Logan preto",
      tag: "Rebaixado",
      descricao:
        "Logan preto com suspensão trocada na Bruta, motor revisado no mesmo serviço e rodas Renault de aro maior.",
      fotos: [
        "/projetos/logan-frente.jpg",
        "/projetos/logan-na-oficina.jpg",
        "/projetos/logan-motor.jpg",
        "/projetos/logan-roda.jpg",
      ],
      credito: "",
    },
    {
      nome: "Celta na porta da Bruta",
      tag: "Rebaixado",
      descricao: "Celta prata rebaixado, rodas escurecidas e adesivo da casa no vidro, parado na frente da oficina.",
      fotos: ["/projetos/celta-na-porta.jpg"],
      credito: "",
    },
    {
      nome: "Saveiro branca",
      tag: "Rebaixado",
      descricao: "Saveiro branca na altura certa para o dia a dia, com rodas grandes preenchendo a caixa de roda.",
      fotos: ["/projetos/saveiro-branca.jpg"],
      credito: "",
    },
    {
      nome: "Cruze prata",
      tag: "Suspensão",
      descricao: "Cruze prata saindo da oficina com a suspensão acertada e o carro mais baixo.",
      fotos: ["/projetos/cruze-prata.jpg"],
      credito: "",
    },
    {
      nome: "Suspensão por dentro",
      tag: "Suspensão",
      descricao: "O que ninguém vê: bolsa de ar, bandejas, cubos e freios desmontados e revisados peça por peça.",
      fotos: ["/projetos/suspensao-por-baixo.jpg", "/projetos/suspensao-dianteira.jpg", "/projetos/amortecedores.jpg"],
      credito: "",
    },
    {
      nome: "Proteção por baixo",
      tag: "Solda",
      descricao:
        "Chapas de proteção feitas e fixadas na oficina: cárter e assoalho protegidos mesmo com o carro bem baixo.",
      fotos: ["/projetos/protecao-carter.jpg", "/projetos/protecao-assoalho.jpg", "/projetos/suporte-soldado.jpg"],
      credito: "",
    },
    {
      nome: "Saindo da Bruta",
      tag: "Entregues",
      descricao: "Mais carros que passaram pela oficina e foram embora prontos.",
      fotos: ["/projetos/nivus-entrega.jpg", "/projetos/crossfox-entrega.jpg", "/projetos/sedan-vermelho-entrega.jpg"],
      credito: "",
    },
  ] as Projeto[],

  /**
   * Eventos organizados pela Bruta.
   * data no formato "AAAA-MM-DDTHH:MM" (horário de Brasília). Eventos com data
   * futura aparecem em "Próximos" com contagem regressiva; os demais em "Já rolou".
   * Deixe "data" vazia para um evento sem data definida ("em breve").
   */
  eventos: [
    {
      nome: "Churrasco Beneficente",
      data: "",
      dataExibicao: "28/11/2026 · a partir das 19h30",
      local: "Na Bruta · Av. Pref. Nelson Martins, 04 - Palhoça",
      descricao:
        "Junto com a Floripa Racing, para ajudar uma família que veio do Rio Grande do Sul e perdeu tudo. Cada um levou um pedaço de carne e doações.",
      parceiros: "Floripa Racing",
      passado: true,
      foto: "/galeria/churrasco-beneficente.jpg",
    },
    {
      nome: "Encontro 01",
      data: "",
      dataExibicao: "",
      local: "",
      descricao: "Noite de encontro na Bruta: churrasco na oficina e o pátio cheio de rebaixados.",
      parceiros: "@carwashbigua, @peledascapas e @carteldosbaixo",
      passado: true,
      foto: "",
      ano: "2026",
    },
  ] as Evento[],
};

export const whatsappLink = (mensagem = "Olá, Bruta! Quero um orçamento.") =>
  site.contato.whatsapp
    ? `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`
    : site.contato.whatsappLinkPublico;

export const temNumeroWhatsapp = () => Boolean(site.contato.whatsapp);

export const enderecoCompleto = () => {
  const e = site.endereco;
  return `${e.rua} - ${e.bairro}, ${e.cidade} - ${e.estado}, ${e.cep}`;
};
