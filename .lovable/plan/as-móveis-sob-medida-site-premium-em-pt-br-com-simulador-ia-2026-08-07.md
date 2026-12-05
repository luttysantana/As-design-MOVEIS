# AS móveis sob medida — site premium em pt-BR com Simulador IA

Site institucional de 6 páginas para Andre Santana (Inhambupe-BA), todo em português (pt-BR), mobile-first, com uma ferramenta de simulação de ambientes por IA.

## Identidade visual

- Fundo branco `#FFFFFF`, texto `#0B0F19`, destaque dourado `#C9973D`, bordas `#E5E7EB`, madeira `#7A4E2D` usada com parcimônia.
- Tipografia: título sans-serif de forte presença; corpo em sans-serif de alta legibilidade.
- Componentes reutilizáveis: botões (primário dourado / secundário contornado), cards com elevação no hover, divisores de seção, filtros de galeria, modal/lightbox, campos de formulário, stepper e comparador Antes/Depois com slider arrastável.
- Movimento discreto: revelação ao rolar, elevação nos cards, transição suave entre etapas, skeleton de carregamento — tudo desativado sob `prefers-reduced-motion`.

## Páginas

1. **Início** — hero (headline, subtítulo, CTA "Simular com IA" + "Pedir orçamento"), 4 benefícios, prévia do portfólio com filtros Casa/Escritório, prévia de serviços, "Como Funciona" (4 passos), teaser do simulador, FAQ com 7 perguntas, CTA final + contato.
2. **Portfólio** — galeria filtrável (Casa/Escritório) com título, tags, descrição curta e lightbox de detalhes.
3. **Serviços** — cards agrupados por ambiente (Casa / Escritório).
4. **Como Funciona** — stepper com 4 etapas.
5. **Simulador IA** — fluxo completo de 5 etapas (abaixo).
6. **Contato** — formulário, botões de WhatsApp para os dois números e nota de cobertura (Inhambupe-BA e cidades ao redor).

Header e footer iguais em todas as páginas, com os dois telefones exibidos como (75) 99202-3578 e (75) 99821-9890 — sem o "+55" na tela; os links de WhatsApp continuam usando o código internacional internamente para funcionar. Link fixo para o Simulador IA em todo o site.

## Fluxo do Simulador IA

1. **Upload** — 2 a 6 fotos, seleção de ambiente (Cozinha, Quarto, Sala, Home Office/Escritório), medida de referência opcional, aviso de privacidade (imagens apagadas após período fixo), botões Continuar/Voltar.
2. **Estilo + Intenção** — 5 estilos (Clean & Moderno, Clássico Sofisticado, Industrial, Rústico Moderno, Mistura de estilos) e 7 cards de intenção (cozinha planejada, armário/closet, painel/TV, home office, rack, bancadas/mesas, planejados sob medida).
3. **Processando** — skeleton + "Estamos preparando uma prévia do seu ambiente…"; erro: "Não foi possível gerar a simulação agora. Tente novamente ou envie mais fotos."
4. **Resultado** — comparador Antes/Depois, controles de densidade ("Mais/Menos elementos") e de cor/acabamento, botão "Salvar versão". Ajustes regeram a prévia.
5. **Salvar + Orçamento** — link do projeto gerado, formulário (Nome, Telefone, Cidade, Mensagem) e CTA "Pedir orçamento com Andre" + WhatsApp, com resumo das escolhas enviado na mensagem.

## Imagens

A foto enviada do Andre Santana entra no site como imagem real: destaque na seção "Sobre o Andre" na Início (ao lado do texto dos ~20 anos de experiência) e reaproveitada na página Contato, com `alt` em pt-BR. Publicada via CDN de assets para não pesar o projeto.

O portfólio e o hero usam imagens geradas (móveis planejados em ambientes reais), com estrutura, títulos e tags já corretos em pt-BR para troca fácil pelas fotos reais depois.

## Detalhes técnicos

- Rotas TanStack: `/`, `/portfolio`, `/servicos`, `/como-funciona`, `/simulador-ia`, `/contato`, cada uma com `head()` próprio (título, descrição, OG/Twitter) em pt-BR.
- Tokens de cor/tipografia definidos em `src/styles.css` (`@theme inline`), sem cores fixas nos componentes.
- Simulação: edição de imagem via Lovable AI (Gemini image) em rota de servidor `src/routes/api/generate-simulation.ts` com streaming; a foto enviada vai como referência junto do prompt montado a partir de ambiente + estilo + intenção + densidade + acabamento. Chave `LOVABLE_API_KEY` só no servidor.
- Validação antes da entrega: 4 rodadas de verificação — (1) build e typecheck, (2) navegação por todas as 6 rotas em mobile e desktop com captura de tela, (3) teste real do fluxo do Simulador IA (upload → estilo → geração → antes/depois → orçamento), (4) conferência final de textos em pt-BR, telefones sem "+55", links de WhatsApp e console sem erros. Cada falha encontrada é corrigida e reverificada.
- Sem banco de dados nesta versão: fotos ficam apenas no navegador durante a sessão, o "link do projeto" é gerado localmente e os pedidos de orçamento seguem por WhatsApp. Se você quiser salvar simulações e leads de forma permanente (histórico, links compartilháveis, painel do Andre), ativo o backend em uma etapa seguinte.
