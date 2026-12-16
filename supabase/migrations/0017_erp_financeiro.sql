-- 0017: movimentos do ERP financeiro.
-- Não aplicar em produção sem revisão e aprovação explícita.

create table if not exists public.movimentos_financeiros (
  id uuid primary key default gen_random_uuid(),
  academia_id uuid not null references public.academias(id) on delete cascade,
  tipo text not null check (tipo in ('receita', 'despesa')),
  descricao text not null,
  categoria text not null,
  centro_custo text not null,
  valor_centavos integer not null check (valor_centavos > 0),
  competencia date not null,
  vencimento date not null,
  status text not null default 'previsto' check (status in ('previsto', 'realizado', 'cancelado')),
  recorrente boolean not null default false,
  criado_em timestamptz not null default now()
);

create index if not exists movimentos_financeiros_academia_idx on public.movimentos_financeiros (academia_id, competencia desc, tipo, status);
alter table public.movimentos_financeiros enable row level security;
create policy movimentos_financeiros_academia on public.movimentos_financeiros for all to authenticated
  using (public.usuario_tem_papel(academia_id, array['dono', 'recepcao']))
  with check (public.usuario_tem_papel(academia_id, array['dono', 'recepcao']));
