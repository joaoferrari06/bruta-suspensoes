"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { useParametroUrl } from "@/hooks/useNavegador";

const sem = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

type Props = { marcados: string[]; alternar: (t: string) => void };

export default function Servicos({ marcados, alternar }: Props) {
  // abre já filtrado quando vem da busca do topo (?busca=Embreagem); `null` = ainda não digitou nada
  const busca = useParametroUrl("busca");
  const [digitado, setQ] = useState<string | null>(null);
  const q = digitado ?? busca ?? "";
  const [cat, setCat] = useState("todas");
  const [abertos, setAbertos] = useState<string[]>([]);
  const alternarGrupo = (id: string) => setAbertos((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  const termos = sem(q).split(/\s+/).filter(Boolean);
  const grupos = site.categorias
    .filter((c) => cat === "todas" || c.id === cat)
    .map((c) => ({
      ...c,
      itens: c.itens.filter((i) => termos.every((t) => sem(`${i.titulo} ${i.descricao} ${c.nome}`).includes(t))),
    }))
    .filter((c) => c.itens.length);
  const total = grupos.reduce((n, c) => n + c.itens.length, 0);
  const todos = site.categorias.reduce((n, c) => n + c.itens.length, 0);

  return (
    <section id="servicos" className="sec sec--colado">
      <div className="wrap">
        <div className="filtro-servicos">
          <label className="filtro-servicos__campo">
            <span>Procurar serviço</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ex.: amortecedor, solda, embreagem"
            />
          </label>
          <div className="filtros" role="tablist" aria-label="Categorias de serviço">
            {[{ id: "todas", nome: "Todas" }, ...site.categorias].map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                className={cat === c.id ? "on" : ""}
                onClick={() => setCat(c.id)}
              >
                {c.nome}
                <span>
                  {c.id === "todas" ? todos : site.categorias.find((x) => x.id === c.id)!.itens.length}
                </span>
              </button>
            ))}
          </div>
          <p className="filtro-servicos__conta" aria-live="polite">
            {total} {total === 1 ? "serviço" : "serviços"}
            {marcados.length > 0 && (
              <>
                {" · "}
                <a href="#orcamento" className="seta">
                  {marcados.length} na ordem de serviço →
                </a>
              </>
            )}
          </p>
        </div>

        {total === 0 ? (
          <div className="vazio">
            <b>Não achamos “{q}” na lista.</b>
            <p className="muted">A Bruta faz mais coisa do que cabe aqui. Descreva o serviço na ordem de serviço abaixo.</p>
            <button
              className="btn btn--line btn--sm"
              onClick={() => {
                setQ("");
                setCat("todas");
              }}
            >
              Limpar filtro
            </button>
          </div>
        ) : (
          <div className="sanfona">
            {grupos.map((c) => {
              // com busca ou categoria escolhida, o grupo já abre sozinho
              const aberto = termos.length > 0 || cat !== "todas" || abertos.includes(c.id);
              const naOrdem = c.itens.filter((i) => marcados.includes(i.titulo)).length;
              return (
                <div key={c.id} className={`sanfona__grupo ${aberto ? "on" : ""}`}>
                  <button
                    className="sanfona__cab"
                    aria-expanded={aberto}
                    aria-controls={`grupo-${c.id}`}
                    onClick={() => alternarGrupo(c.id)}
                  >
                    <b>{c.nome}</b>
                    <span className="sanfona__info">
                      {c.itens.length} {c.itens.length === 1 ? "serviço" : "serviços"}
                      {naOrdem > 0 && <em>{naOrdem} na ordem</em>}
                    </span>
                    <i aria-hidden="true">{aberto ? "−" : "+"}</i>
                  </button>
                  {!aberto && <p className="sanfona__resumo">{c.resumo}</p>}
                  {aberto && (
                    <div id={`grupo-${c.id}`} className="sanfona__corpo">
                      {c.itens.map((i) => {
                        const on = marcados.includes(i.titulo);
                        return (
                          <button
                            key={i.titulo}
                            className={`linha ${on ? "linha--on" : ""}`}
                            onClick={() => alternar(i.titulo)}
                            aria-pressed={on}
                          >
                            <b>{i.titulo}</b>
                            <span>{i.descricao}</span>
                            <i>{on ? "Na ordem ✓" : "Orçar +"}</i>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
