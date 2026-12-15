import type { Metadata } from "next";
import { ROTAS, type Caminho } from "@/config/rotas";
import { site } from "@/config/site";

/** Metadados completos (título, descrição, canonical e Open Graph) de uma página pública. */
export function metadadosDaPagina(caminho: Caminho): Metadata {
  const rota = ROTAS.find((r) => r.href === caminho);
  if (!rota) throw new Error(`Rota sem metadados: ${caminho}`);
  const titulo = rota.titulo ?? `${site.nome} | ${site.slogan}`;
  return {
    ...(rota.titulo ? { title: rota.titulo } : {}),
    description: rota.descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: caminho,
      siteName: site.nome,
      title: titulo,
      description: rota.descricao,
    },
  };
}
