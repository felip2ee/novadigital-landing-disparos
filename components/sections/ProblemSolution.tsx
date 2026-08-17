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
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <KineticText
            as="h2"
            className="text-[40px] font-semibold leading-tight tracking-[-0.03em] text-nova-black md:text-[56px]"
            text="Sem vários celulares, chips e números"
          />
          <p className="mt-6 max-w-lg text-base leading-relaxed text-nova-gray-600">
            Se sua empresa precisa falar com milhares de clientes pelo
            WhatsApp, você não precisa montar uma operação com vários
            aparelhos. Existe uma estrutura do próprio WhatsApp feita para
            empresas enviarem mensagens em grande escala. Ela é chamada de
            API Oficial do WhatsApp.
          </p>

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.06em] text-nova-gray-500">
            Na prática, funciona assim:
          </p>
          <p className="mt-3 max-w-lg text-lg font-semibold leading-relaxed text-nova-black">
            Sua empresa usa um único número e uma plataforma para enviar
            campanhas para milhares de clientes.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nova-blue">
              <Smartphone size={20} strokeWidth={1.5} className="text-nova-white" />
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nova-blue">
              <Ban size={20} strokeWidth={1.5} className="text-nova-white" />
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nova-black">
              <MessageSquareText size={20} strokeWidth={1.5} className="text-nova-white" />
            </div>
          </div>
        </div>

        <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-nova-gray-200 bg-nova-gray-100">
          <img
            src="/images/problem-solution.jpg"
            alt="Comparação entre múltiplos celulares bloqueados e uma plataforma única de disparo"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <p className="mt-16 text-base leading-relaxed text-nova-gray-600">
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
