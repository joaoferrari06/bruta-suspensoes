"use client";

import { useState } from "react";
import TopoPagina from "@/components/layout/TopoPagina";
import Servicos from "@/features/servicos/components/Servicos";
import Processo from "@/features/servicos/components/Processo";
import Orcamento from "@/features/servicos/components/Orcamento";
import Faq from "@/features/institucional/components/Faq";

export default function PaginaServicos() {
  const [marcados, setMarcados] = useState<string[]>([]);
  const alternar = (t: string) => setMarcados((l) => (l.includes(t) ? l.filter((x) => x !== t) : [...l, t]));
  return (
    <>
      <TopoPagina
        titulo="Serviços"
        texto="Suspensão é o centro da casa, mas o carro sai inteiro: mecânica em geral e solda para peça que pouca oficina encara. Toque num serviço para colocar na ordem de serviço."
      />
      <Servicos marcados={marcados} alternar={alternar} />
      <Orcamento marcados={marcados} alternar={alternar} />
      <Processo />
      <Faq titulo="Dúvidas comuns" />
    </>
  );
}
