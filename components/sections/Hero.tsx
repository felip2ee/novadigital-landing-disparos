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
