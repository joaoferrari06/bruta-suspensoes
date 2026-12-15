import PaginaServicos from "@/features/servicos/components/PaginaServicos";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata = metadadosDaPagina("/servicos");

export default function Page() {
  return <PaginaServicos />;
}
