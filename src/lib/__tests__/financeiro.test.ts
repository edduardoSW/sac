import { describe, expect, it } from "vitest";
import { resumoFinanceiro } from "../financeiro";
import { criarBancoDemo } from "../seed";

describe("resumo financeiro", () => {
  it("usa vencimento para refletir inadimplência no BI e no financeiro", () => {
    const db = criarBancoDemo(new Date("2026-12-16T12:00:00Z"));
    const resumo = resumoFinanceiro(db, new Date("2026-12-16T12:00:00Z"));
    expect(resumo.vencido).toBeGreaterThan(0);
    expect(resumo.cobrancas.filter((c) => c.statusCalculado === "atrasado").length).toBeGreaterThan(0);
  });

  it("não duplica uma receita de mensalidades já representada por cobranças", () => {
    const db = criarBancoDemo(new Date("2026-12-16T12:00:00Z"));
    const semMovimento = resumoFinanceiro({ ...db, movimentosFinanceiros: [] }, new Date("2026-12-16T12:00:00Z"));
    const comMovimento = resumoFinanceiro(db, new Date("2026-12-16T12:00:00Z"));
    expect(comMovimento.recebido - semMovimento.recebido).toBe(63250);
  });
});
