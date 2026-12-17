import TopoPagina from "@/components/layout/TopoPagina";
import Texto from "@/components/ui/Texto";
import { enderecoCompleto, site, whatsappLink } from "@/config/site";

const ATUALIZADA_EM = "15 de dezembro de 2026";

/* Rascunho em linguagem simples. Os trechos [[entre colchetes]] precisam ser
   confirmados pela oficina antes de o site ir ao ar. */
export default function PaginaPrivacidade() {
  return (
    <>
      <TopoPagina
        titulo="Política de privacidade"
        texto="Como a Bruta trata os dados de quem usa o site, de acordo com a LGPD (Lei 13.709/2018)."
      />
      <section className="sec sec--colado">
        <div className="wrap">
          <div className="texto-longo">
            <p className="muted">Atualizada em {ATUALIZADA_EM}.</p>

            <h2>Quem cuida dos seus dados</h2>
            <p>
              <Texto>{`${site.nome}, CNPJ [[CNPJ da oficina]], com endereço em ${enderecoCompleto()}. É a responsável (controladora) pelos dados tratados neste site.`}</Texto>
            </p>

            <h2>O que o site coleta</h2>
            <ul>
              <li>
                <b>Orçamento, consulta de preço e agendamento:</b> o que você preenche (nome, carro, serviço, data) não
                fica guardado no site. Ao tocar no botão, a mensagem abre no seu WhatsApp e só é enviada se você mandar.
              </li>
              <li>
                <b>Estatísticas de acesso:</b> contamos visitas e medimos a velocidade das páginas com a Vercel
                Analytics, de forma agregada e sem cookies. Não identificamos quem é você.
              </li>
              <li>
                <b>Mapa:</b> o mapa do Google só carrega se você tocar em “Mostrar mapa aqui”. A partir daí, o Google
                recebe o seu acesso, conforme a política de privacidade dele.
              </li>
            </ul>

            <h2>Para que usamos</h2>
            <p>
              Para responder seu orçamento, marcar a avaliação do carro e melhorar o site. Não vendemos nem repassamos
              seus dados para propaganda.
            </p>

            <h2>Com quem compartilhamos</h2>
            <p>
              Só com os serviços necessários para o site funcionar: a hospedagem (Vercel), o WhatsApp (Meta), quando
              você decide mandar a mensagem, e o Google Maps, se você abrir o mapa.
            </p>

            <h2>Seus direitos</h2>
            <p>
              Você pode pedir para saber quais dados temos, corrigir, apagar ou deixar de receber mensagens a qualquer
              momento (art. 18 da LGPD). Basta falar com a gente:
            </p>
            <p>
              <a
                className="seta"
                href={whatsappLink("Olá, Bruta! Quero falar sobre os meus dados (LGPD).")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {site.contato.telefoneExibicao} →
              </a>
            </p>

            <h2>Cookies</h2>
            <p>O site não usa cookies de propaganda nem de rastreamento.</p>
          </div>
        </div>
      </section>
    </>
  );
}
