# Landing Page Disparos WhatsApp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a one-page Next.js landing page selling WhatsApp Official API bulk-messaging, following the copy in `copy.md`, the NovaDigital brand tokens, and a scroll-storytelling motion system (GSAP ScrollTrigger).

**Architecture:** Next.js App Router, single route (`/`), composed of six section components rendered in order inside `app/page.tsx`. Shared design tokens live in `tailwind.config.ts` (colors/radius/spacing lifted from the brand system). Motion is centralized in small reusable primitives (`KineticText`, `Counter`, pin helper) that section components call — sections stay declarative, GSAP wiring stays in one place. Pure logic (form validation) is unit-tested with Vitest; motion/layout is verified by running the dev server and checking the browser (per spec's Testagem section).

**Tech Stack:** Next.js 14 (App Router, TypeScript), Tailwind CSS, GSAP 3 + ScrollTrigger + `@gsap/react`, lucide-react, Vitest (dev-only, form validation test).

**Spec:** `docs/superpowers/specs/2026-08-17-landing-page-disparos-design.md`

## Global Constraints

- Colors/radius/spacing/type scale: use the exact tokens from `NovaDigital_Brand_System.md` §56 (`--nova-blue:#2563EB`, `--nova-black:#111111`, `--nova-off-white:#F7F7F5`, gray scale, `--radius-sm:6px`/`md:8px`/`lg:12px`/`xl:16px`, `--space-*`). No colors outside this palette.
- Font: Inter via `next/font/google`.
- Icons: `lucide-react` only, stroke width 1.5–2, no emoji.
- Motion durations: microinteractions 120–220ms; scroll-driven reveals 600–900ms; easing `cubic-bezier(.2,.8,.2,1)`. All GSAP timelines must respect `prefers-reduced-motion` (skip/shorten animation).
- Desktop-first: design at 1600px max-width / 12-col grid / 32px padding first, then adapt mobile (16px padding, stacked, simplified motion) per spec.
- Copy text must match `copy.md` verbatim (Portuguese, exact wording) — no rewriting.
- CTA buttons scroll/link to the final form section (`#lead-form`), not external WhatsApp links.
- Out of scope (do not build): real form submission backend, dark mode, CMS.

---

## File Structure

```
package.json
tsconfig.json
next.config.mjs
postcss.config.js
tailwind.config.ts
.gitignore
app/
  layout.tsx
  page.tsx
  globals.css
components/
  ui/
    KineticText.tsx      # word/line scroll-reveal text primitive
    Counter.tsx           # animated number counter on viewport enter
  sections/
    Hero.tsx
    ProblemSolution.tsx
    Pricing.tsx
    CaseStudy.tsx
    Reactivation.tsx
    LeadForm.tsx
lib/
  gsap.ts                 # GSAP plugin registration (client-only)
  validateLeadForm.ts
  validateLeadForm.test.ts
```

---

### Task 1: Project scaffold

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.mjs`
- Create: `postcss.config.js`
- Create: `tailwind.config.ts`
- Create: `.gitignore`
- Create: `app/layout.tsx`
- Create: `app/globals.css`
- Create: `app/page.tsx`

**Interfaces:**
- Produces: Tailwind theme keys `nova.blue`, `nova.black`, `nova.white`, `nova.bg`, `nova.gray.{25,50,100,200,300,400,500,600,700,800,900,950}`; `borderRadius.{sm,md,lg,xl}`; used by every later task.

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "novadigital-landing-disparos",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "gsap": "3.12.5",
    "@gsap/react": "2.1.1",
    "lucide-react": "0.400.0"
  },
  "devDependencies": {
    "typescript": "5.4.5",
    "@types/node": "20.14.9",
    "@types/react": "18.3.3",
    "@types/react-dom": "18.3.0",
    "tailwindcss": "3.4.4",
    "postcss": "8.4.38",
    "autoprefixer": "10.4.19",
    "vitest": "1.6.0"
  }
}
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create `next.config.mjs`**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {};
export default nextConfig;
```

- [ ] **Step 4: Create `postcss.config.js`**

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 5: Create `tailwind.config.ts` with Nova brand tokens**

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nova: {
          blue: "#2563EB",
          black: "#111111",
          white: "#FFFFFF",
          bg: "#F7F7F5",
          gray: {
            25: "#FCFCFB",
            50: "#F8F8F7",
            100: "#F1F1EF",
            200: "#E8E8E5",
            300: "#D6D6D2",
            400: "#AFAFAA",
            500: "#858580",
            600: "#666661",
            700: "#454542",
            800: "#292927",
            900: "#171716",
            950: "#0D0D0C",
          },
        },
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        nova: "cubic-bezier(.2,.8,.2,1)",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 6: Create `.gitignore`**

```text
node_modules
.next
.env*.local
```

- [ ] **Step 7: Create `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

body {
  background: #f7f7f5;
  color: #111111;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 8: Create `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "NovaDigital — Disparos em massa pelo WhatsApp",
  description:
    "Envie milhares de mensagens pelo WhatsApp usando um único número, com a API Oficial do WhatsApp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 9: Create placeholder `app/page.tsx`**

```tsx
export default function Home() {
  return (
    <main>
      <h1 className="p-8 text-2xl font-semibold text-nova-black">
        NovaDigital — Disparos WhatsApp
      </h1>
    </main>
  );
}
```

- [ ] **Step 10: Install dependencies and verify dev server**

Run: `npm install`
Then run: `npm run dev`
Expected: server starts on `http://localhost:3000`, page renders "NovaDigital — Disparos WhatsApp" heading with no console errors. Stop the server (Ctrl+C) after confirming.

- [ ] **Step 11: Commit**

```bash
git init
git add package.json tsconfig.json next.config.mjs postcss.config.js tailwind.config.ts .gitignore app
git commit -m "chore: scaffold Next.js project with Nova brand tokens"
```

---

### Task 2: GSAP setup + KineticText primitive

**Files:**
- Create: `lib/gsap.ts`
- Create: `components/ui/KineticText.tsx`
- Modify: `app/page.tsx` (temporary smoke render, replaced in Task 7)

**Interfaces:**
- Consumes: nothing (leaf primitive)
- Produces: `registerGsap(): void` from `lib/gsap.ts` (registers ScrollTrigger once, client-only). `KineticText` component: `<KineticText text={string} as?: "h1"|"h2"|"p" className?: string />` — splits `text` into words, animates each word's opacity/y on scroll into view or immediately if `prefers-reduced-motion`.

- [ ] **Step 1: Create `lib/gsap.ts`**

```ts
"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };
```

- [ ] **Step 2: Create `components/ui/KineticText.tsx`**

```tsx
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";

type KineticTextProps = {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
};

export function KineticText({ text, as = "p", className }: KineticTextProps) {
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
        ease: "cubic-bezier(.2,.8,.2,1)",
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
        {words.map((word, i) => (
          <span
            key={i}
            data-word
            className="inline-block will-change-transform"
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
    </div>
  );
}
```

- [ ] **Step 3: Smoke-render in `app/page.tsx`**

```tsx
import { KineticText } from "@/components/ui/KineticText";

export default function Home() {
  return (
    <main className="p-8">
      <KineticText
        as="h1"
        className="text-4xl font-semibold text-nova-black"
        text="Envie milhares de mensagens pelo WhatsApp usando um único número"
      />
    </main>
  );
}
```

- [ ] **Step 4: Manual verification**

Run: `npm run dev`, open `http://localhost:3000`.
Expected: heading words fade/slide in on page load (they're already in viewport), no console errors. Scroll down and back up — animation does not re-trigger (uses `once: true`).

- [ ] **Step 5: Commit**

```bash
git add lib/gsap.ts components/ui/KineticText.tsx app/page.tsx
git commit -m "feat: add GSAP setup and KineticText scroll-reveal primitive"
```

---

### Task 3: Counter primitive

**Files:**
- Create: `components/ui/Counter.tsx`

**Interfaces:**
- Consumes: `gsap`, `ScrollTrigger`, `registerGsap`, `prefersReducedMotion` from `lib/gsap.ts`
- Produces: `<Counter to={number} format?: (n: number) => string className?: string />` — animates from 0 to `to` when scrolled into view, rendering via `format` (defaults to `Intl.NumberFormat("pt-BR")`).

- [ ] **Step 1: Create `components/ui/Counter.tsx`**

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";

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
      ease: "cubic-bezier(.2,.8,.2,1)",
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
```

- [ ] **Step 2: Smoke-render in `app/page.tsx`**

Temporarily add below the `KineticText`:

```tsx
      <Counter to={12482} className="mt-8 block text-3xl font-semibold text-nova-blue" />
```

(add `import { Counter } from "@/components/ui/Counter";` at the top)

- [ ] **Step 3: Manual verification**

Run: `npm run dev`. Reload with the counter below the fold, scroll down slowly.
Expected: number animates from 0 to `12.482` (pt-BR thousands separator) once it enters the viewport, then stays static on further scroll.

- [ ] **Step 4: Commit**

```bash
git add components/ui/Counter.tsx app/page.tsx
git commit -m "feat: add Counter scroll-triggered number primitive"
```

---

### Task 4: Hero, ProblemSolution, Pricing sections

**Files:**
- Create: `components/sections/Hero.tsx`
- Create: `components/sections/ProblemSolution.tsx`
- Create: `components/sections/Pricing.tsx`

**Interfaces:**
- Consumes: `KineticText` (Task 2), `Counter` (Task 3), icons from `lucide-react` (`Smartphone`, `Ban`, `MessageSquareText`)
- Produces: `<Hero />`, `<ProblemSolution />`, `<Pricing />` — no props, self-contained sections consumed by `app/page.tsx` in Task 7.

- [ ] **Step 1: Create `components/sections/Hero.tsx`**

```tsx
import { KineticText } from "@/components/ui/KineticText";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-[1600px] flex-col items-start gap-6 px-8 py-24 md:px-16">
      <span className="h-3 w-3 rounded-sm bg-nova-blue" aria-hidden />
      <KineticText
        as="h1"
        className="max-w-4xl text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] text-nova-black md:text-[56px]"
        text="Envie milhares de mensagens pelo WhatsApp usando um único número"
      />
      <p className="max-w-2xl text-lg leading-relaxed text-nova-gray-600">
        Fale com sua base de clientes em grande escala, usando a estrutura
        oficial do WhatsApp, com custo a partir de US$ 0,04 por mensagem.
      </p>
      <a
        href="#lead-form"
        className="mt-4 rounded-md bg-nova-black px-6 py-3 text-sm font-semibold text-nova-white transition-colors duration-200 ease-nova hover:bg-nova-gray-800"
      >
        QUERO SABER COMO FUNCIONA
      </a>
    </section>
  );
}
```

- [ ] **Step 2: Create `components/sections/ProblemSolution.tsx`**

```tsx
import { Ban, MessageSquareText, Smartphone } from "lucide-react";
import { KineticText } from "@/components/ui/KineticText";
import { Counter } from "@/components/ui/Counter";

