import type { BancoDados, Cobranca, MovimentoFinanceiro } from "./tipos";
import { dataISO } from "./datas";
import { statusCobranca } from "./regras";

export type CobrancaComStatus = Cobranca & { statusCalculado: Cobranca["status"] };

/** Fonte única para os estados financeiros derivados de vencimento/pagamento. */
export function cobrancasComStatus(db: Pick<BancoDados, "cobrancas">, hoje = new Date()): CobrancaComStatus[] {
  return db.cobrancas.map((c) => ({ ...c, statusCalculado: statusCobranca(c, hoje) }));
}

/** Lançamentos de mensalidade não são somados de novo: cobranças são a fonte canônica. */
export function movimentosForaDeMensalidades(movimentos: MovimentoFinanceiro[]): MovimentoFinanceiro[] {
  return movimentos.filter((m) => m.categoria.toLocaleLowerCase("pt-BR") !== "mensalidades");
}

export function resumoFinanceiro(db: Pick<BancoDados, "cobrancas" | "movimentosFinanceiros">, hoje = new Date()) {
  const cobrancas = cobrancasComStatus(db, hoje);
  const movimentos = movimentosForaDeMensalidades(db.movimentosFinanceiros ?? []);
  const mes = dataISO(hoje).slice(0, 7);
  const recebido = cobrancas.filter((c) => c.statusCalculado === "pago" && c.pagoEm?.slice(0, 7) === mes).reduce((s, c) => s + c.valorCentavos, 0)
    + movimentos.filter((m) => m.tipo === "receita" && m.status === "realizado" && m.competencia.slice(0, 7) === mes).reduce((s, m) => s + m.valorCentavos, 0);
  const previsto = cobrancas.filter((c) => c.statusCalculado === "pendente").reduce((s, c) => s + c.valorCentavos, 0)
    + movimentos.filter((m) => m.tipo === "receita" && m.status === "previsto").reduce((s, m) => s + m.valorCentavos, 0);
  const vencido = cobrancas.filter((c) => c.statusCalculado === "atrasado").reduce((s, c) => s + c.valorCentavos, 0);
  const despesasPrevistas = movimentos.filter((m) => m.tipo === "despesa" && m.status === "previsto").reduce((s, m) => s + m.valorCentavos, 0);
  const despesasRealizadas = movimentos.filter((m) => m.tipo === "despesa" && m.status === "realizado").reduce((s, m) => s + m.valorCentavos, 0);
  return { cobrancas, movimentos, recebido, previsto, vencido, despesasPrevistas, despesasRealizadas, resultado: recebido - despesasRealizadas };
}
