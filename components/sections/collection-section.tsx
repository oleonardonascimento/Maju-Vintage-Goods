"use client";

import { FadeImage } from "@/components/fade-image";
import { IMG, src, wa } from "@/lib/images";

const accessories = [
  { id: 1, code: "LS-01", name: "Lustre de cristal de 12 braços", description: "Sala de jantar · Década de 1960 · Cristal lapidado e metal dourado", img: IMG.peca1 },
  { id: 2, code: "LS-05", name: "Par de poltronas", description: "Sala de estar · Década de 1960 · Jacarandá e linho", img: IMG.peca2 },
  { id: 3, code: "LS-08", name: "Oratório em madeira entalhada", description: "Escritório · Início do século XX · Cedro e policromia", img: IMG.peca3 },
].map((p) => ({ ...p, image: src(p.img), href: wa(`Olá, Maju! Quero reservar a peça "${p.name}" (código ${p.code}) da coleção Casa no Lago Sul.`) }));

export function CollectionSection() {
  return (
    <section id="colecao" className="bg-background">
      {/* Section Title */}
      <div className="px-6 py-20 md:px-12 lg:px-20 md:py-10">
        <p className="text-sm text-muted-foreground">Coleção em pré-venda · Casa no Lago Sul</p>
        <h2 className="mt-3 text-4xl text-foreground md:text-5xl">Reserve antes da garagem</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">Origem, época e estado de cada peça vêm antes do valor. A reserva é feita pelo WhatsApp e a peça fica no seu nome até o dia da garagem.</p>
        <p className="mt-2 text-xs text-muted-foreground">Peças de exemplo, a confirmar com a Maju.</p>
      </div>

      {/* Accessories Grid/Carousel */}
      <div className="pb-24">
        {/* Mobile: Horizontal Carousel */}
        <div className="flex gap-6 overflow-x-auto px-6 pb-4 md:hidden snap-x snap-mandatory scrollbar-hide">
          {accessories.map((accessory) => (
            <div key={accessory.id} className="group flex-shrink-0 w-[75vw] snap-center">
              {/* Image */}
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-secondary">
                <FadeImage
                  src={accessory.image || "/placeholder.svg"}
                  alt={accessory.name}
                  fill
                  className="object-cover group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="py-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl leading-snug text-foreground">
                      {accessory.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {accessory.description}
                    </p>
                  </div>
                  <a href={accessory.href} className="shrink-0 rounded-full border border-foreground px-4 py-2 text-sm text-foreground transition-colors hover:bg-foreground hover:text-background">
                    Reservar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 md:px-12 lg:px-20">
          {accessories.map((accessory) => (
            <div key={accessory.id} className="group">
              {/* Image */}
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-secondary">
                <FadeImage
                  src={accessory.image || "/placeholder.svg"}
                  alt={accessory.name}
                  fill
                  className="object-cover group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="py-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl leading-snug text-foreground">
                      {accessory.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {accessory.description}
                    </p>
                  </div>
                  <a href={accessory.href} className="shrink-0 rounded-full border border-foreground px-4 py-2 text-sm text-foreground transition-colors hover:bg-foreground hover:text-background">
                    Reservar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
