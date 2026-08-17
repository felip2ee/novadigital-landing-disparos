# Landing Page — Disparos em Massa WhatsApp (NovaDigital)

**Data:** 2026-08-17
**Status:** Aprovado para implementação

## Objetivo

Landing page de alta conversão para oferta de disparo em massa via WhatsApp API Oficial. 80% do tráfego é desktop — desenhar desktop-first, adaptar mobile. Muito motion editorial (scroll storytelling), ícones reais (Lucide), sem clichê "IA/futurista".

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS, tokens do `NovaDigital_Brand_System.md` (cores, radius, spacing, tipografia Inter)
- GSAP + ScrollTrigger (`@gsap/react` `useGSAP` hook) para scroll storytelling, pin, mask reveal, kinetic typography, counters
- Lucide Icons
- Projeto novo, criado do zero (`create-next-app`)

## Conteúdo

Copy fonte: `copy.md` (7 blocos). CTA final leva a formulário na própria página (não WhatsApp direto).

## Estrutura de seções

1. **Hero** — headline + subheadline + CTA. Kinetic typography reveal no load/primeiro scroll. Fundo off-white (#F7F7F5), quadrado azul (#2563EB) como assinatura de marca.
2. **Problema → Solução** — "Sem vários celulares e chips". Mask reveal de texto, ícones Lucide (phone, ban, message-square-text) ilustrando antes/depois. Números de escala (10 mil / 100 mil / 1 milhão) como kinetic counter ao entrar em viewport.
3. **Preço** — US$0,04/mensagem, exemplos (1.000/10.000/30.000 msgs). Cards com stagger reveal, números grandes estilo KPI (font-variant-numeric: tabular-nums, peso 600).
4. **Case Fast Escova** — seção pinned via ScrollTrigger. Stat "faturamento dobrou" revela em scroll. Foto real do case (prompt de imagem a ser gerado).
5. **Pergunta de reativação** — "Quantos clientes parados na sua base?" — seção curta, alto contraste preto/branco, transição de tela como quebra de ritmo antes do CTA final.
6. **Formulário final** — campos: nome, WhatsApp, faturamento (texto livre ou faixa). Card branco, borda #E8E8E5, radius 8px inputs / 12px card.

## Motion

- GSAP ScrollTrigger: pin na seção case (4), reveal de texto por linha/palavra (kinetic typography) nas seções 1 e 5, parallax leve em imagens, counters animados (10k/100k/1M e preços).
- Duração: microinterações 120–220ms (hover, botão) conforme brand; animações de scroll maiores ~600–900ms, easing `cubic-bezier(.2,.8,.2,1)`.
- Sem excesso — editorial, não "efeito de agência". Respeitar `prefers-reduced-motion`.

## Visual

- Paleta e tipografia 100% do Brand System Nova (branco/preto/cinza + azul assinatura, Inter, radius 6-16px, bordas > sombras).
- Ícones: Lucide, stroke 1.5–2px, mesma família, sem emoji.
- Imagens: geradas via prompt (usuário gera e envia) — hero background abstrato editorial, foto case Fast Escova, possível mockup de chat WhatsApp. Prompts serão entregues após aprovação do spec.

## Responsividade

- Desktop-first (1600px max-width, grid 12 col, padding 32px) já que é 80% do tráfego.
- Mobile: stack vertical, motion simplificado (menos pin, mais fade/slide simples), padding 16px, inputs 44-48px touch.

## Fora de escopo

- Integração real de envio do formulário (definir depois — placeholder de submit).
- Dark mode.
- CMS/edição de conteúdo dinâmica.

## Testagem

- Rodar `npm run dev`, abrir no browser, testar scroll completo desktop e mobile (DevTools responsive), conferir motion não trava, formulário valida campos obrigatórios.
