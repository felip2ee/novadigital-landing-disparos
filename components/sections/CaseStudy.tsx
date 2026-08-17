"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, prefersReducedMotion, NOVA_EASE } from "@/lib/gsap";

export function CaseStudy() {
  const sectionRef = useRef<HTMLElement>(null);
  const statRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      registerGsap();
      if (prefersReducedMotion() || !sectionRef.current || !statRef.current) return;

      gsap.set(statRef.current, { opacity: 0, y: 32 });
      gsap.to(statRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: NOVA_EASE,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=60%",
          pin: true,
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="grid min-h-screen grid-cols-1 items-center gap-12 bg-nova-black px-8 py-24 text-nova-white md:grid-cols-2 md:gap-16 md:px-16"
    >
      <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-nova-gray-800 bg-nova-gray-900">
        <img
          src="/images/case-fast-escova.webp"
          alt="Equipe da Fast Escova atendendo clientes no salão"
          className="h-full w-full object-cover"
        />
      </div>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-[0.06em] text-nova-gray-400">
          Foi o que aconteceu com a Fast Escova
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-nova-gray-300">
          A Fast Escova tinha uma base de aproximadamente 30 mil contatos.
          Antes, chegou a usar 6 telefones diferentes para tentar falar com
          seus clientes e sofria com bloqueios frequentes. Depois, passou a
          usar a estrutura oficial do WhatsApp com um único número. E começou
          a enviar campanhas para clientes que já haviam comprado. Segundo o
          case, o resultado foi:
        </p>
        <p
          ref={statRef}
          className="mt-10 max-w-lg text-4xl font-semibold leading-tight tracking-[-0.03em] md:text-6xl"
        >
          O faturamento dobrou com campanhas de remarketing para a própria
          base.
        </p>
      </div>
    </section>
  );
}
