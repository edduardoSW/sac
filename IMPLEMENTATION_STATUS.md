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
