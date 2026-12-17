"use client";

import { useAgora } from "@/hooks/useNavegador";
import { situacao } from "@/lib/horario";

export default function AbertoAgora({ className = "" }: { className?: string }) {
  const agora = useAgora(60_000);
  if (agora === null) return null;
  const s = situacao(new Date(agora));
  return (
    <span className={`aberto ${s.aberto ? "aberto--sim" : ""} ${className}`}>
      <i aria-hidden="true" />
      {s.texto}
    </span>
  );
}
