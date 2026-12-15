import BotaoWhatsApp from "@/components/layout/BotaoWhatsApp";
import Cabecalho from "@/components/layout/Cabecalho";
import Rodape from "@/components/layout/Rodape";

/** Moldura das páginas públicas. O /admin usa um layout próprio. */
export default function LayoutSite({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">{children}</main>
      <Rodape />
      <BotaoWhatsApp />
    </>
  );
}
