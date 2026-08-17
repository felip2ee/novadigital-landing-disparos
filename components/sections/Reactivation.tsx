import { KineticText } from "@/components/ui/KineticText";

export function Reactivation() {
  return (
    <section className="bg-nova-blue px-8 py-32 text-center text-nova-white md:px-16 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <KineticText
          as="h2"
          className="mx-auto max-w-3xl text-[40px] font-semibold leading-tight tracking-[-0.03em] text-nova-white md:text-[56px]"
          text="Quantos clientes estão parados na sua base hoje?"
        />
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-nova-white/80">
          Pessoas que já compraram de você podem estar prontas para comprar
          novamente. Você só precisa voltar a falar com elas.
        </p>
        <a
          href="#lead-form"
          className="mt-8 inline-block rounded-md bg-nova-white px-6 py-3 text-sm font-semibold text-nova-blue transition-colors duration-200 ease-nova hover:bg-nova-black hover:text-nova-white"
        >
          QUERO ATIVAR MINHA BASE PELO WHATSAPP
        </a>
      </div>
    </section>
  );
}
