import Link from "next/link";
import { site, whatsappLink, enderecoCompleto } from "@/config/site";
import { MENU } from "@/config/rotas";
import Logo from "@/components/ui/Logo";

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap">
        <div className="rodape__grade">
          <div className="rodape__marca">
            <Logo largura={360} />
          </div>
          <nav className="rodape__col" aria-label="Páginas do site">
            <b>Páginas</b>
            {MENU.map((r) => (
              <Link key={r.href} href={r.href}>
                {r.label}
              </Link>
            ))}
          </nav>
          <div className="rodape__col">
            <b>Fale com a Bruta</b>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {site.contato.telefoneExibicao}
            </a>
            {site.contato.instagram.map((u) => (
              <a key={u} href={`https://instagram.com/${u}`} target="_blank" rel="noopener noreferrer">
                @{u}
              </a>
            ))}
            <span>{enderecoCompleto()}</span>
          </div>
        </div>
        <div className="rodape__linha">
          <span>
            © {new Date().getFullYear()} {site.nome} · {site.endereco.cidade}/{site.endereco.estado}
          </span>
          <span>
            {site.slogan} · <Link href="/privacidade">Privacidade</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