const scaleTiers = [
  { value: 10000, label: "mensagens por dia" },
  { value: 100000, label: "mensagens por dia" },
  { value: 1000000, label: "mensagens por dia" },
];

export function ProblemSolution() {
  return (
    <section className="mx-auto max-w-[1600px] px-8 py-24 md:px-16">
      <KineticText
        as="h2"
        className="max-w-3xl text-[28px] font-semibold leading-tight tracking-[-0.02em] text-nova-black md:text-[36px]"
        text="Sem vários celulares, chips e números"
      />
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-nova-gray-600">
        Se sua empresa precisa falar com milhares de clientes pelo WhatsApp,
        você não precisa montar uma operação com vários aparelhos. Existe uma
        estrutura do próprio WhatsApp feita para empresas enviarem mensagens
        em grande escala. Ela é chamada de API Oficial do WhatsApp.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="flex items-center gap-3 rounded-lg border border-nova-gray-200 bg-nova-white p-5">
          <Smartphone size={20} strokeWidth={1.5} className="text-nova-gray-500" />
          <Ban size={20} strokeWidth={1.5} className="text-nova-gray-500" />
          <p className="text-sm text-nova-gray-600">Sem múltiplos aparelhos</p>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-nova-gray-200 bg-nova-white p-5">
          <MessageSquareText size={20} strokeWidth={1.5} className="text-nova-blue" />
          <p className="text-sm text-nova-gray-600">
            Um único número, uma plataforma
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-nova-gray-200 bg-nova-white p-5">
          <p className="text-sm text-nova-gray-600">
            Escala conforme o limite liberado da conta
          </p>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
        {scaleTiers.map((tier) => (
          <div key={tier.value}>
            <Counter
              to={tier.value}
              className="block text-4xl font-semibold tracking-[-0.03em] text-nova-black"
            />
            <p className="mt-2 text-sm text-nova-gray-500">{tier.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create `components/sections/Pricing.tsx`**

```tsx
import { Counter } from "@/components/ui/Counter";
import { KineticText } from "@/components/ui/KineticText";

const priceExamples = [
  { messages: 1000, cost: 40 },
  { messages: 10000, cost: 400 },
  { messages: 30000, cost: 1200 },
];

export function Pricing() {
  return (
    <section className="mx-auto max-w-[1600px] px-8 py-24 md:px-16">
      <KineticText
        as="h2"
        className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-nova-black md:text-[36px]"
        text="A partir de US$ 0,04 por mensagem"
      />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {priceExamples.map((ex) => (
          <div
            key={ex.messages}
            className="rounded-lg border border-nova-gray-200 bg-nova-white p-6"
          >
            <Counter
              to={ex.messages}
              className="block text-2xl font-semibold text-nova-black"
            />
            <p className="mt-1 text-sm text-nova-gray-500">mensagens</p>
            <p className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-nova-blue">
              US$ <Counter to={ex.cost} />
            </p>
          </div>
        ))}
      </div>

      <p className="mt-12 max-w-2xl text-base leading-relaxed text-nova-gray-600">
        E você pode usar essas mensagens para voltar a vender para pessoas
        que já conhecem sua empresa.
      </p>
    </section>
  );
}
```

- [ ] **Step 4: Wire into `app/page.tsx` for smoke check**

Replace the placeholder body with:

```tsx
import { Hero } from "@/components/sections/Hero";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Pricing } from "@/components/sections/Pricing";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <Pricing />
    </main>
  );
}
```

- [ ] **Step 5: Manual verification**

Run: `npm run dev`, open `http://localhost:3000`.
Expected: Hero renders with headline reveal + CTA button linking to `#lead-form` (404 target is fine for now, added in Task 6). Scroll to ProblemSolution — icons render (Lucide, no emoji), 10.000/100.000/1.000.000 counters animate. Scroll to Pricing — three price cards animate in with counters showing `US$ 40/400/1.200`.

- [ ] **Step 6: Commit**

```bash
git add components/sections/Hero.tsx components/sections/ProblemSolution.tsx components/sections/Pricing.tsx app/page.tsx
git commit -m "feat: add Hero, ProblemSolution, Pricing sections"
```

---

### Task 5: CaseStudy pinned section + Reactivation section

**Files:**
- Create: `components/sections/CaseStudy.tsx`
- Create: `components/sections/Reactivation.tsx`

**Interfaces:**
- Consumes: `gsap`, `ScrollTrigger`, `registerGsap`, `prefersReducedMotion` from `lib/gsap.ts`; `KineticText`
- Produces: `<CaseStudy />`, `<Reactivation />`

- [ ] **Step 1: Create `components/sections/CaseStudy.tsx`**

```tsx
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";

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
        ease: "cubic-bezier(.2,.8,.2,1)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=60%",
          pin: true,
          scrub: 0.5,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="flex min-h-screen flex-col justify-center bg-nova-black px-8 py-24 text-nova-white md:px-16"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.06em] text-nova-gray-400">
        Case Fast Escova
      </p>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-nova-gray-300">
        A Fast Escova tinha uma base de aproximadamente 30 mil contatos.
        Antes, chegou a usar 6 telefones diferentes para tentar falar com
        seus clientes e sofria com bloqueios frequentes. Depois, passou a
        usar a estrutura oficial do WhatsApp com um único número.
      </p>
      <p
        ref={statRef}
        className="mt-10 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] md:text-6xl"
      >
        O faturamento dobrou com campanhas de remarketing para a própria
        base.
      </p>
    </section>
  );
}
```

- [ ] **Step 2: Create `components/sections/Reactivation.tsx`**

```tsx
import { KineticText } from "@/components/ui/KineticText";

export function Reactivation() {
  return (
    <section className="mx-auto max-w-[1600px] px-8 py-32 text-center md:px-16">
      <KineticText
        as="h2"
        className="mx-auto max-w-2xl text-[28px] font-semibold leading-tight tracking-[-0.02em] text-nova-black md:text-[40px]"
        text="Quantos clientes estão parados na sua base hoje?"
      />
      <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-nova-gray-600">
        Pessoas que já compraram de você podem estar prontas para comprar
        novamente. Você só precisa voltar a falar com elas.
      </p>
      <a
        href="#lead-form"
        className="mt-8 inline-block rounded-md bg-nova-blue px-6 py-3 text-sm font-semibold text-nova-white transition-colors duration-200 ease-nova hover:bg-blue-700"
      >
        QUERO ATIVAR MINHA BASE PELO WHATSAPP
      </a>
    </section>
  );
}
```

- [ ] **Step 3: Wire into `app/page.tsx` for smoke check**

```tsx
import { Hero } from "@/components/sections/Hero";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Pricing } from "@/components/sections/Pricing";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Reactivation } from "@/components/sections/Reactivation";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <Pricing />
      <CaseStudy />
      <Reactivation />
    </main>
  );
}
```

- [ ] **Step 4: Manual verification**

Run: `npm run dev`. Scroll to the Case Fast Escova section.
Expected: section pins (stays fixed) while the "faturamento dobrou" stat fades/slides in, then releases and scroll continues normally to Reactivation. Reactivation heading reveals word-by-word, both CTA buttons point to `#lead-form`.

- [ ] **Step 5: Commit**

```bash
git add components/sections/CaseStudy.tsx components/sections/Reactivation.tsx app/page.tsx
git commit -m "feat: add pinned CaseStudy section and Reactivation section"
```

---

### Task 6: Lead form validation logic (unit-tested) + LeadForm section

**Files:**
- Create: `lib/validateLeadForm.ts`
- Create: `lib/validateLeadForm.test.ts`
- Create: `components/sections/LeadForm.tsx`
- Create: `vitest.config.ts`

**Interfaces:**
- Produces: `validateLeadForm(input: { nome: string; whatsapp: string; faturamento: string }): { valid: boolean; errors: Partial<Record<"nome" | "whatsapp" | "faturamento", string>> }` — consumed by `LeadForm.tsx`.

- [ ] **Step 1: Write the failing test — `lib/validateLeadForm.test.ts`**

```ts
import { describe, expect, it } from "vitest";
import { validateLeadForm } from "./validateLeadForm";

describe("validateLeadForm", () => {
  it("passes with all fields filled", () => {
    const result = validateLeadForm({
      nome: "Ana Souza",
      whatsapp: "63999999999",
      faturamento: "50 mil por mês",
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("fails when nome is empty", () => {
    const result = validateLeadForm({
      nome: "  ",
      whatsapp: "63999999999",
      faturamento: "50 mil",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.nome).toBe("Informe seu nome.");
  });

  it("fails when whatsapp has fewer than 10 digits", () => {
    const result = validateLeadForm({
      nome: "Ana",
      whatsapp: "12345",
      faturamento: "50 mil",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.whatsapp).toBe("Informe um WhatsApp válido.");
  });

  it("fails when faturamento is empty", () => {
    const result = validateLeadForm({
      nome: "Ana",
      whatsapp: "63999999999",
      faturamento: "",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.faturamento).toBe("Informe quanto sua empresa fatura.");
  });
});
```

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
  },
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run lib/validateLeadForm.test.ts`
Expected: FAIL — `Cannot find module './validateLeadForm'`

- [ ] **Step 4: Write minimal implementation — `lib/validateLeadForm.ts`**

```ts
export type LeadFormInput = {
  nome: string;
  whatsapp: string;
  faturamento: string;
};

export type LeadFormErrors = Partial<Record<keyof LeadFormInput, string>>;

export function validateLeadForm(input: LeadFormInput): {
  valid: boolean;
  errors: LeadFormErrors;
} {
  const errors: LeadFormErrors = {};

  if (!input.nome.trim()) {
    errors.nome = "Informe seu nome.";
  }

  const digits = input.whatsapp.replace(/\D/g, "");
  if (digits.length < 10) {
    errors.whatsapp = "Informe um WhatsApp válido.";
  }

  if (!input.faturamento.trim()) {
    errors.faturamento = "Informe quanto sua empresa fatura.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run lib/validateLeadForm.test.ts`
Expected: PASS — 4 tests passing.

- [ ] **Step 6: Create `components/sections/LeadForm.tsx`**

```tsx
"use client";

import { FormEvent, useState } from "react";
import { validateLeadForm, type LeadFormErrors } from "@/lib/validateLeadForm";

export function LeadForm() {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [faturamento, setFaturamento] = useState("");
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const result = validateLeadForm({ nome, whatsapp, faturamento });
    setErrors(result.errors);
    if (result.valid) {
      setSubmitted(true);
    }
  }

  return (
    <section
      id="lead-form"
      className="mx-auto max-w-[1600px] px-8 py-24 md:px-16"
    >
      <div className="mx-auto max-w-lg rounded-lg border border-nova-gray-200 bg-nova-white p-8">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-nova-black">
          Quero ativar minha base pelo WhatsApp
        </h2>

        {submitted ? (
          <p className="mt-6 text-base text-nova-gray-600">
            Recebemos seus dados. Nosso time vai entrar em contato em breve.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
            <div>
              <label htmlFor="nome" className="text-sm font-medium text-nova-gray-700">
                Nome
              </label>
              <input
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="mt-1 h-11 w-full rounded-md border border-nova-gray-300 px-3 text-sm focus:border-nova-blue focus:outline-none focus:ring-[3px] focus:ring-blue-100"
              />
              {errors.nome && (
                <p className="mt-1 text-sm text-red-600">{errors.nome}</p>
              )}
            </div>

            <div>
              <label htmlFor="whatsapp" className="text-sm font-medium text-nova-gray-700">
                WhatsApp
              </label>
              <input
                id="whatsapp"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="mt-1 h-11 w-full rounded-md border border-nova-gray-300 px-3 text-sm focus:border-nova-blue focus:outline-none focus:ring-[3px] focus:ring-blue-100"
              />
              {errors.whatsapp && (
                <p className="mt-1 text-sm text-red-600">{errors.whatsapp}</p>
              )}
            </div>

            <div>
              <label htmlFor="faturamento" className="text-sm font-medium text-nova-gray-700">
                Quanto sua empresa fatura?
              </label>
              <input
                id="faturamento"
                value={faturamento}
                onChange={(e) => setFaturamento(e.target.value)}
                className="mt-1 h-11 w-full rounded-md border border-nova-gray-300 px-3 text-sm focus:border-nova-blue focus:outline-none focus:ring-[3px] focus:ring-blue-100"
              />
              {errors.faturamento && (
                <p className="mt-1 text-sm text-red-600">{errors.faturamento}</p>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 rounded-md bg-nova-black px-6 py-3 text-sm font-semibold text-nova-white transition-colors duration-200 ease-nova hover:bg-nova-gray-800"
            >
              QUERO ATIVAR MINHA BASE PELO WHATSAPP
            </button>
          </form>
        )}

        <p className="mt-6 text-xs leading-relaxed text-nova-gray-500">
          Os limites de envio dependem da conta e das regras do WhatsApp. O
          uso da plataforma deve seguir as políticas da Meta.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 7: Manual verification**

Run: `npm run dev`, scroll to the form (or click a CTA to jump to `#lead-form`).
Expected: submitting empty form shows the three error messages inline; filling all fields and submitting replaces the form with the confirmation message.

- [ ] **Step 8: Commit**

```bash
git add lib/validateLeadForm.ts lib/validateLeadForm.test.ts vitest.config.ts components/sections/LeadForm.tsx
git commit -m "feat: add validated LeadForm section with unit-tested validation"
```

---

### Task 7: Assemble final page

**Files:**
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `Hero`, `ProblemSolution`, `Pricing`, `CaseStudy`, `Reactivation`, `LeadForm` from Tasks 4–6.

- [ ] **Step 1: Finalize `app/page.tsx`**

```tsx
import { Hero } from "@/components/sections/Hero";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Pricing } from "@/components/sections/Pricing";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Reactivation } from "@/components/sections/Reactivation";
import { LeadForm } from "@/components/sections/LeadForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <Pricing />
      <CaseStudy />
      <Reactivation />
      <LeadForm />
    </main>
  );
}
```

- [ ] **Step 2: Full-page manual verification (desktop)**

Run: `npm run dev`, open `http://localhost:3000` at a desktop viewport (≥1280px).
Expected: scroll from top to bottom through all six sections in order; every reveal/counter/pin animation fires once and does not jank; both CTAs jump to the form; form validates and confirms.

- [ ] **Step 3: Mobile verification**

Open DevTools responsive mode at 375px width, reload, repeat the scroll-through.
Expected: sections stack single-column, text/buttons are legible and tappable (≥44px touch targets on inputs/buttons), no horizontal scrollbar, motion still plays but doesn't break layout (pinned CaseStudy section still releases correctly).

- [ ] **Step 4: Run full test suite and production build**

Run: `npm test`
Expected: all Vitest tests pass.

Run: `npm run build`
Expected: build completes with no type errors.

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx
git commit -m "feat: assemble full landing page"
```
