import { KineticText } from "@/components/ui/KineticText";

export function Reactivation() {
  return (
    <section className="mx-auto max-w-[1600px] px-8 py-32 text-center md:px-16 md:py-40">
      <KineticText
        as="h2"
        className="mx-auto max-w-3xl text-[40px] font-semibold leading-tight tracking-[-0.03em] text-nova-black md:text-[56px]"
        text="Quantos clientes estão parados na sua base hoje?"
      />
      <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-nova-gray-600">
        Pessoas que já compraram de você podem estar prontas para comprar
        novamente. Você só precisa voltar a falar com elas.
      </p>
      <a
        href="#lead-form"
        className="mt-8 inline-block rounded-md bg-nova-blue px-6 py-3 text-sm font-semibold text-nova-white transition-colors duration-200 ease-nova hover:bg-nova-black"
      >
        QUERO ATIVAR MINHA BASE PELO WHATSAPP
      </a>
    </section>
  );
}
