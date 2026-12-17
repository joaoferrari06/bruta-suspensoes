"use client";

import { useState } from "react";
import TopoPagina from "@/components/layout/TopoPagina";
import Produtos from "@/features/produtos/components/Produtos";
import Consulta from "@/features/produtos/components/Consulta";

export default function PaginaProdutos() {
  const [lista, setLista] = useState<string[]>([]);
  const alternar = (n: string) => setLista((l) => (l.includes(n) ? l.filter((x) => x !== n) : [...l, n]));
  return (
    <>
      <TopoPagina
        titulo="Produtos"
        texto="Kits de suspensão fixa, rosca e a ar, peças e o que a Bruta fabrica na própria oficina. Tudo com instalação feita aqui. Toque em “Consultar +” e mande a lista pelo WhatsApp."
      />
      <Produtos lista={lista} alternar={alternar} />
      <Consulta lista={lista} alternar={alternar} />
    </>
  );
}
