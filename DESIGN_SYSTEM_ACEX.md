# Design System ACEX

## Direção

O SAC usa uma linguagem editorial esportiva: superfícies off-white, contraste carvão, laranja usado para ação e foco, módulos assimétricos e títulos condensados de alto impacto.

## Tokens

- `marca-400`: `#F58A38` — destaque luminoso.
- `marca-500`: `#E85A24` — ação primária.
- `marca-700`: `#BD3917` — contraste e estados de atenção.
- `marca-900`: `#191919` — navegação, títulos e painéis estratégicos.
- fundo operacional: `#F5EFEA`.
- superfície: `#FFFFFF`.

As cores semânticas de sucesso, alerta e erro continuam separadas da identidade para preservar acessibilidade e significado operacional.

## Aplicação desta etapa

- Landing reestruturada em blocos carvão, off-white e laranja.
- Sidebar autenticada com fundo carvão, item ativo laranja e identificação de academia/usuário.
- Tokens globais substituem o azul como cor de marca nos componentes existentes.
- Tipografia editorial e superfícies com bordas/sombras discretas adicionadas sem alterar fluxos ou regras de negócio.

## Validação

- Lint, TypeScript, 66 testes e build aprovados.
- Rotas locais `/`, `/entrar/`, `/painel/`, `/painel/crm/`, `/painel/financeiro/` e `/aluno/` responderam HTTP 200.
- Playwright não está instalado no projeto e a automação nativa do navegador estava indisponível nesta sessão; a validação visual automatizada deve ser executada no CI ou em uma sessão com navegador disponível antes do aceite final.
