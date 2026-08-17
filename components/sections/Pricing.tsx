import { Counter } from "@/components/ui/Counter";
import { KineticText } from "@/components/ui/KineticText";

const priceExamples = [
  { messages: 1000, cost: 40, featured: false },
  { messages: 10000, cost: 400, featured: true },
  { messages: 30000, cost: 1200, featured: false },
];

export function Pricing() {
  return (
    <section className="mx-auto max-w-[1600px] px-8 py-32 md:px-16 md:py-40">
      <KineticText
        as="h2"
        className="text-[40px] font-semibold leading-tight tracking-[-0.03em] text-nova-black md:text-[56px]"
        text="A partir de US$ 0,04 por mensagem"
      />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {priceExamples.map((ex) => (
          <div
            key={ex.messages}
            className={
              ex.featured
                ? "rounded-lg bg-nova-black p-6 shadow-md md:-translate-y-3"
                : "rounded-lg border border-nova-gray-200 bg-nova-white p-6"
            }
          >
            {ex.featured && (
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.06em] text-nova-blue">
                Ponto ideal
              </p>
            )}
            <Counter
              to={ex.messages}
              className={
                ex.featured
                  ? "block text-2xl font-semibold text-nova-white"
                  : "block text-2xl font-semibold text-nova-black"
              }
            />
            <p className={ex.featured ? "mt-1 text-sm text-nova-gray-400" : "mt-1 text-sm text-nova-gray-500"}>
              mensagens
            </p>
            <p
              className={
                ex.featured
                  ? "mt-4 text-3xl font-semibold tracking-[-0.03em] text-nova-white"
                  : "mt-4 text-3xl font-semibold tracking-[-0.03em] text-nova-blue"
              }
            >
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
