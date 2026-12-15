import PaginaProjetos from "@/features/projetos/components/PaginaProjetos";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata = metadadosDaPagina("/projetos");

export default function Page() {
  return <PaginaProjetos />;
}
