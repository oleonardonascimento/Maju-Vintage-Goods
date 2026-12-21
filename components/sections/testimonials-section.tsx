"use client";

import Image from "next/image";
import { IMG, src } from "@/lib/images";

export function TestimonialsSection() {
  return (
    <section id="sobre" className="bg-background">
      {/* About Image with Text Overlay */}
      <div className="relative aspect-[16/9] w-full">
        <Image
          src={src(IMG.sobre)}
          alt={IMG.sobre.alt}
          fill
          className="object-cover"
        />
        {/* Fade gradient overlay - dark at bottom fading to transparent at top */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#390F13]/85 via-[#390F13]/35 to-transparent" />
        
        {/* Text Overlay */}
        <div className="absolute inset-0 flex items-end justify-center px-6 pb-16 md:px-12 md:pb-24 lg:px-20 lg:pb-32">
          <div className="mx-auto max-w-5xl text-center text-[#FAF5E7]">
            <p className="font-serif text-2xl italic leading-relaxed md:text-3xl lg:text-[2.5rem] lg:leading-snug">
              “O que foi amado não termina quando muda de mãos. Continua.”
            </p>
            <p className="mt-6 text-sm text-[#E6D7BC] md:text-base">Márcia, Júlia e Camille · fundadoras da Maju</p>
          </div>
        </div>
      </div>
    </section>
  );
}
