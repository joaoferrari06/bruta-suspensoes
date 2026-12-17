import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Black, Big_Shoulders, Kaushan_Script } from "next/font/google";
import { site, enderecoCompleto } from "@/config/site";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-body" });
const logoA = Archivo_Black({ subsets: ["latin"], variable: "--font-logo-a", weight: "400" });
const logoB = Kaushan_Script({ subsets: ["latin"], variable: "--font-logo-b", weight: "400" });
const bigShoulders = Big_Shoulders({ subsets: ["latin"], variable: "--font-display", weight: ["700", "800", "900"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nome} | ${site.slogan} em ${site.endereco.cidade}`,
    template: `%s | ${site.nome}`,
  },
  description: site.descricao,
  keywords: [
    "suspensão a ar",
    "suspensão rosca",
    "suspensão fixa",
    "rebaixamento",
    "suspensão automotiva",
    "amortecedores",
    "molas",
    "alinhamento",
    "balanceamento",
    "solda em alumínio",
    site.endereco.cidade,
    "Grande Florianópolis",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.nome,
    title: `${site.nome} | ${site.slogan}`,
    description: site.descricao,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d0b12",
  width: "device-width",
  initialScale: 1,
};

// Dados estruturados para o Google (aparece melhor nas buscas locais)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: site.nome,
  description: site.descricao,
  url: site.url,
  ...(site.contato.whatsapp ? { telephone: `+${site.contato.whatsapp}` } : {}),
  ...(site.contato.email ? { email: site.contato.email } : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.endereco.rua,
    addressLocality: site.endereco.cidade,
    addressRegion: site.endereco.estado,
    postalCode: site.endereco.cep,
    addressCountry: "BR",
  },
  sameAs: [...site.contato.instagram.map((u) => `https://instagram.com/${u}`), site.contato.mapsLink],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${bigShoulders.variable} ${logoA.variable} ${logoB.variable}`}
    >
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>Endereço: {enderecoCompleto()}</noscript>
      </body>
    </html>
  );
}
