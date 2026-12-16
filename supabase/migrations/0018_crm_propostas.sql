-- 0018: campos operacionais de segmentação e propostas do CRM.
-- Não aplicar em produção sem revisão e aprovação explícita.
alter table public.leads add column if not exists segmento text;
alter table public.leads add column if not exists valor_previsto_centavos integer check (valor_previsto_centavos is null or valor_previsto_centavos > 0);
alter table public.leads add column if not exists proposta_status text check (proposta_status is null or proposta_status in ('rascunho', 'enviada', 'aceita', 'recusada'));
