"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/config/site";

type Item = { titulo: string; tipo: string; detalhe: string; href: string };

const sem = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function indice(): Item[] {
  const itens: Item[] = [];
  for (const c of site.categorias)
    for (const s of c.itens)
      itens.push({
        titulo: s.titulo,
        tipo: "Serviço",
        detalhe: s.descricao,
        href: `/servicos?busca=${encodeURIComponent(s.titulo)}`,
      });
  for (const p of site.produtos)
    itens.push({
      titulo: p.nome,
      tipo: "Produto",
      detalhe: p.descricao,
      href: `/produtos?busca=${encodeURIComponent(p.nome)}`,
    });
  for (const p of site.projetos)
    itens.push({ titulo: p.nome, tipo: "Projeto", detalhe: `${p.tag} · ${p.descricao}`, href: "/projetos" });
  for (const t of site.trabalhos)
    itens.push({ titulo: t.titulo, tipo: "Oficina", detalhe: t.descricao ?? t.categoria, href: "/projetos#oficina" });
  for (const e of site.eventos) itens.push({ titulo: e.nome, tipo: "Evento", detalhe: e.descricao, href: "/eventos" });
  itens.push({
    titulo: "Endereço e horário",
    tipo: "Página",
    detalhe: "Como chegar na Bruta, em Palhoça",
    href: "/contato",
  });
  itens.push({
    titulo: "Ordem de serviço",
    tipo: "Página",
    detalhe: "Monte o pedido de orçamento",
    href: "/servicos#orcamento",
  });
  return itens;
}

export default function Busca({ onEscolher }: { onEscolher?: () => void }) {
  const [q, setQ] = useState("");
  const [aberta, setAberta] = useState(false);
  const [ativo, setAtivo] = useState(0);
  const caixa = useRef<HTMLDivElement>(null);
  const todos = useMemo(() => indice(), []);

  const termos = sem(q).split(/\s+/).filter(Boolean);
  const res = termos.length
    ? todos
        .filter((i) => {
          const alvo = sem(`${i.titulo} ${i.tipo} ${i.detalhe}`);
          return termos.every((t) => alvo.includes(t));
        })
        .slice(0, 8)
    : [];

  useEffect(() => {
    const fora = (e: MouseEvent) => {
      if (caixa.current && !caixa.current.contains(e.target as Node)) setAberta(false);
    };
    document.addEventListener("mousedown", fora);
    return () => document.removeEventListener("mousedown", fora);
  }, []);

  const escolher = () => {
    setAberta(false);
    setQ("");
    onEscolher?.();
  };

  return (
    <div className="busca" ref={caixa}>
      <label className="busca__campo">
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M13 13l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={q}
          placeholder="Buscar: embreagem, Saveiro, ar…"
          aria-label="Buscar no site"
          onFocus={() => setAberta(true)}
          onChange={(e) => {
            setQ(e.target.value);
            setAtivo(0);
            setAberta(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setAtivo((a) => Math.min(a + 1, res.length - 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setAtivo((a) => Math.max(a - 1, 0));
            }
            if (e.key === "Escape") setAberta(false);
            if (e.key === "Enter" && res[ativo]) {
              e.preventDefault();
              (document.getElementById(`busca-res-${ativo}`) as HTMLAnchorElement | null)?.click();
            }
          }}
        />
      </label>
      {aberta && q.trim() !== "" && (
        <div className="busca__res" role="listbox">
          {res.length === 0 ? (
            <p className="busca__vazio">Nada encontrado para “{q}”. Tente outro termo ou chame no WhatsApp.</p>
          ) : (
            res.map((r, i) => (
              <Link
                key={`${r.tipo}-${r.titulo}`}
                id={`busca-res-${i}`}
                href={r.href}
                className={`busca__item ${i === ativo ? "on" : ""}`}
                onMouseEnter={() => setAtivo(i)}
                onClick={escolher}
              >
                <small>{r.tipo}</small>
                <b>{r.titulo}</b>
                <span>{r.detalhe}</span>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
