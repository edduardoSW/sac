# Status de implementação

## Ciclo atual — CRM comercial

- Implementado: funil persistente de leads, conversão idempotente em aluno e primeira cobrança, histórico de interações e tarefas comerciais existentes.
- Implementado neste ciclo: pontuação comercial determinística e explicável, alerta de oportunidades abertas sem movimentação há sete dias e indicador de maior score no painel.
- Persistência: o adaptador local e o adaptador Supabase já contemplam `leads`, `interacoes_comerciais` e `tarefas_comerciais`; a migração 0016 permanece pendente de aplicação em produção.
- Segurança: a migração 0016 mantém RLS por academia e papel (`dono`/`recepcao`). Nenhuma alteração de banco foi executada nesta sessão.

## Pendências reais

- Completar edição de responsáveis, motivos de perda e follow-ups pela interface.
- Criar testes de integração contra um projeto Supabase com dados sintéticos para validar RLS entre academias.
- Implementar as próximas fases da especificação: financeiro, SAC 360°, portal do aluno, automações, BI e integrações externas.

## Validação

Os testes, lint e build devem ser executados antes do pull request. A aplicação da migração e qualquer alteração no projeto Supabase exigem aprovação explícita do Eduardo.

## Auditoria/ciclo seguinte

- Corrigido: `podeAbrir()` não bloqueia mais a sessão demo quando `NEXT_PUBLIC_SAC_DEMO=true`; sem essa variável, a sessão continua inválida em produção.
- Corrigido: `/painel/equipe/` agora possui CRUD local de colaboradores na demonstração, sem chamar Supabase.
- Implementado: `/painel/financeiro/` com contas derivadas de cobranças, lançamentos a pagar/receber, status previsto/realizado, conciliação, inadimplência, centros de custo e DRE por categoria.
- Implementado: `/painel/bi/` com KPIs calculados dos alunos, planos, cobranças e leads, incluindo conversão por canal e origem dos registros.
- Implementado: dados demo coerentes para leads, interações, tarefas comerciais e movimentos financeiros.
- Migrações pendentes: `0017_erp_financeiro.sql` e `0018_crm_propostas.sql`; nenhuma foi aplicada no Supabase de produção.

## Evidências desta etapa

- `vitest`: 64 testes aprovados.
- `eslint`: aprovado após correção da ordem dos hooks.
- `tsc --noEmit`: aprovado após geração do `.next`.
- `next build`: compilação e geração das páginas concluídas; confirmar o exit code final no CI antes do merge.
- Auditoria publicada: a URL fornecida reproduz o bloqueio em `/painel/` e `/painel/crm/` porque o deploy atual ainda contém a regra antiga; a correção está nesta branch e ainda precisa ser publicada.

## Pendências reais

- Publicar esta branch na Vercel e repetir os testes de navegador pós-deploy.
- O preview da Vercel responde, mas o acesso demo fica corretamente desabilitado quando o preview recebe credenciais Supabase; nesse caso ele deve ser testado com conta real de teste, não com localStorage. A demo pública continua condicionada a `NEXT_PUBLIC_SAC_DEMO=true` e ausência de Supabase.
- Criar rotas e persistência completas para Marketing/Automações e SAC 360°.
- Completar edição de responsáveis, motivos de perda, follow-ups e propostas na interface do CRM.
- Validar RLS entre academias em projeto Supabase com dados sintéticos.
