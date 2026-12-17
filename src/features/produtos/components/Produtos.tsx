"use client";

import { useState } from "react";
import { site, whatsappLink, type Produto } from "@/config/site";
import { useParametroUrl } from "@/hooks/useNavegador";

const sem = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const nomeCategoria = (id: string) => site.categoriasProdutos.find((c) => c.id === id)?.nome ?? id;

/** Desenho no lugar da foto, enquanto a oficina não manda uma foto real do produto. */
function Desenho({ categoria }: { categoria: string }) {
  return (
    <svg viewBox="0 0 120 90" className="prod__desenho" aria-hidden="true">
      {categoria === "mecanica" ? (
        <g fill="none" stroke="currentColor" strokeWidth="3">
          <circle cx="60" cy="45" r="26" />
          <circle cx="60" cy="45" r="9" />
          {Array.from({ length: 6 }, (_, i) => {
            const a = (i * Math.PI) / 3;
            // arredondado: servidor e navegador podem divergir na última casa do seno
            const cx = (60 + Math.cos(a) * 17).toFixed(1);
            const cy = (45 + Math.sin(a) * 17).toFixed(1);
            return <circle key={i} cx={cx} cy={cy} r="3" />;
          })}
        </g>
      ) : (
        <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
          <path d="M60 8 V22" />
          <rect x="52" y="22" width="16" height="12" rx="2" />
          <path d="M44 38 h32 M46 44 l28 6 M46 52 l28 6 M46 60 l28 6 M44 72 h32" />
          <rect x="54" y="72" width="12" height="12" rx="2" />
        </g>
      )}
    </svg>
  );
}

type Props = { lista: string[]; alternar: (nome: string) => void };

export default function Produtos({ lista, alternar }: Props) {
  const busca = useParametroUrl("busca");
  const [digitado, setQ] = useState<string | null>(null);
  const q = digitado ?? busca ?? "";
  const [cat, setCat] = useState("todos");

  const termos = sem(q).split(/\s+/).filter(Boolean);
  const casa = (p: Produto) =>
    termos.every((t) =>
      sem(`${p.nome} ${p.descricao} ${p.inclui.join(" ")} ${nomeCategoria(p.categoria)}`).includes(t),
    );
  const visiveis = site.produtos.filter((p) => (cat === "todos" || p.categoria === cat) && casa(p));
  const qtd = (id: string) => site.produtos.filter((p) => id === "todos" || p.categoria === id).length;

  return (
    <section id="produtos" className="sec sec--colado">
      <div className="wrap">
        <div className="filtro-servicos">
          <label className="filtro-servicos__campo">
            <span>Procurar produto</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ex.: rosca, amortecedor, embreagem"
            />
          </label>
          <div className="filtros" role="tablist" aria-label="Categorias de produto">
            {[{ id: "todos", nome: "Todos" }, ...site.categoriasProdutos].map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                className={cat === c.id ? "on" : ""}
                onClick={() => setCat(c.id)}
              >
                {c.nome}
                <span>{qtd(c.id)}</span>
              </button>
            ))}
          </div>
          <p className="filtro-servicos__conta" aria-live="polite">
            {visiveis.length} {visiveis.length === 1 ? "produto" : "produtos"}
            {lista.length > 0 && (
              <>
                {" · "}
                <a href="#consulta" className="seta">
                  {lista.length} na consulta →
                </a>
              </>
            )}
          </p>
        </div>

        {visiveis.length === 0 ? (
          <div className="vazio">
            <b>Não achamos “{q}” na vitrine.</b>
            <p className="muted">A Bruta consegue muita peça por encomenda. Pergunte direto no WhatsApp.</p>
            <span style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              <button
                className="btn btn--line btn--sm"
                onClick={() => {
                  setQ("");
                  setCat("todos");
                }}
              >
                Limpar filtro
              </button>
              <a
                className="btn btn--sm"
                href={whatsappLink(`Olá, Bruta! Vocês têm ${q}?`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Perguntar no WhatsApp
              </a>
            </span>
          </div>
        ) : (
          <div className="prods">
            {visiveis.map((p) => {
              const on = lista.includes(p.nome);
              return (
                <article key={p.nome} className={`prod ${on ? "prod--on" : ""}`}>
                  <div className="prod__foto">
                    {p.foto ? <img src={p.foto} alt={p.nome} loading="lazy" /> : <Desenho categoria={p.categoria} />}
                    {p.feitoNaBruta && <span className="prod__selo">Feito na Bruta</span>}
                  </div>
                  <div className="prod__corpo">
                    <small>{nomeCategoria(p.categoria)}</small>
                    <h3>{p.nome}</h3>
                    <p>{p.descricao}</p>
                    <ul>
                      {p.inclui.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="prod__rodape">
                    <span className="prod__preco">
                      {p.preco || "Preço sob consulta"}
                      <small>com instalação na oficina</small>
                    </span>
                    <button
                      className={`btn btn--sm ${on ? "btn--line" : ""}`}
                      aria-pressed={on}
                      onClick={() => alternar(p.nome)}
                    >
                      {on ? "Na consulta ✓" : "Consultar +"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
