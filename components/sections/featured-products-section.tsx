"use client";

import { FadeImage } from "@/components/fade-image";
import { IMG, src } from "@/lib/images";

const features = [
  { img: IMG.bento1, span: "col-span-2 row-span-2" },
  { img: IMG.bento2, span: "col-span-1 row-span-1" },
  { img: IMG.bento3, span: "col-span-1 row-span-1" },
  { img: IMG.bento4, span: "col-span-1 row-span-2" },
  { img: IMG.bento5, span: "col-span-1 row-span-1" },
  { img: IMG.bento6, span: "col-span-2 row-span-1" },
  { img: IMG.bento7, span: "col-span-1 row-span-1" },
  { img: IMG.bento8, span: "col-span-1 row-span-2" },
  { img: IMG.bento9, span: "col-span-2 row-span-1" },
  { img: IMG.bento10, span: "col-span-1 row-span-1" },
];

export function FeaturedProductsSection() {
  return (
    <section id="garagens" className="relative bg-background py-20 md:py-32">
      <div className="px-4 md:px-12 lg:px-20">
        <div className="mx-auto mb-12 max-w-7xl md:mb-16">
          <p className="text-sm text-muted-foreground">Garagens Maju</p>
          <h2 className="mt-3 max-w-3xl text-4xl leading-tight text-foreground md:text-6xl">Uma casa inteira, montada para receber novos donos.</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">De uma a duas garagens por mês, aos sábados, em casas de Brasília. Lustres, cristais, prataria, louças, arte sacra e móveis de época, cada um com a sua história.</p>
        </div>
        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 w-full max-w-7xl mx-auto auto-rows-[180px] md:auto-rows-[220px]">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`relative overflow-hidden rounded-lg ${feature.span}`}
            >
              <FadeImage
                src={src(feature.img)}
                alt={feature.img.alt}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
