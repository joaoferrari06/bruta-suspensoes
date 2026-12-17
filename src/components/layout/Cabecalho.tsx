"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, whatsappLink, enderecoCompleto } from "@/config/site";
import { MENU } from "@/config/rotas";
import Logo from "@/components/ui/Logo";
import Busca from "@/features/busca/components/Busca";
import AbertoAgora from "@/components/ui/AbertoAgora";

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const atual = usePathname() || "/";
  const fechar = () => setAberto(false);

  return (
    <>
      <div className="faixa-topo">
        <div className="wrap">
          <span className="faixa-topo__esq">
            <AbertoAgora />
            <span className="faixa-topo__end">{enderecoCompleto()}</span>
          </span>
          <span className="faixa-topo__links">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {site.contato.telefoneExibicao}
            </a>
            {site.contato.instagram.map((u) => (
              <a
                key={u}
                className="faixa-topo__insta"
                href={`https://instagram.com/${u}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{u}
              </a>
            ))}
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap header__inner">
          <Link href="/" className="marca" onClick={fechar} aria-label={`${site.nome} — início`}>
            <Logo largura={200} prioridade />
          </Link>
          <div className="header__busca">
            <Busca />
          </div>
          <button className="menu-toggle" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
            {aberto ? "Fechar" : "Menu"}
          </button>
          <Link href="/contato#agendar" className="btn btn--sm header__cta" onClick={fechar}>
            Agendar avaliação
          </Link>
        </div>
        <nav className={`nav ${aberto ? "nav--open" : ""}`} aria-label="Páginas">
          <div className="wrap nav__inner">
            <div className="nav__busca">
              <Busca onEscolher={fechar} />
            </div>
            {MENU.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                onClick={fechar}
                className={atual === r.href ? "on" : ""}
                aria-current={atual === r.href ? "page" : undefined}
              >
                {r.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
