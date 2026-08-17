"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, prefersReducedMotion, NOVA_EASE } from "@/lib/gsap";

type KineticTextProps = {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  highlightWords?: string[];
};

export function KineticText({ text, as = "p", className, highlightWords = [] }: KineticTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const Tag = as;
  const words = text.split(" ");

  useGSAP(
    () => {
      registerGsap();
      const wordEls = containerRef.current?.querySelectorAll("[data-word]");
      if (!wordEls || wordEls.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.set(wordEls, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(wordEls, { opacity: 0, y: 24 });
      gsap.to(wordEls, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: NOVA_EASE,
        stagger: 0.04,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, i) => {
          const isHighlighted = highlightWords.includes(word.replace(/[.,!?]/g, ""));
          return (
            <span
              key={i}
              data-word
              className={`inline-block will-change-transform ${isHighlighted ? "text-nova-blue" : ""}`}
            >
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}
