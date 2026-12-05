# Renomear a marca para "AS Móveis Design"

Objetivo: trocar o nome da marca em todo o site de "AS Móveis Sob Medida" / "AS Móveis" para **AS Móveis Design**, mantendo exatamente a mesma estrutura de 6 páginas, o mesmo conteúdo e o design atual.

## O que muda

- Nome central da marca passa a ser "AS Móveis Design".
- Cabeçalho: texto do logotipo "AS Móveis Design".
- Rodapé: nome da marca e copyright "© 2026 AS Móveis Design — Andre Santana".
- Mensagem padrão do WhatsApp: "Olá, Andre! Vi o site da AS Móveis Design e gostaria de um orçamento."
- Títulos e descrições (SEO) das 6 páginas: Início, Portfólio, Serviços, Como Funciona, Simulador IA e Contato — cada um mantém seu foco, apenas com o novo nome.
- `og:site_name` e metadados sociais atualizados.

## O que não muda

- Paleta (branco, texto #0B0F19, dourado #C9973D, madeira #7A4E2D), tipografia e animações.
- Rotas, textos de serviços/portfólio/FAQ, foto do Andre, telefones (75) 99202-3578 e (75) 99821-9890.
- Fluxo do Simulador IA.

## Detalhes técnicos

- `src/lib/brand.ts`: `BRAND.name` → "AS Móveis Design"; mensagem padrão de `whatsappLink` passa a usar `BRAND.name`.
- `src/components/site/Header.tsx` e `Footer.tsx`: usar `BRAND.name` em vez de texto fixo.
- `src/routes/__root.tsx`, `index.tsx`, `portfolio.tsx`, `servicos.tsx`, `como-funciona.tsx`, `simulador-ia.tsx`, `contato.tsx`: atualizar `title`, `description`, `og:*` e `twitter:*` com o novo nome, mantendo cada título abaixo de 60 caracteres.

## Verificação

- Typecheck e build de produção.
- Navegação automatizada nas 6 páginas conferindo o novo nome no header/rodapé e nos títulos, sem erros de console.