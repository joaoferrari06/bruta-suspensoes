"use client";

import { useEffect, useState } from "react";
import { situacao } from "@/lib/horario";

export default function AbertoAgora({ className = "" }: { className?: string }) {
  const [s, setS] = useState<ReturnType<typeof situacao> | null>(null);
  useEffect(() => {
    setS(situacao());
    const t = setInterval(() => setS(situacao()), 60_000);
    return () => clearInterval(t);
  }, []);
  if (!s) return null;
  return (
    <span className={`aberto ${s.aberto ? "aberto--sim" : ""} ${className}`}>
      <i aria-hidden="true" />
      {s.texto}
    </span>
  );
}
