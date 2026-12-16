"use client";

import { useMemo, useState } from "react";
import { ArrowDownCircle, ArrowUpCircle, Landmark, Plus, Wallet } from "lucide-react";
import { alterar, useBanco } from "@/lib/db";
import { dataISO, formatarDinheiro, novoId } from "@/lib/datas";
import { Botao, CabecalhoPagina, Campo, Carregando, Cartao, Etiqueta, Vazio, avisar, estiloInput } from "@/components/ui";
import type { MovimentoFinanceiro, TipoMovimentoFinanceiro } from "@/lib/tipos";

const hoje = () => dataISO(new Date());

export default function Financeiro() {
  const db = useBanco();
  const [aberto, setAberto] = useState(false);
  const [tipo, setTipo] = useState<TipoMovimentoFinanceiro>("despesa");
  const [descricao, setDescricao] = useState("");
  const [categoria, setCategoria] = useState("Operação");
  const [centroCusto, setCentroCusto] = useState("Operação");
  const [valor, setValor] = useState("");
  const [vencimento, setVencimento] = useState(hoje());
  const [erro, setErro] = useState("");

  const movimentos = useMemo(() => db?.movimentosFinanceiros ?? [], [db]);
  const cobrancas = db?.cobrancas ?? [];
  const recebido = cobrancas.filter((c) => c.status === "pago").reduce((s, c) => s + c.valorCentavos, 0) + movimentos.filter((m) => m.tipo === "receita" && m.status === "realizado").reduce((s, m) => s + m.valorCentavos, 0);
  const inadimplente = cobrancas.filter((c) => c.status === "atrasado").reduce((s, c) => s + c.valorCentavos, 0);
  const despesas = movimentos.filter((m) => m.tipo === "despesa" && m.status !== "cancelado").reduce((s, m) => s + m.valorCentavos, 0);
  const resultado = recebido - despesas;
  const porCategoria = useMemo(() => [...new Set(movimentos.map((m) => m.categoria))].map((nome) => ({ nome, total: movimentos.filter((m) => m.categoria === nome && m.status !== "cancelado").reduce((s, m) => s + (m.tipo === "despesa" ? -m.valorCentavos : m.valorCentavos), 0) })), [movimentos]);

  if (!db) return <Carregando />;

  async function salvarMovimento(e: React.FormEvent) {
    e.preventDefault(); setErro("");
    const centavos = Math.round(Number(valor.replace(",", ".")) * 100);
    if (!descricao.trim() || !Number.isFinite(centavos) || centavos <= 0) { setErro("Informe descrição e um valor maior que zero."); return; }
    const item: MovimentoFinanceiro = { id: novoId(), tipo, descricao: descricao.trim(), categoria, centroCusto, valorCentavos: centavos, competencia: vencimento, vencimento, status: "previsto", recorrente: false };
    const ok = await alterar((atual) => ({ ...atual, movimentosFinanceiros: [...(atual.movimentosFinanceiros ?? []), item] }));
    if (!ok) { setErro("Não foi possível salvar o lançamento."); return; }
    setDescricao(""); setValor(""); setAberto(false); avisar("Lançamento criado");
  }

  async function atualizarStatus(id: string, status: MovimentoFinanceiro["status"]) {
    await alterar((atual) => ({ ...atual, movimentosFinanceiros: (atual.movimentosFinanceiros ?? []).map((m) => m.id === id ? { ...m, status } : m) }));
    avisar(status === "realizado" ? "Lançamento conciliado" : "Lançamento atualizado");
  }

  return <main className="w-full px-4 py-8 sm:px-6 lg:px-10">
    <CabecalhoPagina titulo="Financeiro" subtitulo="Contas a pagar, receber, fluxo de caixa e DRE da unidade" acao={<Botao onClick={() => setAberto((v) => !v)} icone={<Plus size={17} />}>Novo lançamento</Botao>} voltar={{ href: "/painel/", rotulo: "Painel" }} />
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Cartao titulo="Receitas realizadas" icone={<ArrowUpCircle size={18} />}><p className="text-2xl font-bold text-emerald-700">{formatarDinheiro(recebido)}</p><p className="text-xs text-zinc-500">cobranças + outros recebimentos</p></Cartao><Cartao titulo="Despesas"><p className="text-2xl font-bold text-rose-700">{formatarDinheiro(despesas)}</p><p className="text-xs text-zinc-500">previstas e realizadas</p></Cartao><Cartao titulo="Resultado gerencial" icone={<Wallet size={18} />}><p className={`text-2xl font-bold ${resultado >= 0 ? "text-emerald-700" : "text-rose-700"}`}>{formatarDinheiro(resultado)}</p><p className="text-xs text-zinc-500">receitas menos despesas</p></Cartao><Cartao titulo="Inadimplência" icone={<ArrowDownCircle size={18} />}><p className="text-2xl font-bold text-amber-700">{formatarDinheiro(inadimplente)}</p><p className="text-xs text-zinc-500">cobranças em atraso</p></Cartao></div>
    {aberto && <Cartao className="mt-5" titulo="Novo lançamento" icone={<Landmark size={18} />}><form onSubmit={(e) => void salvarMovimento(e)} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Campo rotulo="Tipo"><select className={estiloInput} value={tipo} onChange={(e) => setTipo(e.target.value as TipoMovimentoFinanceiro)}><option value="despesa">Despesa</option><option value="receita">Receita</option></select></Campo><Campo rotulo="Descrição"><input className={estiloInput} value={descricao} onChange={(e) => setDescricao(e.target.value)} required /></Campo><Campo rotulo="Categoria"><input className={estiloInput} value={categoria} onChange={(e) => setCategoria(e.target.value)} required /></Campo><Campo rotulo="Centro de custo"><input className={estiloInput} value={centroCusto} onChange={(e) => setCentroCusto(e.target.value)} required /></Campo><Campo rotulo="Valor (R$)"><input className={estiloInput} inputMode="decimal" value={valor} onChange={(e) => setValor(e.target.value)} placeholder="0,00" required /></Campo><Campo rotulo="Vencimento"><input className={estiloInput} type="date" value={vencimento} onChange={(e) => setVencimento(e.target.value)} required /></Campo><div className="flex items-end gap-2"><Botao type="submit">Salvar</Botao><Botao variante="secundario" type="button" onClick={() => setAberto(false)}>Cancelar</Botao></div>{erro && <p role="alert" className="text-sm text-rose-700 sm:col-span-2 lg:col-span-4">{erro}</p>}</form></Cartao>}
    <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_.8fr]"><Cartao titulo="Lançamentos"><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-zinc-100 text-xs uppercase text-zinc-500"><th className="py-2">Descrição</th><th>Categoria</th><th>Vencimento</th><th>Valor</th><th>Status</th><th /></tr></thead><tbody>{movimentos.map((m) => <tr key={m.id} className="border-b border-zinc-100 last:border-0"><td className="py-3 font-medium">{m.descricao}</td><td className="text-zinc-500">{m.categoria} · {m.centroCusto}</td><td className="text-zinc-500">{m.vencimento}</td><td className={m.tipo === "receita" ? "text-emerald-700" : "text-rose-700"}>{m.tipo === "receita" ? "+" : "-"}{formatarDinheiro(m.valorCentavos)}</td><td><Etiqueta cor={m.status === "realizado" ? "verde" : m.status === "cancelado" ? "vermelho" : "amarelo"}>{m.status}</Etiqueta></td><td>{m.status === "previsto" && <Botao tamanho="sm" variante="secundario" onClick={() => void atualizarStatus(m.id, "realizado")}>Conciliar</Botao>}</td></tr>)}</tbody></table></div>{!movimentos.length && <Vazio>Nenhum lançamento cadastrado.</Vazio>}</Cartao><Cartao titulo="DRE por categoria"><ul className="space-y-3">{porCategoria.map((item) => <li key={item.nome} className="flex items-center justify-between border-b border-zinc-100 pb-2 text-sm last:border-0"><span>{item.nome}</span><strong className={item.total >= 0 ? "text-emerald-700" : "text-rose-700"}>{formatarDinheiro(item.total)}</strong></li>)}</ul>{!porCategoria.length && <Vazio>Nenhum dado financeiro.</Vazio>}<p className="mt-4 text-xs text-zinc-500">Valores calculados dos lançamentos e cobranças persistidos; a demo não se conecta a um gateway de pagamento.</p></Cartao></div>
  </main>;
}
