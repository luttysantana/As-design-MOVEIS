# SEO on-page para pt-BR — AS Móveis Design

Objetivo: melhorar o posicionamento no Google em português (Brasil) com foco em buscas locais ("móveis planejados Inhambupe", "marcenaria sob medida Bahia") sem mudar o design nem a estrutura de 6 páginas.

## O que está faltando hoje

Verificado no projeto: nenhuma página tem `canonical` nem `og:url`, não existe `sitemap.xml`, o `robots.txt` não aponta para um sitemap e não há dados estruturados (JSON-LD) em nenhuma rota.

## O que será feito

1. **Endereço oficial das páginas**: adicionar `canonical` e `og:url` em cada uma das 6 páginas, apontando para `https://designmoveis.company/...` (o domínio do site).
2. **Sitemap e robots**: criar o `sitemap.xml` com as 6 páginas e declará-lo no `robots.txt`, para o Google encontrar tudo mais rápido.
3. **Dados estruturados (rich results)**:
   - Negócio local (nome, dono, telefones, área atendida, horário) no site todo;
   - Perguntas frequentes na página Início (já existe o bloco de FAQ);
   - Trilha de navegação (breadcrumb) nas páginas internas;
   - Serviços na página Serviços.
4. **Títulos e descrições reescritos** para cada página, com as palavras que as pessoas realmente pesquisam em pt-BR, todos com menos de 60 caracteres no título e 160 na descrição, e cada página com foco próprio (planejados, portfólio, serviços, processo, simulador IA, contato/orçamento).
5. **Imagem de compartilhamento por página**: usar a foto principal de cada página (hero da Início, foto do Andre no Contato) como `og:image`/`twitter:image` só na página correspondente.
6. **Ajustes de conteúdo leves**: reforçar cidade/região e termos-chave nos textos de introdução e nos `alt` das imagens, mantendo a leitura natural — sem repetição forçada.
7. **Idioma e localidade**: confirmar `lang="pt-BR"` e `og:locale` em todo o site (já presente na raiz) e evitar duplicação de tags.

## Detalhes técnicos

- `head()` por rota em `src/routes/index.tsx`, `portfolio.tsx`, `servicos.tsx`, `como-funciona.tsx`, `simulador-ia.tsx`, `contato.tsx`: `title`, `description`, `og:title`, `og:description`, `og:url`, `og:type` e `links: [{ rel: "canonical" }]` autorreferenciado. Canonical só nas folhas (nunca em `__root.tsx`).
- `src/routes/__root.tsx`: mantém apenas padrões globais (`viewport`, `charSet`, `og:site_name`, `og:locale`, `twitter:card`) + JSON-LD `LocalBusiness`/`Organization`. Remover o `og:image` global para não sobrescrever o de cada página.
- JSON-LD via `head().scripts` com `type: "application/ld+json"`: `LocalBusiness` na raiz, `FAQPage` na Início (a partir de `FAQ` em `src/lib/site-content.ts`), `BreadcrumbList` nas internas, `Service` em Serviços.
- Novo `public/sitemap.xml` com as 6 URLs e `Sitemap: https://designmoveis.company/sitemap.xml` no `public/robots.txt`.

## Verificação

- Typecheck e build de produção.
- Navegação automatizada nas 6 páginas conferindo título, descrição, canonical e JSON-LD válido, sem erros de console.
