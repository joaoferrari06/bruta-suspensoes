/** Páginas públicas do site: menu, rodapé, sitemap e metadados de SEO saem daqui. */
export const ROTAS = [
  {
    href: "/",
    menu: true,
    label: "Início",
    titulo: null,
    descricao: "Suspensão fixa, a ar e rosca em Palhoça, SC. Rebaixamento, mecânica em geral e solda especial.",
  },
  {
    href: "/servicos",
    menu: true,
    label: "Serviços",
    titulo: "Serviços",
    descricao:
      "Suspensão fixa, a ar e rosca, motor, câmbio, embreagem, freio, troca de óleo e solda em alumínio, inox e ferro fundido.",
  },
  {
    href: "/produtos",
    menu: true,
    label: "Produtos",
    titulo: "Produtos",
    descricao:
      "Kits de suspensão fixa, rosca e a ar, amortecedores, molas, peças e proteções feitas na Bruta, com instalação em Palhoça.",
  },
  {
    href: "/projetos",
    menu: true,
    label: "Projetos",
    titulo: "Projetos",
    descricao: "Carros rebaixados e preparados que saíram da Bruta, e o dia a dia da oficina.",
  },
  {
    href: "/eventos",
    menu: true,
    label: "Eventos",
    titulo: "Eventos",
    descricao: "Encontros de rebaixados, churrasco beneficente e outros eventos organizados pela Bruta.",
  },
  {
    href: "/sobre",
    menu: true,
    label: "Sobre",
    titulo: "Sobre a Bruta",
    descricao:
      "Conheça a Bruta Suspensões, a Fábrica de Sonhos de Palhoça: história, garantia e marcas que trabalhamos.",
  },
  {
    href: "/contato",
    menu: true,
    label: "Contato",
    titulo: "Contato e agendamento",
    descricao: "Agende uma avaliação, chame no WhatsApp ou venha até a oficina em Palhoça, SC.",
  },
  {
    href: "/privacidade",
    menu: false,
    label: "Privacidade",
    titulo: "Política de privacidade",
    descricao:
      "Como a Bruta Suspensões trata os dados de quem usa o site, conforme a Lei Geral de Proteção de Dados (LGPD).",
  },
] as const;

/** Só as páginas que aparecem no menu principal. */
export const MENU = ROTAS.filter((r) => r.menu);

export type Rota = (typeof ROTAS)[number];
export type Caminho = Rota["href"];
