import type { Metadata } from "next";
import "./globals.css";

const title = "Maju Vintage Goods — Histórias que mudam de casa";
const socialDescription =
  "Garagens com curadoria em Brasília. Pré-venda por reserva no WhatsApp e avaliação completa da sua casa.";

export const metadata: Metadata = {
  title,
  description:
    "Garagens com curadoria em Brasília. Reserve peças com história pelo WhatsApp ou solicite a avaliação da sua casa.",
  openGraph: {
    title,
    description: socialDescription,
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary", title, description: socialDescription },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
