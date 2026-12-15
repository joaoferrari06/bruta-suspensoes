import TopoPagina from "@/components/layout/TopoPagina";
import Projetos from "@/features/projetos/components/Projetos";
import Galeria from "@/features/projetos/components/Galeria";

export default function PaginaProjetos() {
  return (
    <>
      <TopoPagina titulo="Projetos" texto="Os carros que saíram da Fábrica de Sonhos e o dia a dia da oficina." />
      <Projetos />
      <Galeria />
    </>
  );
}
