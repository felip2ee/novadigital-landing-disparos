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
