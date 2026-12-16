"use client";
import { useMemo } from "react";
import { Headphones, MessageCircle } from "lucide-react";
import { alterar, useBanco } from "@/lib/db";
import { CabecalhoPagina, Botao, Carregando, Cartao, Etiqueta, Vazio, avisar } from "@/components/ui";
import type { TicketAtendimento } from "@/lib/tipos";
export default function Atendimento() {
  const db = useBanco(); const tickets = useMemo(() => db?.ticketsAtendimento ?? [], [db]);
  if (!db) return <Carregando />;
  async function resolver(ticket: TicketAtendimento) { await alterar((atual) => ({ ...atual, ticketsAtendimento: (atual.ticketsAtendimento ?? []).map((t) => t.id === ticket.id ? { ...t, status: "resolvido" as const, ultimaAtualizacao: new Date().toISOString() } : t) })); avisar("Atendimento atualizado"); }
  return <main className="w-full px-4 py-8 sm:px-6 lg:px-10"><CabecalhoPagina titulo="Central de Atendimento" subtitulo="Fila unificada de solicitações da academia" voltar={{ href: "/painel/", rotulo: "Painel" }} /><div className="grid gap-4 md:grid-cols-2">{tickets.map((t) => <Cartao key={t.id} titulo={<span className="flex items-center gap-2"><Headphones size={18} />{t.assunto}</span>} acao={<Etiqueta cor={t.status === "resolvido" ? "verde" : t.prioridade === "alta" ? "vermelho" : "amarelo"}>{t.status}</Etiqueta>}><p className="text-sm text-zinc-600">{t.solicitante} · {t.canal} · prioridade {t.prioridade}</p><div className="mt-4 flex items-center justify-between"><span className="text-xs text-zinc-500">Atualizado em {t.ultimaAtualizacao.slice(0, 10)}</span>{t.status !== "resolvido" && <Botao tamanho="sm" variante="secundario" icone={<MessageCircle size={15} />} onClick={() => void resolver(t)}>Marcar resolvido</Botao>}</div></Cartao>)}{!tickets.length && <Vazio>Nenhum atendimento na fila.</Vazio>}</div></main>;
}
