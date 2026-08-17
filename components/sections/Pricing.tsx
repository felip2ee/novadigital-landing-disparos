import { Counter } from "@/components/ui/Counter";
import { KineticText } from "@/components/ui/KineticText";

const priceExamples = [
  { messages: 1000, cost: 40 },
  { messages: 10000, cost: 400 },
  { messages: 30000, cost: 1200 },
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
