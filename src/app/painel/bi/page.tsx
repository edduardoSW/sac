"use client";

import { useMemo } from "react";
import { BarChart3, CheckCircle2, Users, Wallet } from "lucide-react";
import { useBanco } from "@/lib/db";
import { formatarDinheiro } from "@/lib/datas";
import { resumoFinanceiro } from "@/lib/financeiro";
import { CabecalhoPagina, Carregando, Cartao, Etiqueta, Vazio } from "@/components/ui";

export default function BusinessIntelligence() {
  const db = useBanco();
  const dados = useMemo(() => {
    if (!db) return null;
    const ativos = db.alunos.filter((a) => a.status === "ativo");
    const financeiro = resumoFinanceiro(db);
    const pagos = financeiro.cobrancas.filter((c) => c.statusCalculado === "pago");
    const emAtraso = financeiro.cobrancas.filter((c) => c.statusCalculado === "atrasado");
    const leads = db.leads ?? [];
    const ganhos = leads.filter((l) => l.etapa === "ganho");
    const receitaRecorrente = ativos.reduce((s, aluno) => s + (db.planos.find((p) => p.id === aluno.planoId)?.valorCentavos ?? 0), 0);
    return { ativos, pagos, emAtraso, leads, ganhos, receitaRecorrente };
  }, [db]);
  if (!dados) return <Carregando />;
  const conversao = dados.leads.length ? Math.round((dados.ganhos.length / dados.leads.length) * 100) : 0;
  const origem = [...new Set(dados.leads.map((l) => l.origem))].map((canal) => ({ canal, total: dados.leads.filter((l) => l.origem === canal).length, ganhos: dados.ganhos.filter((l) => l.origem === canal).length }));
  return <main className="w-full px-4 py-8 sm:px-6 lg:px-10"><CabecalhoPagina titulo="Business Intelligence" subtitulo="Indicadores calculados a partir dos registros da unidade" voltar={{ href: "/painel/", rotulo: "Painel" }} /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Cartao titulo="Base ativa" icone={<Users size={18} />}><p className="text-2xl font-bold">{dados.ativos.length}</p><p className="text-xs text-zinc-500">alunos ativos</p></Cartao><Cartao titulo="Receita recorrente" icone={<Wallet size={18} />}><p className="text-2xl font-bold text-emerald-700">{formatarDinheiro(dados.receitaRecorrente)}</p><p className="text-xs text-zinc-500">soma dos planos ativos</p></Cartao><Cartao titulo="Conversão comercial" icone={<BarChart3 size={18} />}><p className="text-2xl font-bold">{conversao}%</p><p className="text-xs text-zinc-500">{dados.ganhos.length} ganhos / {dados.leads.length} leads</p></Cartao><Cartao titulo="Inadimplência" icone={<CheckCircle2 size={18} />}><p className="text-2xl font-bold text-amber-700">{dados.emAtraso.length}</p><p className="text-xs text-zinc-500">cobranças em atraso</p></Cartao></div><div className="mt-5 grid gap-5 lg:grid-cols-2"><Cartao titulo="Conversão por canal"><table className="w-full text-left text-sm"><thead><tr className="border-b border-zinc-100 text-xs uppercase text-zinc-500"><th className="py-2">Canal</th><th>Leads</th><th>Ganhos</th><th>Taxa</th></tr></thead><tbody>{origem.map((item) => <tr key={item.canal} className="border-b border-zinc-100 last:border-0"><td className="py-3 font-medium">{item.canal}</td><td>{item.total}</td><td>{item.ganhos}</td><td><Etiqueta cor="azul">{item.total ? Math.round(item.ganhos / item.total * 100) : 0}%</Etiqueta></td></tr>)}</tbody></table>{!origem.length && <Vazio>Nenhum lead para analisar.</Vazio>}</Cartao><Cartao titulo="Registros que originam os KPIs"><ul className="space-y-3 text-sm"><li className="flex justify-between"><span>Cobranças pagas</span><strong>{dados.pagos.length}</strong></li><li className="flex justify-between"><span>Alunos ativos</span><strong>{dados.ativos.length}</strong></li><li className="flex justify-between"><span>Leads convertidos</span><strong>{dados.ganhos.length}</strong></li></ul><p className="mt-4 text-xs text-zinc-500">Os indicadores não usam valores fixos. Quando não existem registros, a interface exibe estado vazio.</p></Cartao></div></main>;
}
