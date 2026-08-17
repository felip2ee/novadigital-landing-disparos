"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, prefersReducedMotion, NOVA_EASE } from "@/lib/gsap";

type CounterProps = {
  to: number;
  format?: (n: number) => string;
  className?: string;
};

const defaultFormat = (n: number) =>
  new Intl.NumberFormat("pt-BR").format(Math.round(n));

export function Counter({ to, format = defaultFormat, className }: CounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useGSAP(() => {
    registerGsap();

    if (prefersReducedMotion()) {
      setDisplay(to);
      return;
    }

    const obj = { value: 0 };
    gsap.to(obj, {
      value: to,
      duration: 1.4,
      ease: NOVA_EASE,
      onUpdate: () => setDisplay(obj.value),
      scrollTrigger: {
        trigger: spanRef.current,
        start: "top 90%",
        once: true,
      },
    });
  }, [to]);

  return (
    <span
      ref={spanRef}
      className={className}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {format(display)}
    </span>
  );
}
