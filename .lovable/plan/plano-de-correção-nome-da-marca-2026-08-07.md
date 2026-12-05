# Plano de correção: nome da marca

## O que será feito

Garantir que o nome da marca em todo o site seja **"AS Móveis Design"** — referência a móveis sob medida e design de interiores, **nunca** "movies" ou qualquer associação com cinema.

## Escopo

- Revisar e corrigir, se necessário, o texto da marca em:
  - `src/lib/brand.ts`
  - `src/components/site/Header.tsx`
  - `src/components/site/Footer.tsx`
  - Metadados e títulos das 6 páginas (`src/routes/*`)
  - Mensagens pré-formatadas de contato (WhatsApp)
- Manter todo o conteúdo, estrutura de 6 páginas e funcionalidades existentes intactos.
- Validar que não haja ocorrências de "movies" no projeto.

## Validação

- Busca por "movies" no código deve retornar zero resultados.
- Build e preview devem continuar funcionando sem erros.
