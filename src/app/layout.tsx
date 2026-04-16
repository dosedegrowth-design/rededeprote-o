import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Redes de Proteção SP | Instalação em até 24h | Orçamento Grátis",
  description:
    "Redes de proteção para apartamentos, varandas e sacadas em São Paulo. Instalação profissional em até 24h, garantia de 5 anos. Orçamento grátis pelo WhatsApp!",
  keywords:
    "rede de proteção, tela de proteção, rede para apartamento, rede para varanda, rede de proteção SP, instalação rede de proteção, rede para sacada",
  openGraph: {
    title: "Redes de Proteção SP | Instalação em até 24h",
    description:
      "Proteja sua família e seus pets. Redes certificadas com garantia de 5 anos. Orçamento grátis!",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
