"use client";

import { useEffect } from "react";
import { registrarErro } from "@/lib/monitoramento";

/** Mostrado se alguma página quebrar; o erro vai para o monitoramento. */
export default function ErroPagina({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    registrarErro(error);
  }, [error]);

  return (
    <section className="sec">
      <div className="wrap estado">
        <p className="estado__codigo">Ops</p>
        <h1>Algo deu errado nesta página</h1>
        <p className="muted">Tente de novo. Se continuar, chame a gente no WhatsApp.</p>
        <button className="btn" type="button" onClick={reset}>
          Tentar de novo
        </button>
      </div>
    </section>
  );
}
