import Image from "next/image";
import Link from "next/link";
import AbertoAgora from "@/components/ui/AbertoAgora";
import { enderecoCompleto, site, whatsappLink } from "@/config/site";

/** Na página inicial só entra o que já foi confirmado pela oficina (sem [[colchetes]]). */
const confirmado = (t: string) => !t.includes("[[");

const contarServicos = site.categorias.reduce((n, c) => n + c.itens.length, 0);

/* ---------- 1. O que a Bruta faz ---------- */
export function ResumoServicos() {
  return (
    <section id="o-que-fazemos" className="sec">
      <div className="wrap">
        <header className="sec__head">
          <h2>O que a Bruta faz</h2>
          <p className="muted">
            {contarServicos} serviços em {site.categorias.length} frentes. Suspensão é a especialidade; o carro sai
            inteiro com mecânica e solda na mesma oficina.
          </p>
        </header>
        <div className="ini-areas">
          {site.categorias.map((c) => (
            <article key={c.id} className="ini-area">
              <header>
                <small>{String(c.itens.length).padStart(2, "0")} serviços</small>
                <h3>{c.nome}</h3>
                <p>{c.resumo}</p>
              </header>
              <ul>
                {c.itens.map((i) => (
                  <li key={i.titulo}>
                    <Link href={`/servicos?busca=${encodeURIComponent(i.titulo)}`}>{i.titulo}</Link>
                  </li>
                ))}
              </ul>
              <Link className="seta" href={`/servicos?busca=${encodeURIComponent(c.nome)}`}>
                Detalhes de {c.nome.toLowerCase()} →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Como trabalhamos (regras do atendimento) ---------- */
const ETAPAS = [
  { t: "Contato", d: "Pelo WhatsApp ou pelo site. Mande fotos do carro e diga o que quer fazer." },
  { t: "Avaliação", d: "Com horário agendado. O carro é avaliado na oficina antes de qualquer valor." },
  { t: "Orçamento", d: "Valor, peças e prazo informados por escrito. Nada é trocado sem a sua aprovação." },
  { t: "Execução e entrega", d: "Montagem, regulagem e o carro entregue na altura combinada." },
];

export function ComoTrabalhamos() {
  const garantia = site.sobre.garantia.filter(confirmado);
  return (
    <section id="como-trabalhamos" className="sec sec--alt">
      <div className="wrap">
        <header className="sec__head">
          <h2>Como trabalhamos</h2>
          <p className="muted">
            Um processo único para todo serviço, do primeiro contato à entrega.{" "}
            <Link className="seta" href="/servicos#orcamento">
              Montar ordem de serviço →
            </Link>
          </p>
        </header>
        <ol className="passos ini-passos">
          {ETAPAS.map((p, i) => (
            <li key={p.t}>
              <small>Etapa {i + 1}</small>
              <b>{p.t}</b>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>

        <div className="ini-regras">
          <div className="ini-regra">
            <h3>Compromissos da oficina</h3>
            <ul>
              {garantia.map((g) => (
                <li key={g}>{g}</li>
              ))}
              <li>Mola e amortecedor dimensionados para a altura escolhida. Sem mola cortada.</li>
              <li>Suspensão, mecânica e solda feitas na mesma oficina, sem terceirizar.</li>
            </ul>
            <Link className="seta" href="/sobre#garantia">
              Garantia e marcas →
            </Link>
          </div>
          <div className="ini-regra ini-regra--destaque">
            <h3>Rebaixado dentro da lei</h3>
            <dl>
              <div>
                <dt>Norma</dt>
                <dd>Resolução Contran 916/2022</dd>
              </div>
              <div>
                <dt>Suspensões permitidas</dt>
                <dd>Fixa ou regulável (rosca ou ar)</dd>
              </div>
              <div>
                <dt>Peso do veículo</dt>
                <dd>Até 3.500 kg</dd>
              </div>
              <div>
                <dt>Altura mínima</dt>
                <dd>10 cm do solo ao ponto mais baixo</dd>
              </div>
              <div>
                <dt>Documentação</dt>
                <dd>CSV e alteração anotada no documento</dd>
              </div>
            </dl>
            <Link className="seta" href="/sobre#perguntas">
              Dúvidas frequentes →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Kits de suspensão ---------- */
export function DestaqueProdutos() {
  const kits = site.produtos.filter((p) => p.categoria === "kits");
  return (
    <section id="kits" className="sec">
      <div className="wrap">
        <header className="sec__head">
          <h2>Kits de suspensão</h2>
          <p className="muted">
            Peças vendidas com instalação na oficina. {site.produtos.length} produtos no catálogo, entre kits, peças,
            mecânica e itens feitos na Bruta.{" "}
            <Link className="seta" href="/produtos">
              Ver catálogo →
            </Link>
          </p>
        </header>
        <div className="ini-kits">
          {kits.map((p) => (
            <article key={p.nome} className="ini-kit">
              <h3>{p.nome.replace(/^Kit suspensão /i, "Suspensão ")}</h3>
              <p>{p.descricao}</p>
              <ul>
                {p.inclui.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <footer>
                <span className="ini-kit__preco">
                  {p.preco || "Sob consulta"}
                  <small>instalação inclusa no orçamento</small>
                </span>
                <Link className="btn btn--line btn--sm" href={`/produtos?busca=${encodeURIComponent(p.nome)}`}>
                  Detalhes
                </Link>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Projetos recentes ---------- */
export function ProjetosRecentes() {
  const lista = site.projetos.filter((p) => p.fotos.length).slice(0, 4);
  return (
    <section id="projetos-recentes" className="sec sec--black">
      <div className="wrap">
        <header className="sec__head">
          <h2>Projetos recentes</h2>
          <p className="muted">
            Carros que saíram da Bruta, com fotos reais da oficina.{" "}
            <Link className="seta" href="/projetos">
              Ver todos os {site.projetos.length} projetos →
            </Link>
          </p>
        </header>
        <ul className="ini-projetos">
          {lista.map((p) => (
            <li key={p.nome}>
              <Link href="/projetos" className="ini-projeto">
                <span className="ini-projeto__foto">
                  <Image src={p.fotos[0]} alt={p.nome} fill sizes="(max-width: 760px) 50vw, 25vw" />
                </span>
                <small>{p.tag}</small>
                <b>{p.nome}</b>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 5. A oficina e a comunidade ---------- */
export function OficinaEComunidade() {
  const evento = site.eventos.find((e) => !e.passado) ?? site.eventos[0];
  const numeros = site.sobre.numeros.filter((n) => confirmado(n.valor));
  return (
    <section id="a-bruta" className="sec">
      <div className="wrap ini-duplo">
        <article className="ini-cartao">
          <small>Sobre</small>
          <h3>{site.slogan}</h3>
          <p>{site.sobre.historia[0]}</p>
          {numeros.length > 0 && (
            <dl className="ini-numeros">
              {numeros.map((n) => (
                <div key={n.rotulo}>
                  <dt>{n.valor}</dt>
                  <dd>{n.rotulo}</dd>
                </div>
              ))}
            </dl>
          )}
          <Link className="seta" href="/sobre">
            Conheça a oficina →
          </Link>
        </article>

        {evento && (
          <article className="ini-cartao">
            <small>{evento.passado ? "Último evento" : "Próximo evento"}</small>
            <h3>{evento.nome}</h3>
            {(evento.dataExibicao || evento.ano) && (
              <p className="ini-cartao__meta">
                {evento.dataExibicao || evento.ano}
                {evento.local && ` · ${evento.local}`}
              </p>
            )}
            <p>{evento.descricao}</p>
            {evento.parceiros && <p className="ini-cartao__meta">Com {evento.parceiros}</p>}
            <Link className="seta" href="/eventos">
              Agenda de eventos →
            </Link>
          </article>
        )}
      </div>
    </section>
  );
}

/* ---------- 6. Atendimento ---------- */
export function Atendimento() {
  const c = site.contato;
  return (
    <section id="atendimento" className="sec sec--alt">
      <div className="wrap ini-atendimento">
        <div>
          <h2>Atendimento</h2>
          <p className="ini-atendimento__texto">
            Serviços com hora marcada. Agende a avaliação pelo site ou fale com a oficina pelo WhatsApp.
          </p>
          <div className="ini-atendimento__acoes">
            <Link className="btn" href="/contato#agendar">
              Agendar avaliação
            </Link>
            <a className="btn btn--line" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {c.telefoneExibicao}
            </a>
          </div>
        </div>
        <dl className="ini-ficha">
          <div>
            <dt>Agora</dt>
            <dd>
              <AbertoAgora />
            </dd>
          </div>
          <div>
            <dt>Horário</dt>
            <dd>
              <ul>
                {site.horarios.map((h) => (
                  <li key={h.dias}>
                    <span>{h.dias}</span>
                    <b>{h.horas}</b>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>Endereço</dt>
            <dd>
              {enderecoCompleto()}
              <br />
              <a className="seta" href={c.mapsLink} target="_blank" rel="noopener noreferrer">
                Como chegar →
              </a>
            </dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd>
              {c.instagram.map((u, i) => (
                <span key={u}>
                  {i > 0 && " · "}
                  <a href={`https://instagram.com/${u}`} target="_blank" rel="noopener noreferrer">
                    @{u}
                  </a>
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
