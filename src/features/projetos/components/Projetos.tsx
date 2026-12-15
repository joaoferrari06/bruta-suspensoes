"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site, whatsappLink } from "@/config/site";

const TEMPO = 4500; // ms por foto no modo story

export default function Projetos() {
  const lista = site.projetos;
  const [aberto, setAberto] = useState<number | null>(null);
  const [foto, setFoto] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [progresso, setProgresso] = useState(0);
  const inicio = useRef(0);
  const acumulado = useRef(0);
  const trilho = useRef<HTMLDivElement>(null);

  const proj = aberto === null ? null : lista[aberto];

  const fechar = useCallback(() => {
    setAberto(null);
    setFoto(0);
    setProgresso(0);
  }, []);

  const avancar = useCallback(() => {
    if (aberto === null) return;
    acumulado.current = 0;
    setProgresso(0);
    if (foto < lista[aberto].fotos.length - 1) setFoto(foto + 1);
    else if (aberto < lista.length - 1) {
      setAberto(aberto + 1);
      setFoto(0);
    } else fechar();
  }, [aberto, foto, lista, fechar]);

  const voltar = useCallback(() => {
    if (aberto === null) return;
    acumulado.current = 0;
    setProgresso(0);
    if (foto > 0) setFoto(foto - 1);
    else if (aberto > 0) {
      setAberto(aberto - 1);
      setFoto(lista[aberto - 1].fotos.length - 1);
    }
  }, [aberto, foto, lista]);

  // relógio do story
  useEffect(() => {
    if (aberto === null || pausado) return;
    inicio.current = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = (acumulado.current + t - inicio.current) / TEMPO;
      if (p >= 1) {
        avancar();
        return;
      }
      setProgresso(p);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      acumulado.current += performance.now() - inicio.current;
    };
  }, [aberto, foto, pausado, avancar]);

  // teclado
  useEffect(() => {
    if (aberto === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") avancar();
      if (e.key === "ArrowLeft") voltar();
      if (e.key === " ") {
        e.preventDefault();
        setPausado((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberto, avancar, voltar, fechar]);

  const abrir = (i: number) => {
    acumulado.current = 0;
    setProgresso(0);
    setFoto(0);
    setPausado(false);
    setAberto(i);
  };

  const rolar = (dir: number) => {
    const t = trilho.current;
    if (!t) return;
    t.scrollBy({ left: dir * t.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="projetos" className="sec sec--alt">
      <div className="wrap">
        <header className="sec__head">
          <h2>Saiu da Bruta</h2>
          <p className="muted">Carros que passaram pela oficina. Toque num projeto para ver as fotos.</p>
        </header>

        <div className="projetos__trilho" ref={trilho}>
          {lista.map((p, i) => (
            <button key={p.nome} className="projeto" onClick={() => abrir(i)} aria-label={`Ver projeto ${p.nome}`}>
              <span className="projeto__foto" style={{ display: "block" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.fotos[0]} alt="" loading="lazy" />
                {p.fotos.length > 1 && <span className="projeto__qtd">{p.fotos.length} fotos</span>}
              </span>
              <span className="projeto__legenda">
                <b>{p.nome}</b>
                <span>
                  {p.tag}
                  {p.credito ? ` · ${p.credito}` : ""}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className="projetos__setas">
          <button onClick={() => rolar(-1)} aria-label="Projetos anteriores">
            ←
          </button>
          <button onClick={() => rolar(1)} aria-label="Próximos projetos">
            →
          </button>
        </div>
      </div>

      {proj && (
        <div className="story" role="dialog" aria-modal="true" aria-label={proj.nome} onClick={fechar}>
          <div className="story__caixa" onClick={(e) => e.stopPropagation()}>
            <div className="story__barras">
              {proj.fotos.map((_, i) => (
                <span key={i}>
                  <i style={{ width: `${i < foto ? 100 : i === foto ? progresso * 100 : 0}%` }} />
                </span>
              ))}
            </div>
            <div className="story__topo">
              <div>
                <b>{proj.nome}</b>
                <small>{proj.tag}</small>
              </div>
              <button onClick={() => setPausado((p) => !p)} aria-label={pausado ? "Continuar" : "Pausar"}>
                {pausado ? "▶" : "❚❚"}
              </button>
              <button onClick={fechar} aria-label="Fechar">
                ×
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={proj.fotos[foto]} src={proj.fotos[foto]} alt={`${proj.nome} — foto ${foto + 1}`} className="story__foto" />
            <button className="story__zona story__zona--esq" onClick={voltar} aria-label="Foto anterior" />
            <button className="story__zona story__zona--dir" onClick={avancar} aria-label="Próxima foto" />
            <div className="story__base">
              <p>{proj.descricao}</p>
              {proj.credito && <small>{proj.credito}</small>}
              <a
                className="btn btn--primary btn--sm"
                href={whatsappLink(`Olá, Bruta! Vi o projeto "${proj.nome}" no site e quero algo parecido no meu carro.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Quero um projeto assim
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
