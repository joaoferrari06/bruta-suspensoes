"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { whatsappLink } from "@/config/site";
import { CARROS, PADRAO, TIPOS, type Tipo } from "../data/carros";
import { ARCOS, CORES, LARGURAS, PERFIS, RODAS } from "../data/opcoes";
import { SEDA_TRACADO } from "../data/sedaTracado";
import { desenhar, type Desenho } from "../lib/carroceria";
import {
  ACHATAR,
  ARCO_MEIO,
  CHAO,
  MODOS,
  SOLEIRA,
  borda,
  calcularAcerto,
  folgaFabrica,
  furo,
  medidaPneu,
  metros,
  metrosDeMm,
  type Modo,
} from "../lib/geometria";
import { Roda } from "./Roda";

const f1 = (n: number) => Math.round(n * 10) / 10;

export default function Simulador({ compacto = false }: { compacto?: boolean }) {
  const [tipo, setTipo] = useState<Tipo>("seda");
  const [carroId, setCarroId] = useState(PADRAO.seda);
  const [modo, setModo] = useState<Modo>("fixa");
  const [altura, setAltura] = useState(0);
  const [arRodando, setArRodando] = useState(false);
  const [aro, setAro] = useState(18);
  const [largura, setLargura] = useState(215);
  const [perfil, setPerfil] = useState(40);
  const carro = CARROS.find((c) => c.id === carroId)!;
  const escolher = (id: string) => {
    const c = CARROS.find((x) => x.id === id)!;
    setCarroId(id);
    setTipo(c.tipo);
    // ao trocar de carro, volta para o pneu de série
    setLargura(c.pneu[0]);
    setPerfil(c.pneu[1]);
    setAro(c.pneu[2]);
    setAltura(folgaFabrica(c) - 12); // começa uns 7 cm mais baixo que o original
  };
  const [roda, setRoda] = useState(RODAS[0]);
  const [cor, setCor] = useState(CORES[0]);
  const [trabalhada, setTrabalhada] = useState(true);
  const e = 0; // o para-lama por fora não muda

  const md: Desenho = useMemo(() => (carro.tracado ? SEDA_TRACADO : desenhar(carro)), [carro]);
  const pneu = { largura, perfil, aro };
  const {
    modo: m,
    faixa,
    gapPedido,
    noLimite,
    limitadoPeloChao,
    diametro,
    sliderMin,
    dentroCm,
    entrando,
    r,
    rAro,
    cy,
    corpoY,
    cm,
    alturaPx,
    rotulo,
  } = calcularAcerto({ carro, desenho: md, modo, altura, arRodando, pneu, trabalhada });
  const medida = medidaPneu(pneu);
  const soleiraY = corpoY + SOLEIRA;
  const ficha = `${carro.nome} (${carro.anos}) · ${metrosDeMm(carro.comprimento)} m de comprimento · ${metrosDeMm(carro.entreEixos)} m entre-eixos · ${metros(alturaPx)} m de altura${modo === "original" ? "" : " rebaixado"}`;
  // enquadramento: carros maiores ficam menores na tela, como na vida real
  const larguraVista = Math.max(800, md.fim - md.inicio + 70);
  const alturaVista = (larguraVista * 296) / 800;
  const vista = `${f1(400 - larguraVista / 2)} ${f1(CHAO + 26 - alturaVista)} ${f1(larguraVista)} ${f1(alturaVista)}`;

  const mensagem = [
    "Olá, Bruta! Montei meu acerto no simulador do site:",
    `Carro: ${carro.nome} (${carro.anos}), cor ${cor.nome.toLowerCase()}`,
    `Suspensão: ${m.nome}`,
    modo === "ar" ? "Quero o kit a ar completo" : `Vão livre: ~${cm} cm (${rotulo}${entrando ? ", roda entrando no para-lama" : ""})`,
    `Pneu: ${medida} · Roda ${roda.nome.toLowerCase()}`,
    `Caixa de roda: ${trabalhada ? "trabalhada" : "original"}${dentroCm > 0 ? ` (pneu ~${dentroCm} cm dentro do para-lama)` : ""}`,
    "Meu carro é: ",
  ].join("\n");

  return (
    <div className={`sim ${compacto ? "sim--compacto" : ""}`}>
      <div className="sim__palco">
        <div className="sim__leitura" aria-live="polite">
          <span>
            <strong>{cm} cm</strong>de vão livre
          </span>
          <span>
            {rotulo}
            {dentroCm > 0 ? ` · pneu ${dentroCm} cm dentro` : ""} · {medida}
          </span>
        </div>
        <svg viewBox={vista} role="img" aria-label={`${carro.nome} ${cor.nome.toLowerCase()} com suspensão ${m.nome}, vão livre de ${cm} centímetros`}>
          <defs>
            <linearGradient id="reflexo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
              <stop offset="0.38" stopColor="#fff" stopOpacity="0.08" />
              <stop offset="0.5" stopColor="#000" stopOpacity="0.12" />
              <stop offset="0.56" stopColor="#fff" stopOpacity="0.06" />
              <stop offset="1" stopColor="#000" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="brilhoX" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0.2" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.36" stopColor="#fff" stopOpacity="0.14" />
              <stop offset="0.48" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.72" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.8" stopColor="#fff" stopOpacity="0.08" />
              <stop offset="0.88" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="vidro" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3a3c44" />
              <stop offset="0.45" stopColor="#121316" />
              <stop offset="0.55" stopColor="#24262c" />
              <stop offset="1" stopColor="#0a0a0c" />
            </linearGradient>
            <radialGradient id="pneu">
              <stop offset="0.6" stopColor="#1d1c20" />
              <stop offset="0.9" stopColor="#0d0d0f" />
              <stop offset="1" stopColor="#050506" />
            </radialGradient>
            <radialGradient id="disco">
              <stop offset="0" stopColor="#2a2a2e" />
              <stop offset="0.7" stopColor="#6d6e74" />
              <stop offset="1" stopColor="#3b3c40" />
            </radialGradient>
            <radialGradient id="poco" cx="0.5" cy="0.35" r="0.6">
              <stop offset="0" stopColor="#1c1c20" />
              <stop offset="1" stopColor="#050506" />
            </radialGradient>
            <mask id={`furos-${carro.id}`} maskUnits="userSpaceOnUse" x="-150" y="-160" width="1100" height="440">
              <rect x="-150" y="-160" width="1100" height="440" fill="#fff" />
              {md.rodas.map((x) => (
                <path key={x} d={furo(x, e)} fill="#000" />
              ))}
            </mask>
            <filter id="desfoque" x="-20%" y="-200%" width="140%" height="500%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          {/* piso */}
          <rect x="-100" y={CHAO} width="1000" height="40" fill="#151517" />
          <line x1="-100" y1={CHAO} x2="900" y2={CHAO} stroke="#47474c" strokeWidth="1.5" />
          {Array.from({ length: 50 }, (_, i) => (
            <line key={i} x1={i * 20 - 100} y1={CHAO + 1} x2={i * 20 - 110} y2={CHAO + 11} stroke="#2a2a2e" strokeWidth="1" />
          ))}

          {/* sombra de contato */}
          <ellipse cx={(md.inicio + md.fim) / 2} cy={CHAO} rx={(md.fim - md.inicio) * 0.44} ry={4 + (14 - Math.min(cm, 14)) * 0.3} fill="#000" opacity="0.75" filter="url(#desfoque)" />

          {/* caixa de roda (fundo escuro atrás do pneu) */}
          <g className="sim__corpo" style={{ transform: `translateY(${corpoY}px)` }}>
            {md.rodas.map((x) => (
              <path key={x} d={`${borda(x, e)} Z`} fill="url(#poco)" />
            ))}
          </g>

          {/* rodas */}
          {md.rodas.map((x, i) => (
            <Roda key={i} x={x} y={cy} r={r} rAro={rAro} cor={roda.cor} />
          ))}

          {/* carroceria por cima das rodas */}
          <g className="sim__corpo" style={{ transform: `translateY(${corpoY}px)` }}>
            <g mask={`url(#furos-${carro.id})`}>
              <g transform={`translate(0 ${SOLEIRA}) scale(1 ${md.achatar ?? ACHATAR}) translate(0 ${-SOLEIRA})`}>
                <path d={md.lataria} fill={cor.cor} style={{ transition: "fill .35s" }} />
                <path d={md.lataria} fill="url(#reflexo)" />
                <path d={md.lataria} fill="url(#brilhoX)" />
                <path d={md.vinco} fill="none" stroke="rgba(255,255,255,.26)" strokeWidth="1.5" />
                {md.extra?.map((d) => (
                  <path key={d} d={d} fill="none" stroke="#0b0b0d" strokeWidth="5" strokeLinecap="round" />
                ))}
                <path d={md.dlo} fill="url(#vidro)" stroke="#0a0a0c" strokeWidth="3" strokeLinejoin="round" />
                {md.pilares.map((d) => (
                  <path key={d} d={d} fill="#0a0a0c" />
                ))}
                {md.costuras.map((d) => (
                  <path key={d} d={d} fill="none" stroke="rgba(0,0,0,.4)" strokeWidth="1.5" />
                ))}
                {md.macanetas.map((x) => (
                  <rect key={x} x={x} y={md.macanetaY ?? 88} width="24" height="5" rx="2.5" fill="rgba(0,0,0,.45)" />
                ))}
                <path d={md.retrovisor} fill={cor.cor} stroke="rgba(0,0,0,.5)" strokeWidth="1.5" />
                <path d={md.grade} fill="#0a0a0c" />
                <path d={md.farol} fill="#f3f1ea" />
                <path d={md.lanterna} fill="#c8242f" />
                <text
                  x={md.marca[0]}
                  y={md.marca[1]}
                  textAnchor="middle"
                  className="sim__marca"
                  style={{ fill: cor.clara ? "rgba(20,20,22,.8)" : "rgba(240,238,232,.88)" }}
                >
                  BRUTA
                </text>
              </g>
              <path
                d={`M${md.rodas[0] + ARCO_MEIO - 4} 182 L${md.rodas[1] - ARCO_MEIO + 4} 182 L${md.rodas[1] - ARCO_MEIO + 4} 201 L${md.rodas[0] + ARCO_MEIO - 4} 201 Z`}
                fill="#0b0b0d"
                opacity="0.55"
              />
            </g>
            <path d={`M${md.fim - 92} 196 L${md.fim - 8} 191 L${md.fim - 14} 204 L${md.fim - 96} 205 Z`} fill="#0b0b0d" />
            <path d={`M${md.inicio + 8} 192 L${md.inicio + 74} 196 L${md.inicio + 74} 204 L${md.inicio + 14} 204 Z`} fill="#0b0b0d" />
            {md.rodas.map((x) => (
              <g key={x}>
                <path d={borda(x, e)} fill="none" stroke={cor.cor} strokeWidth="6" style={{ transition: "stroke .35s" }} />
                <path d={borda(x, e)} fill="none" stroke="rgba(0,0,0,.35)" strokeWidth="6" />
                <path d={borda(x, e)} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="1.2" transform="translate(0 -2.5)" />
              </g>
            ))}
          </g>

          {/* cota do vão livre */}
          <g stroke="#b9a3ff" fill="#b9a3ff">
            <rect className="sim__cota" x="399.25" width="1.5" style={{ y: soleiraY, height: Math.max(0, CHAO - soleiraY) }} />
            <rect className="sim__cota" x="392" width="16" height="1.5" style={{ y: soleiraY - 0.75 }} />
            <rect x="392" y={CHAO - 0.75} width="16" height="1.5" />
          </g>
          <text
            className="sim__cota"
            x="414"
            y="0"
            style={{ transform: `translateY(${(soleiraY + CHAO) / 2 + 5}px)` }}
            fill="#e6dfff"
            fontSize="15"
            fontWeight="700"
          >
            {cm} cm
          </text>
        </svg>
        <p className="sim__ficha">{ficha}</p>
      </div>

      <div className="sim__controles">
        <div className="ctrl">
          <span>
            Carro · <b>{carro.nome}</b>
          </span>
          <div className="seg seg--3" role="tablist" aria-label="Tipo de carro">
            {TIPOS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tipo === t.id} className={tipo === t.id ? "on" : ""} onClick={() => escolher(PADRAO[t.id])}>
                {t.nome}
              </button>
            ))}
          </div>
          <select className="sim__modelo" value={carroId} onChange={(ev) => escolher(ev.target.value)} aria-label="Modelo do carro">
            {CARROS.filter((c) => c.tipo === tipo).map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome} · {c.anos}
              </option>
            ))}
          </select>
        </div>

        <div className="ctrl">
          <span>Suspensão</span>
          <div className="seg" role="tablist" aria-label="Tipo de suspensão">
            {MODOS.map((x) => (
              <button key={x.id} role="tab" aria-selected={modo === x.id} className={modo === x.id ? "on" : ""} onClick={() => setModo(x.id)}>
                {x.nome}
              </button>
            ))}
          </div>
          <p className="sim__dica">{m.dica}</p>
        </div>

        {(modo === "fixa" || modo === "rosca") && (
          <label className="ctrl">
            <span>
              Altura · <b>{cm} cm</b>
            </span>
            <input
              type="range"
              min={sliderMin}
              max={faixa.max}
              value={gapPedido}
              onChange={(e) => setAltura(Number(e.target.value))}
              aria-label="Altura do carro"
            />
            <span className="campo__escala">
              <i>no chão</i>
              <i>mais alto</i>
            </span>
          </label>
        )}

        {modo === "ar" && (
          <div className="ar-botoes">
            <button className={!arRodando ? "on" : ""} onClick={() => setArRodando(false)}>
              Estacionado
            </button>
            <button className={arRodando ? "on" : ""} onClick={() => setArRodando(true)}>
              Rodando
            </button>
          </div>
        )}

        {!compacto && (
          <>
        <div className="ctrl">
          <span>
            Caixa de roda · <b>{trabalhada ? "trabalhada" : "original"}</b>
          </span>
          <div className="seg seg--2" role="tablist" aria-label="Caixa de roda">
            <button role="tab" aria-selected={!trabalhada} className={!trabalhada ? "on" : ""} onClick={() => setTrabalhada(false)}>
              Original
            </button>
            <button role="tab" aria-selected={trabalhada} className={trabalhada ? "on" : ""} onClick={() => setTrabalhada(true)}>
              Trabalhada
            </button>
          </div>
          <p className="sim__dica">
            {dentroCm > 0 ? `Pneu ${dentroCm} cm dentro do para-lama. ` : ""}
            {noLimite && modo !== "original"
              ? trabalhada || limitadoPeloChao
                ? "No limite: a lataria está no chão. Com aro maior, o pneu entra mais."
                : "No limite da caixa original. Com a caixa trabalhada, o pneu entra mais."
              : "A caixa trabalhada é cortada por dentro para o pneu subir sem bater."}
          </p>
        </div>

        <div className="ctrl">
          <span>
            Cor · <b>{cor.nome}</b>
          </span>
          <div className="cores">
            {CORES.map((c) => (
              <button
                key={c.nome}
                className={cor.nome === c.nome ? "on" : ""}
                style={{ background: c.cor }}
                onClick={() => setCor(c)}
                aria-label={`Cor ${c.nome}`}
                title={c.nome}
              />
            ))}
          </div>
        </div>

        <div className="ctrl">
          <span>
            Pneu · <b>{medida}</b> · {Math.round(diametro)} mm
          </span>
          <div className="pneu__campos">
            <label>
              Largura
              <select value={largura} onChange={(e) => setLargura(Number(e.target.value))}>
                {LARGURAS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <em>/</em>
            <label>
              Perfil
              <select value={perfil} onChange={(e) => setPerfil(Number(e.target.value))}>
                {PERFIS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <em>R</em>
            <label>
              Aro
              <select value={aro} onChange={(e) => setAro(Number(e.target.value))}>
                {ARCOS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="ctrl">
          <span>
            Roda · <b>{roda.nome}</b>
          </span>
          <div className="cores">
            {RODAS.map((c) => (
              <button
                key={c.nome}
                className={roda.nome === c.nome ? "on" : ""}
                style={{ background: c.cor }}
                onClick={() => setRoda(c)}
                aria-label={`Roda ${c.nome}`}
                title={c.nome}
              />
            ))}
          </div>
        </div>

          </>
        )}

        <div className="sim__rodape">
          <a className="btn" href={whatsappLink(mensagem)} target="_blank" rel="noopener noreferrer">
            Mandar esse acerto no WhatsApp
          </a>
          {compacto && (
            <Link className="seta" href="/simulador">
              Ajustar pneu, cor e caixa de roda →
            </Link>
          )}
          <p className="nota">Desenho em escala aproximada. A altura final depende do carro e é definida na avaliação.</p>
        </div>
      </div>
    </div>
  );
}
