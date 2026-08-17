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
    <section className="mx-auto max-w-[1600px] px-8 py-32 md:px-16 md:py-40">
      <KineticText
        as="h2"
        className="max-w-3xl text-[40px] font-semibold leading-tight tracking-[-0.03em] text-nova-black md:text-[56px]"
        text="Sem vários celulares, chips e números"
      />
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-nova-gray-600">
        Se sua empresa precisa falar com milhares de clientes pelo WhatsApp,
        você não precisa montar uma operação com vários aparelhos. Existe uma
        estrutura do próprio WhatsApp feita para empresas enviarem mensagens
        em grande escala. Ela é chamada de API Oficial do WhatsApp.
      </p>

      <p className="mt-8 text-sm font-semibold uppercase tracking-[0.06em] text-nova-gray-500">
        Na prática, funciona assim:
      </p>
      <p className="mt-3 max-w-2xl text-lg font-semibold leading-relaxed text-nova-black">
        Sua empresa usa um único número e uma plataforma para enviar campanhas para milhares de clientes.
      </p>

      <div className="mt-8 flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-nova-gray-200 bg-nova-white">
          <Smartphone size={20} strokeWidth={1.5} className="text-nova-gray-500" />
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-nova-gray-200 bg-nova-white">
          <Ban size={20} strokeWidth={1.5} className="text-nova-gray-500" />
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-nova-gray-200 bg-nova-white">
          <MessageSquareText size={20} strokeWidth={1.5} className="text-nova-blue" />
        </div>
      </div>

      <p className="mt-12 text-base leading-relaxed text-nova-gray-600">
        Dependendo do limite liberado para sua conta, é possível escalar para:
      </p>

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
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
