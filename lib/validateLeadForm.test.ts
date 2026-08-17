import { describe, expect, it } from "vitest";
import { validateLeadForm } from "./validateLeadForm";

describe("validateLeadForm", () => {
  it("passes with all fields filled", () => {
    const result = validateLeadForm({
      nome: "Ana Souza",
      whatsapp: "63999999999",
      faturamento: "50 mil por mês",
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("fails when nome is empty", () => {
    const result = validateLeadForm({
      nome: "  ",
      whatsapp: "63999999999",
      faturamento: "50 mil",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.nome).toBe("Informe seu nome.");
  });

  it("fails when whatsapp has fewer than 10 digits", () => {
    const result = validateLeadForm({
      nome: "Ana",
      whatsapp: "12345",
      faturamento: "50 mil",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.whatsapp).toBe("Informe um WhatsApp válido.");
  });

  it("fails when faturamento is empty", () => {
    const result = validateLeadForm({
      nome: "Ana",
      whatsapp: "63999999999",
      faturamento: "",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.faturamento).toBe("Informe quanto sua empresa fatura.");
  });
});
