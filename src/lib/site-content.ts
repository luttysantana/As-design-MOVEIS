import closet from "@/assets/portfolio-closet.jpg";
import painelTv from "@/assets/portfolio-painel-tv.jpg";
import quarto from "@/assets/portfolio-quarto.jpg";
import homeOffice from "@/assets/portfolio-home-office.jpg";
import recepcao from "@/assets/portfolio-recepcao.jpg";
import areaServico from "@/assets/portfolio-area-servico.jpg";
import salaReuniao from "@/assets/portfolio-sala-reuniao.jpg";
import cozinha from "@/assets/hero-cozinha.jpg";

export type Categoria = "casa" | "escritorio";

export type Projeto = {
  id: string;
  titulo: string;
  categoria: Categoria;
  tags: string[];
  descricao: string;
  imagem: string;
  detalhe: string;
};

export const PROJETOS: Projeto[] = [
  {
    id: "cozinha-planejada-nogueira",
    titulo: "Cozinha planejada em nogueira",
    categoria: "casa",
    tags: ["Cozinha", "Clean & Moderno", "Ilha central"],
    descricao: "Marcenaria completa com ilha, torre de fornos e iluminação embutida.",
    imagem: cozinha,
    detalhe:
      "Projeto executado com lâmina de nogueira, bancada em quartzo claro e fitas de LED nos nichos. Todas as gavetas com corrediças de fechamento suave e ferragens de alto tráfego.",
  },
  {
    id: "closet-carvalho",
    titulo: "Closet em carvalho natural",
    categoria: "casa",
    tags: ["Closet", "Armário", "Iluminação LED"],
    descricao: "Closet aberto com prateleiras, gaveteiros e sapateira integrada.",
    imagem: closet,
    detalhe:
      "Aproveitamento total do pé-direito, com módulos calculados para camisas, calças e bolsas. Iluminação em cada prateleira e gaveteiros com puxadores embutidos.",
  },
  {
    id: "painel-tv-ripado",
    titulo: "Painel de TV ripado com rack suspenso",
    categoria: "casa",
    tags: ["Painel/TV", "Rack", "Sala de estar"],
    descricao: "Painel ripado do chão ao teto com rack suspenso e passagem de cabos.",
    imagem: painelTv,
    detalhe:
      "Ripas em madeira maciça com acabamento acetinado, rack suspenso com gavetões e infraestrutura completa para som e cabos escondidos.",
  },
  {
    id: "quarto-planejado",
    titulo: "Quarto planejado com cabeceira integrada",
    categoria: "casa",
    tags: ["Quarto", "Guarda-roupa", "Cabeceira"],
    descricao: "Guarda-roupa até o teto, cabeceira e criados-mudos suspensos.",
    imagem: quarto,
    detalhe:
      "Solução pensada para quarto compacto: portas de correr, cabeceira estofada com laterais em madeira e nichos iluminados nos criados-mudos.",
  },
  {
    id: "area-servico",
    titulo: "Área de serviço planejada",
    categoria: "casa",
    tags: ["Área de serviço", "Armário", "Bancada"],
    descricao: "Armários altos, bancada resistente e espaço para lavar e secar.",
    imagem: areaServico,
    detalhe:
      "Módulos com tratamento contra umidade, tampo em granito e organização vertical para produtos de limpeza e roupas.",
  },
  {
    id: "home-office-residencial",
    titulo: "Home office sob medida",
    categoria: "escritorio",
    tags: ["Home office", "Mesa", "Estante"],
    descricao: "Mesa em L, estante aberta e gaveteiros para o trabalho em casa.",
    imagem: homeOffice,
    detalhe:
      "Bancada com altura ergonômica, passagem de cabos, gaveteiro com chave e estantes moduladas para livros e arquivos.",
  },
  {
    id: "recepcao-corporativa",
    titulo: "Recepção corporativa",
    categoria: "escritorio",
    tags: ["Recepção", "Industrial", "Balcão"],
    descricao: "Balcão de atendimento e estações de trabalho para equipe.",
    imagem: recepcao,
    detalhe:
      "Balcão com estrutura metálica aparente e revestimento em madeira clara, combinado com estações de trabalho padronizadas.",
  },
  {
    id: "sala-reuniao",
    titulo: "Sala de reunião com marcenaria integrada",
    categoria: "escritorio",
    tags: ["Sala de reunião", "Mesa", "Painéis"],
    descricao: "Mesa ampla, painéis acústicos em madeira e armários fechados.",
    imagem: salaReuniao,
    detalhe:
      "Mesa de reunião em madeira maciça com caixa de tomadas central, parede revestida em madeira e armários para materiais.",
  },
];

