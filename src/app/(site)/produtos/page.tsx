import PaginaProdutos from "@/features/produtos/components/PaginaProdutos";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata = metadadosDaPagina("/produtos");

export default function Page() {
  return <PaginaProdutos />;
}
