"use client";
import { useMemo } from "react";
import { Bot, Zap } from "lucide-react";
import { alterar, useBanco } from "@/lib/db";
import { CabecalhoPagina, Botao, Carregando, Cartao, Etiqueta, Vazio, avisar } from "@/components/ui";
import type { Automacao } from "@/lib/tipos";
export default function Automacoes() {
  const db = useBanco(); const itens = useMemo(() => db?.automacoes ?? [], [db]);
  if (!db) return <Carregando />;
  async function alternar(item: Automacao) { await alterar((atual) => ({ ...atual, automacoes: (atual.automacoes ?? []).map((a) => a.id === item.id ? { ...a, ativa: !a.ativa } : a) })); avisar(item.ativa ? "Automação pausada" : "Automação ativada"); }
  return <main className="w-full px-4 py-8 sm:px-6 lg:px-10"><CabecalhoPagina titulo="Automações" subtitulo="Gatilhos operacionais para a jornada da academia" voltar={{ href: "/painel/", rotulo: "Painel" }} /><div className="grid gap-4 md:grid-cols-2">{itens.map((a) => <Cartao key={a.id} titulo={<span className="flex items-center gap-2"><Bot size={18} />{a.nome}</span>} acao={<Etiqueta cor={a.ativa ? "verde" : "zinc"}>{a.ativa ? "ativa" : "pausada"}</Etiqueta>}><p className="text-sm text-zinc-500">Quando: <strong>{a.gatilho.replaceAll("_", " ")}</strong> · ação: {a.acao.replaceAll("_", " ")}</p><div className="mt-4 flex items-center justify-between"><span className="text-xs text-zinc-500">Última execução: {a.ultimaExecucao ?? "nunca"}</span><Botao tamanho="sm" variante="secundario" icone={<Zap size={15} />} onClick={() => void alternar(a)}>{a.ativa ? "Pausar" : "Ativar"}</Botao></div></Cartao>)}{!itens.length && <Vazio>Nenhuma automação configurada.</Vazio>}</div></main>;
}
