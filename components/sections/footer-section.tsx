"use client";

import Link from "next/link";
import { wa } from "@/lib/images";

const footerLinks = {
  site: [
    { label: "Garagens", href: "#garagens" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Coleção", href: "#colecao" },
    { label: "Sobre", href: "#sobre" },
  ],
  servicos: [
    { label: "Consignação", href: "#como-funciona" },
    { label: "Avaliação de mobília", href: "#avaliacao" },
    { label: "Curadoria sob encomenda", href: "#avaliacao" },
    { label: "Mesa posta e ceia de Natal", href: "#avaliacao" },
  ],
  contato: [
    { label: "WhatsApp (número a confirmar)", href: wa("Olá, Maju! Vim pelo site.") },
    { label: "Instagram (perfil a confirmar)", href: "#" },
    { label: "Grupo VIP de avisos", href: wa("Olá, Maju! Quero entrar no grupo VIP e receber os avisos das próximas garagens.") },
  ],
};

const avaliacao = wa(
  "Olá, Maju! Gostaria de solicitar a avaliação da minha casa.\nBairro:\nMomento (mudança, herança, renovação, outro):\nPrazo:"
);

export function FooterSection() {
  return (
    <footer className="bg-background">
      {/* Avaliação */}
      <div id="avaliacao" className="bg-[#6B1E27] px-6 py-20 text-center md:px-12 md:py-28 lg:px-20">
        <p className="text-sm text-[#E6D7BC]">Passe sua casa adiante</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl leading-tight text-[#FAF5E7] md:text-6xl">
          Uma mudança, uma herança, um recomeço.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-[#F0DFC4]">
          Avaliamos, inventariamos e passamos cada peça adiante pelo valor correto, com discrição. A família nunca é identificada.
        </p>
        <a
          href={avaliacao}
          className="mt-10 inline-block rounded-full bg-[#D4B06A] px-8 py-4 text-sm font-medium text-[#390F13] transition-opacity hover:opacity-85"
        >
          Solicitar avaliação da casa
        </a>
      </div>

      {/* Main Footer Content */}
      <div className="border-t border-border px-6 py-16 md:px-12 md:py-20 lg:px-20">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <Link href="#hero" className="flex flex-col leading-none text-foreground">
              <span className="font-serif text-2xl tracking-[0.14em]">MAJU</span>
              <span className="mt-1 text-[10px] tracking-[0.3em] text-accent">VINTAGE GOODS</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Histórias que mudam de casa. Garagens com curadoria em Brasília: Lago Sul, Lago Norte, Águas Claras, Vicente Pires, Asa Sul, Asa Norte, Sudoeste e Noroeste.
            </p>
          </div>

          {([
            ["O site", footerLinks.site],
            ["Serviços", footerLinks.servicos],
            ["Contato", footerLinks.contato],
          ] as const).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-medium text-foreground">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border px-6 py-6 md:px-12 lg:px-20">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-muted-foreground">2026 Maju Vintage Goods · CNPJ a confirmar</p>
          <p className="text-xs text-muted-foreground">Fotos de ambiente: Pexels. Fotos das peças e da galeria: a enviar pela Maju.</p>
        </div>
      </div>
    </footer>
  );
}
