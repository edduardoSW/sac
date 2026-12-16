"use client";
import { useMemo } from "react";
import { Megaphone, TrendingUp } from "lucide-react";
import { useBanco } from "@/lib/db";
import { formatarDinheiro } from "@/lib/datas";
import { CabecalhoPagina, Carregando, Cartao, Etiqueta, Vazio } from "@/components/ui";

export default function Marketing() {
  const db = useBanco();
  const campanhas = useMemo(() => db?.campanhasMarketing ?? [], [db]);
  if (!db) return <Carregando />;
  const leads = campanhas.reduce((s, c) => s + c.leadsGerados, 0);
  const conversoes = campanhas.reduce((s, c) => s + c.conversoes, 0);
  return <main className="w-full px-4 py-8 sm:px-6 lg:px-10"><CabecalhoPagina titulo="Marketing" subtitulo="Campanhas, aquisição e conversão por canal" voltar={{ href: "/painel/", rotulo: "Painel" }} />
    <div className="grid gap-3 sm:grid-cols-3"><Cartao titulo="Leads gerados"><p className="text-3xl font-bold">{leads}</p><p className="text-sm text-zinc-500">nas campanhas demonstrativas</p></Cartao><Cartao titulo="Conversões"><p className="text-3xl font-bold text-emerald-700">{conversoes}</p><p className="text-sm text-zinc-500">leads convertidos</p></Cartao><Cartao titulo="Taxa de conversão" icone={<TrendingUp size={18} />}><p className="text-3xl font-bold">{leads ? Math.round(conversoes / leads * 100) : 0}%</p><p className="text-sm text-zinc-500">base total</p></Cartao></div>
    <div className="mt-5 grid gap-4 md:grid-cols-2">{campanhas.map((c) => <Cartao key={c.id} titulo={<span className="flex items-center gap-2"><Megaphone size={18} />{c.nome}</span>} acao={<Etiqueta cor={c.status === "ativa" ? "verde" : "amarelo"}>{c.status}</Etiqueta>}><p className="text-sm text-zinc-500">Canal: {c.canal} · {c.leadsGerados} leads · {c.conversoes} conversões</p><div className="mt-3 flex justify-between text-sm"><span>Investimento</span><strong>{formatarDinheiro(c.investimentoCentavos)}</strong></div></Cartao>)}{!campanhas.length && <Vazio>Nenhuma campanha cadastrada.</Vazio>}</div>
  </main>;
}
