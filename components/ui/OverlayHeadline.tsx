"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, prefersReducedMotion, NOVA_EASE } from "@/lib/gsap";

type OverlayHeadlineProps = {
  text: string;
  className?: string;
};

export function OverlayHeadline({ text, className }: OverlayHeadlineProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const front = containerRef.current?.querySelector("[data-front]");
      const ghost = containerRef.current?.querySelector("[data-ghost]");
      if (!front || !ghost) return;

      if (prefersReducedMotion()) {
        gsap.set([front, ghost], { opacity: 1, y: 0 });
        gsap.set(ghost, { opacity: 0.06 });
        return;
      }

      gsap.set(front, { opacity: 0, y: 28 });
      gsap.set(ghost, { opacity: 0, y: 16 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      });
      tl.to(ghost, { opacity: 0.06, y: 0, duration: 0.8, ease: NOVA_EASE })
        .to(front, { opacity: 1, y: 0, duration: 0.8, ease: NOVA_EASE }, "-=0.6");
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative">
      <h1
        data-ghost
        aria-hidden
        className={`${className} pointer-events-none absolute inset-0 select-none tracking-[0.02em] text-nova-gray-400`}
      >
        {text}
      </h1>
      <h1 data-front className={className}>
        {text}
      </h1>
    </div>
  );
}
