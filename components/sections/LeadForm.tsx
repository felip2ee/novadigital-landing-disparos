"use client";

import { FormEvent, useState } from "react";
import { validateLeadForm, type LeadFormErrors } from "@/lib/validateLeadForm";

export function LeadForm() {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [faturamento, setFaturamento] = useState("");
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const result = validateLeadForm({ nome, whatsapp, faturamento });
    setErrors(result.errors);
    if (result.valid) {
      setSubmitted(true);
    }
  }

  return (
    <section
      id="lead-form"
      className="mx-auto max-w-[1600px] px-8 py-24 md:px-16"
    >
      <div className="mx-auto max-w-lg rounded-lg border border-nova-gray-200 bg-nova-white p-8">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-nova-black">
          Quero ativar minha base pelo WhatsApp
        </h2>

        {submitted ? (
          <p className="mt-6 text-base text-nova-gray-600">
            Recebemos seus dados. Nosso time vai entrar em contato em breve.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
            <div>
              <label htmlFor="nome" className="text-sm font-medium text-nova-gray-700">
                Nome
              </label>
              <input
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="mt-1 h-11 w-full rounded-lg border border-nova-gray-300 px-3 text-sm focus:border-nova-blue focus:outline-none focus:ring-[3px] focus:ring-blue-100"
              />
              {errors.nome && (
                <p className="mt-1 text-sm text-red-600" role="alert">{errors.nome}</p>
              )}
            </div>

            <div>
              <label htmlFor="whatsapp" className="text-sm font-medium text-nova-gray-700">
                WhatsApp
              </label>
              <input
                id="whatsapp"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="mt-1 h-11 w-full rounded-lg border border-nova-gray-300 px-3 text-sm focus:border-nova-blue focus:outline-none focus:ring-[3px] focus:ring-blue-100"
              />
              {errors.whatsapp && (
                <p className="mt-1 text-sm text-red-600" role="alert">{errors.whatsapp}</p>
              )}
            </div>

            <div>
              <label htmlFor="faturamento" className="text-sm font-medium text-nova-gray-700">
                Quanto sua empresa fatura?
              </label>
              <input
                id="faturamento"
                value={faturamento}
                onChange={(e) => setFaturamento(e.target.value)}
                className="mt-1 h-11 w-full rounded-lg border border-nova-gray-300 px-3 text-sm focus:border-nova-blue focus:outline-none focus:ring-[3px] focus:ring-blue-100"
              />
              {errors.faturamento && (
                <p className="mt-1 text-sm text-red-600" role="alert">{errors.faturamento}</p>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 rounded-md bg-nova-black px-6 py-3 text-sm font-semibold text-nova-white transition-colors duration-200 ease-nova hover:bg-nova-gray-800"
            >
              QUERO ATIVAR MINHA BASE PELO WHATSAPP
            </button>
          </form>
        )}

        <p className="mt-6 text-xs leading-relaxed text-nova-gray-500">
          Os limites de envio dependem da conta e das regras do WhatsApp. O
          uso da plataforma deve seguir as políticas da Meta.
        </p>
      </div>
    </section>
  );
}
