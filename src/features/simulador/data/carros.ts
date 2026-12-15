/* Medidas de fábrica (mm) usadas para desenhar cada carro no simulador.
   Fontes: fichas técnicas públicas (iCarros, Webmotors, Autoo, Ficha Completa,
   catálogos das montadoras). O pneu é o de série de uma versão comum e
   o vão livre é o informado pela ficha (ou uma estimativa marcada com ~). */

export type Tipo = "hatch" | "seda" | "picape";

export type Carro = {
  id: string;
  nome: string;
  anos: string;
  tipo: Tipo;
  comprimento: number;
  entreEixos: number;
  altura: number;
  vaoLivre: number;
  pneu: [number, number, number]; // largura, perfil, aro
  portas: 2 | 4;
  cabine?: "simples" | "dupla";
  porte?: "compacta" | "media";
  balancoDianteiro?: number; // mm, quando a montadora informa
  tracado?: boolean; // desenho traçado de foto (não paramétrico)
};

export const CARROS: Carro[] = [
  // ---------- Hatch ----------
  { id: "gol-g5", nome: "VW Gol G5", anos: "2009–2012", tipo: "hatch", comprimento: 3897, entreEixos: 2467, altura: 1464, vaoLivre: 163, pneu: [175, 70, 14], portas: 2 },
  { id: "celta", nome: "Chevrolet Celta", anos: "2006–2015", tipo: "hatch", comprimento: 3788, entreEixos: 2443, altura: 1408, vaoLivre: 150, pneu: [165, 70, 13], portas: 2 },
  { id: "uno-vivace", nome: "Fiat Uno Vivace", anos: "2011–2016", tipo: "hatch", comprimento: 3770, entreEixos: 2376, altura: 1480, vaoLivre: 165, pneu: [175, 65, 14], portas: 2 },
  { id: "onix", nome: "Chevrolet Onix", anos: "2013–2019", tipo: "hatch", comprimento: 3933, entreEixos: 2528, altura: 1475, vaoLivre: 150, pneu: [185, 65, 15], portas: 4 },
  { id: "hb20", nome: "Hyundai HB20", anos: "2012–2019", tipo: "hatch", comprimento: 3920, entreEixos: 2500, altura: 1470, vaoLivre: 150, pneu: [185, 60, 15], portas: 4 },
  { id: "polo", nome: "VW Polo", anos: "2018–2022", tipo: "hatch", comprimento: 4057, entreEixos: 2565, altura: 1468, vaoLivre: 149, pneu: [185, 65, 15], portas: 4 },

  // ---------- Sedã ----------
  { id: "classe-e", nome: "Sedã executivo (Classe E)", anos: "traçado de foto", tipo: "seda", comprimento: 4720, entreEixos: 2960, altura: 1460, vaoLivre: 140, pneu: [215, 40, 18], portas: 4, tracado: true },
  { id: "jetta", nome: "VW Jetta", anos: "2011–2017", tipo: "seda", comprimento: 4659, entreEixos: 2651, altura: 1473, vaoLivre: 138, pneu: [205, 55, 16], portas: 4 },
  { id: "civic-g10", nome: "Honda Civic G10", anos: "2017–2021", tipo: "seda", comprimento: 4637, entreEixos: 2700, altura: 1433, vaoLivre: 134, pneu: [215, 50, 17], portas: 4 },
  { id: "corolla", nome: "Toyota Corolla", anos: "2015–2019", tipo: "seda", comprimento: 4620, entreEixos: 2700, altura: 1475, vaoLivre: 140, pneu: [205, 55, 16], portas: 4 },
  { id: "cruze", nome: "Chevrolet Cruze", anos: "2012–2016", tipo: "seda", comprimento: 4600, entreEixos: 2685, altura: 1475, vaoLivre: 131, pneu: [215, 50, 17], portas: 4 },
  { id: "voyage", nome: "VW Voyage G6", anos: "2013–2023", tipo: "seda", comprimento: 4218, entreEixos: 2467, altura: 1463, vaoLivre: 161, pneu: [175, 70, 14], portas: 4 },
  { id: "logan", nome: "Renault Logan", anos: "2014–2023", tipo: "seda", comprimento: 4349, entreEixos: 2635, altura: 1529, vaoLivre: 155, pneu: [185, 65, 15], portas: 4, balancoDianteiro: 824 },

  // ---------- Picape ----------
  { id: "saveiro", nome: "VW Saveiro G6 CS", anos: "2014–2023", tipo: "picape", comprimento: 4474, entreEixos: 2753, altura: 1520, vaoLivre: 165, pneu: [195, 60, 15], portas: 2, cabine: "simples", porte: "compacta" },
  { id: "strada", nome: "Fiat Strada CD", anos: "2021–", tipo: "picape", comprimento: 4474, entreEixos: 2737, altura: 1599, vaoLivre: 214, pneu: [195, 65, 15], portas: 4, cabine: "dupla", porte: "compacta" },
  { id: "montana", nome: "Chevrolet Montana", anos: "2011–2021", tipo: "picape", comprimento: 4514, entreEixos: 2669, altura: 1578, vaoLivre: 170, pneu: [185, 65, 15], portas: 2, cabine: "simples", porte: "compacta" },
  { id: "courier", nome: "Ford Courier", anos: "1998–2013", tipo: "picape", comprimento: 4457, entreEixos: 2830, altura: 1477, vaoLivre: 162, pneu: [175, 65, 14], portas: 2, cabine: "simples", porte: "compacta" },
  { id: "s10", nome: "Chevrolet S10 CD", anos: "2012–2024", tipo: "picape", comprimento: 5361, entreEixos: 3096, altura: 1787, vaoLivre: 228, pneu: [245, 70, 16], portas: 4, cabine: "dupla", porte: "media" },
  { id: "hilux", nome: "Toyota Hilux CD", anos: "2016–", tipo: "picape", comprimento: 5330, entreEixos: 3085, altura: 1815, vaoLivre: 286, pneu: [265, 65, 17], portas: 4, cabine: "dupla", porte: "media" },
];

export const TIPOS: { id: Tipo; nome: string }[] = [
  { id: "hatch", nome: "Hatch" },
  { id: "seda", nome: "Sedã" },
  { id: "picape", nome: "Picape" },
];

export const PADRAO: Record<Tipo, string> = { hatch: "gol-g5", seda: "classe-e", picape: "saveiro" };
