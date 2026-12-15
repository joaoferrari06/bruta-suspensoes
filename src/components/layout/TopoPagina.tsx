import Link from "next/link";

export default function TopoPagina({
  titulo,
  texto,
  id,
  compacto = false,
}: {
  titulo: string;
  texto: string;
  id?: string;
  compacto?: boolean;
}) {
  return (
    <section className={`pagina-topo ${compacto ? "pagina-topo--compacta" : ""}`} id={id}>
      <div className="wrap">
        <p className="pagina-topo__trilha">
          <Link href="/">Início</Link> <span aria-hidden="true">/</span> {titulo}
        </p>
        <h1>{titulo}</h1>
        <p className="pagina-topo__texto">{texto}</p>
      </div>
    </section>
  );
}
