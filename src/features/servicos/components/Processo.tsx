const PASSOS = [
  { t: "Chama no WhatsApp", d: "Conta o carro e o que você quer. Pode mandar foto, vídeo ou o acerto montado no simulador." },
  { t: "Avaliação", d: "Agende pelo site e traga o carro: olhamos de perto o estado da suspensão e o que dá para fazer na altura que você quer." },
  { t: "Orçamento", d: "Você recebe o valor e o que vai ser feito antes de qualquer peça sair do lugar." },
  { t: "Serviço e acerto", d: "Montagem, regulagem e o carro entregue na altura combinada." },
];

export default function Processo() {
  return (
    <section className="sec" id="como-funciona">
      <div className="wrap">
        <header className="sec__head">
          <h2>Como funciona</h2>
          <p className="muted">Do primeiro contato ao carro na altura certa.</p>
        </header>
        <ol className="passos">
          {PASSOS.map((p) => (
            <li key={p.t}>
              <b>{p.t}</b>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
