import { KineticText } from "@/components/ui/KineticText";
import { Counter } from "@/components/ui/Counter";

export default function Home() {
  return (
    <main className="p-8">
      <KineticText
        as="h1"
        className="text-4xl font-semibold text-nova-black"
        text="Envie milhares de mensagens pelo WhatsApp usando um único número"
      />
      <Counter to={12482} className="mt-8 block text-3xl font-semibold text-nova-blue" />
    </main>
  );
}
