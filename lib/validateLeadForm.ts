export type LeadFormInput = {
  nome: string;
  whatsapp: string;
  faturamento: string;
};

export type LeadFormErrors = Partial<Record<keyof LeadFormInput, string>>;

export function validateLeadForm(input: LeadFormInput): {
  valid: boolean;
  errors: LeadFormErrors;
} {
  const errors: LeadFormErrors = {};

  if (!input.nome.trim()) {
    errors.nome = "Informe seu nome.";
  }

  const digits = input.whatsapp.replace(/\D/g, "");
  if (digits.length < 10) {
    errors.whatsapp = "Informe um WhatsApp válido.";
  }

  if (!input.faturamento.trim()) {
    errors.faturamento = "Informe quanto sua empresa fatura.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
