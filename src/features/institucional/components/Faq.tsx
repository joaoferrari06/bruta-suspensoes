"use client";

import { useState } from "react";
import { site } from "@/config/site";
import Texto from "@/components/ui/Texto";

export default function Faq({ titulo = "Perguntas frequentes" }: { titulo?: string }) {
  const [aberta, setAberta] = useState<number | null>(0);
  return (
    <section id="perguntas" className="sec">
      <div className="wrap faq">
        <h2>{titulo}</h2>
        <div className="faq__lista">
          {site.faq.map((f, i) => {
            const on = aberta === i;
            return (
              <div key={f.p} className={`faq__item ${on ? "on" : ""}`}>
                <button aria-expanded={on} onClick={() => setAberta(on ? null : i)}>
                  <b>{f.p}</b>
                  <span aria-hidden="true">{on ? "−" : "+"}</span>
                </button>
                {on && (
                  <p>
                    <Texto>{f.r}</Texto>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
