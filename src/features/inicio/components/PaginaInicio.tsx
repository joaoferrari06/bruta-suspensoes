import Link from "next/link";
import Abertura from "@/features/inicio/components/Abertura";
import { Simulador } from "@/features/simulador";

export default function PaginaInicio() {
  return (
    <>
      <Abertura />
      <section id="simulador" className="sec sec--black">
        <div className="wrap">
          <header className="sec__head">
            <h2>Monte o seu antes de vir</h2>
            <p className="muted">
              Escolha o carro e a suspensão e veja na hora até onde ele desce.{" "}
              <Link className="seta" href="/simulador">
                Simulador completo, com pneu, cor e caixa de roda →
              </Link>
            </p>
          </header>
          <Simulador compacto />
        </div>
      </section>
    </>
  );
}