export const SERVICOS_CASA = [
  {
    titulo: "Cozinhas planejadas",
    texto: "Do layout à ferragem: ilhas, torres, despensas e bancadas que aproveitam cada centímetro.",
  },
  {
    titulo: "Quartos e guarda-roupas",
    texto: "Guarda-roupas até o teto, cabeceiras, criados-mudos e soluções para quartos compactos.",
  },
  {
    titulo: "Closets e armários",
    texto: "Organização interna sob medida para roupas, calçados, bolsas e acessórios.",
  },
  {
    titulo: "Painéis de TV e racks",
    texto: "Painéis ripados, racks suspensos e infraestrutura de cabos para a sala de estar.",
  },
  {
    titulo: "Bancadas e mesas",
    texto: "Mesas de jantar, bancadas de apoio e tampos em madeira com acabamento durável.",
  },
  {
    titulo: "Áreas de serviço e banheiros",
    texto: "Marcenaria com tratamento para umidade, gabinetes e organização vertical.",
  },
];

export const SERVICOS_ESCRITORIO = [
  {
    titulo: "Home office",
    texto: "Mesas em L, estantes e gaveteiros pensados para produtividade e conforto.",
  },
  {
    titulo: "Recepções e balcões",
    texto: "Balcões de atendimento com a identidade visual da sua empresa.",
  },
  {
    titulo: "Estações de trabalho",
    texto: "Postos padronizados, divisórias e organização de cabos para equipes.",
  },
  {
    titulo: "Salas de reunião",
    texto: "Mesas amplas, painéis em madeira e armazenamento fechado.",
  },
  {
    titulo: "Armários corporativos",
    texto: "Arquivos, lockers e armários altos com fechamento seguro.",
  },
  {
    titulo: "Lojas e comércios",
    texto: "Expositores, prateleiras e caixas sob medida para o seu ponto de venda.",
  },
];

export const ETAPAS = [
  {
    titulo: "1. Conversa e visita",
    texto: "Entendemos o ambiente, o uso do dia a dia e o seu orçamento. Medimos tudo no local.",
  },
  {
    titulo: "2. Projeto e simulação",
    texto: "Você recebe o projeto com medidas, acabamentos e uma prévia visual do resultado.",
  },
  {
    titulo: "3. Produção na marcenaria",
    texto: "Cortes, montagem e acabamento feitos com materiais selecionados e controle de qualidade.",
  },
  {
    titulo: "4. Instalação e ajustes",
    texto: "Montagem no local, regulagem de portas e gavetas, limpeza e garantia do serviço.",
  },
];

export const FAQ = [
  {
    q: "Quais cidades vocês atendem?",
    a: "Atendemos Inhambupe-BA e cidades ao redor na Bahia. Para outras regiões, fale com a gente pelo WhatsApp que avaliamos a viagem.",
  },
  {
    q: "Quanto tempo leva do projeto à instalação?",
    a: "Depende do tamanho do móvel. Projetos pequenos ficam prontos em cerca de 2 semanas; cozinhas e closets completos costumam levar de 4 a 6 semanas.",
  },
  {
    q: "Como funciona o orçamento?",
    a: "O orçamento é gratuito. Fazemos a visita, tiramos as medidas e enviamos a proposta com materiais, acabamentos e valores detalhados.",
  },
  {
    q: "Quais materiais e acabamentos vocês trabalham?",
    a: "MDF de alta qualidade, lâminas de madeira, madeira maciça, laca, vidro e ferragens com fechamento suave. Também unimos estilos diferentes no mesmo projeto.",
  },
  {
    q: "O Simulador IA substitui o projeto técnico?",
    a: "Não. Ele é uma prévia visual para ajudar você a decidir o estilo. O projeto executivo com medidas reais é feito pelo Andre depois da visita.",
  },
  {
    q: "Vocês fazem móveis para escritório e comércio?",
    a: "Sim. Recepções, estações de trabalho, salas de reunião, armários corporativos e expositores para lojas.",
  },
  {
    q: "Existe garantia?",
    a: "Sim. Todos os móveis têm garantia de montagem e ferragens, com suporte direto com o Andre em caso de ajustes.",
  },
];