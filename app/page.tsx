import { KineticText } from "@/components/ui/KineticText";

export default function Home() {
  return (
    <main className="p-8">
      <KineticText
        as="h1"
        className="text-4xl font-semibold text-nova-black"
        text="Envie milhares de mensagens pelo WhatsApp usando um único número"
      />
    </main>
  );
}
