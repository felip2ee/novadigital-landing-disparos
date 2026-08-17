"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, prefersReducedMotion, NOVA_EASE } from "@/lib/gsap";
import { KineticText } from "@/components/ui/KineticText";

export function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    registerGsap();
    if (prefersReducedMotion() || !imageRef.current) return;

    gsap.set(imageRef.current, { opacity: 0, scale: 0.94, y: 24 });
    gsap.to(imageRef.current, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.9,
      ease: NOVA_EASE,
      delay: 0.2,
    });
  }, []);

  return (
    <section className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 px-8 py-32 md:grid-cols-2 md:px-16 md:py-40">
      <div className="flex flex-col items-start gap-6">
        <span className="h-3 w-3 rounded-sm bg-nova-blue" aria-hidden />
        <KineticText
          as="h1"
          className="max-w-xl text-[56px] font-semibold leading-[1.05] tracking-[-0.03em] text-nova-black md:text-[72px]"
          text="Envie milhares de mensagens pelo WhatsApp usando um único número"
          highlightWords={["único", "número"]}
        />
        <p className="max-w-lg text-lg leading-relaxed text-nova-gray-600">
          Fale com sua base de clientes em grande escala, usando a estrutura
          oficial do WhatsApp, com custo a partir de US$ 0,04 por mensagem.
        </p>
        <a
          href="#lead-form"
          className="mt-4 rounded-md bg-nova-black px-6 py-3 text-sm font-semibold text-nova-white transition-colors duration-200 ease-nova hover:bg-nova-gray-800"
        >
          QUERO SABER COMO FUNCIONA
        </a>
      </div>

      <div className="relative">
        <div
          className="absolute -right-4 -top-4 h-full w-full rounded-2xl bg-nova-blue/10 md:-right-6 md:-top-6"
          aria-hidden
        />
        <div
          ref={imageRef}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-nova-gray-200 bg-nova-gray-100"
        >
          <img
            src="/images/hero.jpg"
            alt="Painel de campanhas de WhatsApp enviando mensagens em massa"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
