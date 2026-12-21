"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { wa } from "@/lib/images";

const links = [
  { href: "#garagens", label: "Garagens" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#colecao", label: "Coleção" },
  { href: "#sobre", label: "Sobre" },
];
const vip = wa("Olá, Maju! Quero entrar no grupo VIP e receber os avisos das próximas garagens.");

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-3xl transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md rounded-full" : "bg-transparent"}`}
      style={{
        boxShadow: isScrolled ? "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px" : "none"
      }}
    >
      <div className="flex items-center justify-between transition-all duration-300 px-2 pl-5 py-2">
        {/* Logo */}
        <Link href="#hero" className={`flex flex-col leading-none ${isScrolled ? "text-foreground" : "text-[#FAF5E7]"}`}>
          <span className="font-serif text-xl tracking-[0.14em]">MAJU</span>
          <span className="mt-1 text-[9px] tracking-[0.3em] text-accent">VINTAGE GOODS</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`text-sm transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-[#E6D7BC] hover:text-[#FAF5E7]"}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-6 md:flex">
          <a
            href={vip}
            className="px-4 py-2 text-sm font-medium transition-all rounded-full bg-foreground text-background hover:opacity-80"
          >
            Grupo VIP
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`transition-colors md:hidden ${isScrolled || isMenuOpen ? "text-foreground" : "text-[#FAF5E7]"}`}
          aria-label="Abrir menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background px-6 py-8 md:hidden rounded-b-2xl">
          <nav className="flex flex-col gap-6">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-lg text-foreground" onClick={() => setIsMenuOpen(false)}>
                {l.label}
              </Link>
            ))}
            <a
              href={vip}
              className="mt-4 bg-foreground px-5 py-3 text-center text-sm font-medium text-background rounded-full"
              onClick={() => setIsMenuOpen(false)}
            >
              Entrar no grupo VIP
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
