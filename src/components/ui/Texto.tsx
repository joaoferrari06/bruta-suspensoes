/** Mostra texto; trechos entre [[colchetes duplos]] aparecem marcados como "a confirmar". */
export default function Texto({ children }: { children: string }) {
  const partes = children.split(/(\[\[.+?\]\])/g);
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith("[[") ? (
          <mark key={i} className="pendente" title="A confirmar com a Bruta">
            {p.slice(2, -2)}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}
