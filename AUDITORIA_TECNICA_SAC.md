# Auditoria técnica do SAC ACEX

Atualização: 16/12/2026 · branch `codex/auditoria-tecnica-saas`

## Resultado desta etapa

| Área | Evidência | Estado |
| --- | --- | --- |
| Autenticação Supabase | `src/lib/supabase/auth.ts`, `0005` e RLS existentes | Implementação existente auditada; validação E2E contra projeto real depende de credenciais |
| Demonstração | `src/lib/db.ts`, `src/lib/seed.ts`, isolamento por `localStorage` | Mantida isolada do Supabase |
| CRM | `src/lib/crm.ts`, `src/app/painel/crm/page.tsx` | Corrigida conversão sem data válida e prevenção de `NaN anos`; normalização de contato existente |
| Financeiro/BI | `src/lib/financeiro.ts` | Nova fonte única para status, inadimplência e receitas; evita duplicidade de mensalidades |
| Testes financeiros | `src/lib/__tests__/financeiro.test.ts` | 2 testes de regressão adicionados |
| Migrations | `0017_erp_financeiro.sql`, `0018_crm_propostas.sql` | Criadas no repositório; não aplicadas em produção sem autorização |
| Integrações externas | gateway, WhatsApp, Wellhub, Totalpass | Dependem de credenciais/API e permanecem documentadas como bloqueio |

## Problemas confirmados

1. A conversão de lead criava `nascimento: ""`; componentes que calculavam idade exibiam `NaN anos`.
2. O painel aplicava `statusCobranca()` por vencimento, enquanto Financeiro e BI consultavam diretamente `cobranca.status`, permitindo divergência de inadimplência.
3. O resumo financeiro somava cobranças e um lançamento de mensalidades que representava a mesma receita.

## Correções implementadas

- `idade()` agora trata datas ausentes ou inválidas sem produzir `NaN`; a ficha exibe “Data de nascimento pendente”.
- Conversão CRM exige data de nascimento válida antes de persistir o aluno.
- `src/lib/financeiro.ts` centraliza cobranças calculadas, receitas previstas/recebidas/vencidas, despesas e resultado.
- Financeiro e BI passaram a usar a mesma função; lançamentos da categoria Mensalidades não são somados novamente às cobranças.
- Testes cobrem inadimplência por vencimento e prevenção de duplicidade.

## Validação executada

```text
ESLint: aprovado
TypeScript --noEmit: aprovado
Vitest: 13 arquivos / 66 testes aprovados
```

O build de produção deve ser executado antes do PR desta etapa. Testes E2E com Playwright e validação contra Supabase real ainda dependem de ambiente/credenciais configurados.

## Pendências explícitas

- Criar/adaptar tabelas e mapeamentos reais para Marketing, Automações e Atendimento; as telas demonstrativas anteriores não são persistência de produção.
- Implementar fila idempotente de automações e histórico de execuções no backend.
- Completar fluxos reais de chamados, campanhas e permissões por registro.
- Validar RLS com duas academias e profissionais diferentes em ambiente Supabase de teste/produção autorizado.
- Executar migrations `0017` e `0018` somente com autorização explícita do Eduardo.
- Configurar gateway, canais de comunicação, Wellhub/Totalpass e Playwright em CI.

Nenhuma chave, service role ou dado pessoal real foi incluído no código ou nos testes.
