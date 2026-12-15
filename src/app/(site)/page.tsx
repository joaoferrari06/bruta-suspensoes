import PaginaInicio from "@/features/inicio/components/PaginaInicio";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata = metadadosDaPagina("/");

export default function Page() {
  return <PaginaInicio />;
}
