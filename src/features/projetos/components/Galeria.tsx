"use client";

import { useEffect, useState } from "react";
import { site, enderecoCompleto, type Trabalho } from "@/config/site";

const ehVideo = (src: string) => /\.(mp4|webm)$/i.test(src);

function Midia({ t, grande = false }: { t: Trabalho; grande?: boolean }) {
  if (!t.src) return <div className="trab__vazio" aria-hidden="true" />;
  if (ehVideo(t.src))
    return <video src={t.src} muted loop playsInline autoPlay={!grande} controls={grande} className="trab__midia" />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={t.src} alt={t.titulo} loading="lazy" className="trab__midia" />;
}

export default function Galeria() {
  const todos = site.trabalhos;
  const categorias = Array.from(new Set(todos.map((t) => t.categoria)));
  const [filtro, setFiltro] = useState("Todos");
  const [aberto, setAberto] = useState<number | null>(null);

  const lista = filtro === "Todos" ? todos : todos.filter((t) => t.categoria === filtro);
  const atual = aberto === null ? null : lista[aberto];
  const qtd = (c: string) => (c === "Todos" ? todos.length : todos.filter((t) => t.categoria === c).length);

  useEffect(() => {
    if (aberto === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(null);
      if (e.key === "ArrowRight") setAberto((i) => (i === null ? i : (i + 1) % lista.length));
      if (e.key === "ArrowLeft") setAberto((i) => (i === null ? i : (i - 1 + lista.length) % lista.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberto, lista.length]);

  return (
    <section id="oficina" className="sec">
      <div className="wrap">
        <header className="sec__head">
          <h2>Por dentro da oficina</h2>
          <p className="muted">Amortecedor trocado, motor aberto, câmbio na bancada. O dia a dia de quem faz o serviço.</p>
        </header>

        <div className="filtros" role="tablist" aria-label="Filtrar fotos da oficina">
          {["Todos", ...categorias].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filtro === c}
              className={filtro === c ? "on" : ""}
              onClick={() => {
                setFiltro(c);
                setAberto(null);
              }}
            >
              {c}
              <span>{qtd(c)}</span>
            </button>
          ))}
        </div>

        <div className="galeria">
          {lista.map((t, i) => (
            <button key={t.titulo} className="trab" onClick={() => setAberto(i)} aria-label={`Ampliar ${t.titulo}`}>
              <span className="trab__foto">
                <Midia t={t} />
              </span>
              <span className="trab__texto">
                <small>{t.categoria}</small>
                <b>{t.titulo}</b>
                {t.descricao && <span>{t.descricao}</span>}
              </span>
            </button>
          ))}
        </div>

        <figure className="fachada">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.fachada.src} alt={site.fachada.legenda} loading="lazy" />
          <figcaption>
            <b>{site.fachada.legenda}</b>
            <span>{enderecoCompleto()}</span>
          </figcaption>
        </figure>

        <div className="insta">
          {site.contato.instagram.map((u) => (
            <a key={u} className="seta" href={`https://instagram.com/${u}`} target="_blank" rel="noopener noreferrer">
              Mais no @{u} →
            </a>
          ))}
        </div>
      </div>

      {atual && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={atual.titulo} onClick={() => setAberto(null)}>
          <div className="lightbox__caixa" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__midia">
              <Midia t={atual} grande />
            </div>
            <div className="lightbox__rodape">
              <div>
                <small>{atual.categoria}</small>
                <b>{atual.titulo}</b>
              </div>
              <div className="lightbox__nav">
                <button onClick={() => setAberto((aberto! - 1 + lista.length) % lista.length)} aria-label="Anterior">
                  ←
                </button>
                <span>
                  {aberto! + 1}/{lista.length}
                </span>
                <button onClick={() => setAberto((aberto! + 1) % lista.length)} aria-label="Próxima">
                  →
                </button>
                <button onClick={() => setAberto(null)} aria-label="Fechar">
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
