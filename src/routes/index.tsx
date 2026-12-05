import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PortfolioGallery } from "@/components/site/PortfolioGallery";
import { ETAPAS, FAQ, SERVICOS_CASA, SERVICOS_ESCRITORIO } from "@/lib/site-content";
import { BRAND, PHONES, whatsappLink } from "@/lib/brand";
import { OG_IMAGE, canonical } from "@/lib/seo";
import hero from "@/assets/hero-cozinha.jpg";
import andre from "@/assets/andre-santana.png.asset.json";
import {
  ArrowRight,
  Hammer,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";

const TITLE = "Móveis Planejados em Inhambupe-BA | AS Móveis Design";
const DESCRIPTION =
  "Marcenaria de móveis planejados sob medida em Inhambupe-BA: cozinhas, closets, painéis e escritório. Simule com IA e peça orçamento grátis com Andre Santana.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "móveis planejados Inhambupe, marcenaria sob medida Bahia, cozinha planejada, closet sob medida, móveis para escritório" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: canonical("/") },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

const BENEFICIOS = [
  {
    icon: Ruler,
    titulo: "Projeto sob medida",
    texto: "Medimos no local e desenhamos o móvel para o seu espaço, sem desperdício.",
  },
  {
    icon: Hammer,
    titulo: "20 anos de marcenaria",
    texto: "Experiência do Andre em cada corte, ferragem e acabamento entregue.",
  },
  {
    icon: Timer,
    titulo: "Prazo combinado",
    texto: "Cronograma definido no orçamento e acompanhamento até a instalação.",
  },
  {
    icon: ShieldCheck,
    titulo: "Garantia e suporte",
    texto: "Ajustes, regulagens e atendimento direto com quem fez o seu móvel.",
  },
];

function Index() {
  const servicos = [...SERVICOS_CASA.slice(0, 3), ...SERVICOS_ESCRITORIO.slice(0, 3)];

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium">
              <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
              Simulação de ambientes com IA
            </span>
            <h1 className="mt-5 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              Móveis sob medida que valorizam cada canto da sua casa
            </h1>
            <p className="mt-5 text-base text-muted-foreground sm:text-lg">
              Marcenaria planejada para casa e escritório em {BRAND.region}. Projeto, produção e
              instalação com {BRAND.owner} e cerca de 20 anos de experiência.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/simulador-ia">
                  <Sparkles className="size-4" aria-hidden="true" />
                  Simular com IA
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contato">Pedir orçamento</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {PHONES.map((p) => (
                <a key={p.wa} href={`tel:${p.tel}`} className="flex items-center gap-2 hover:text-foreground">
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  {p.display}
                </a>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={hero}
              alt="Cozinha planejada sob medida em madeira nogueira com ilha central, projeto da AS Móveis Design em Inhambupe-BA"
              width={1600}
              height={1104}
              className="w-full rounded-2xl border border-border object-cover shadow-lift"
            />
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFICIOS.map((b, i) => (
            <Reveal as="li" key={b.titulo} delay={i * 70}>
              <div className="lift h-full rounded-xl border border-border bg-card p-6 shadow-card">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <b.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{b.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.texto}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Sobre o Andre */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid items-center gap-10 rounded-2xl border border-border bg-secondary/40 p-6 sm:p-10 lg:grid-cols-2">
          <Reveal>
            <img
              src={andre.url}
              alt="Andre Santana, marceneiro da AS Móveis Design, apresentando amostras de madeira e o projeto de móveis planejados para um casal de clientes"
              loading="lazy"
              width={1366}
              height={768}
              className="aspect-video w-full rounded-xl border border-border object-cover shadow-card"
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Sobre o Andre
            </p>
            <h2 className="mt-3 text-3xl font-bold">Quem faz o seu móvel</h2>
            <p className="mt-4 text-muted-foreground">
              São cerca de 20 anos de marcenaria. O Andre acompanha pessoalmente cada projeto: a
              medição no local, a escolha dos materiais, a produção e a instalação. É ele quem
              apresenta as amostras, explica as opções de acabamento e ajusta o projeto até fazer
              sentido para a sua rotina.
            </p>
            <p className="mt-4 text-muted-foreground">
              Atendimento em {BRAND.region}, para casas e escritórios, em muitos estilos — do clean
              e moderno ao rústico moderno, inclusive misturando estilos.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link to="/como-funciona">
                Ver como funciona
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Portfólio */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <SectionHeading
            eyebrow="Portfólio"
            title="Projetos recentes"
            description="Filtre por ambiente e toque em um projeto para ver os detalhes."
          />
        </Reveal>
        <div className="mt-8">
          <PortfolioGallery limit={6} />
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline">
            <Link to="/portfolio">
              Ver portfólio completo
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Serviços */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <SectionHeading
              eyebrow="Serviços"
              title="O que fazemos sob medida"
              description="Casa e escritório: da cozinha planejada às estações de trabalho."
            />
          </Reveal>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicos.map((s, i) => (
              <Reveal as="li" key={s.titulo} delay={i * 60}>
                <div className="lift h-full rounded-xl border border-border bg-card p-6 shadow-card">
                  <h3 className="font-display text-lg font-semibold">{s.titulo}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.texto}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link to="/servicos">
                Ver todos os serviços
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <SectionHeading eyebrow="Como funciona" title="Quatro etapas simples" center />
        </Reveal>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ETAPAS.map((etapa, i) => (
            <Reveal as="li" key={etapa.titulo} delay={i * 70}>
              <div className="h-full rounded-xl border border-border bg-card p-6 shadow-card">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-base font-semibold">
                  {etapa.titulo.replace(/^\d+\.\s*/, "")}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{etapa.texto}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Teaser simulador */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <Reveal className="rounded-2xl border border-border bg-foreground p-8 text-background sm:p-12">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Simulador IA
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">
            Veja seu ambiente planejado antes de decidir
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-background/75 sm:text-base">
            Envie de 2 a 6 fotos do ambiente, escolha o estilo e o tipo de móvel. Em poucos
            instantes você recebe uma prévia visual em Antes/Depois para comparar ideias com o
            Andre.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link to="/simulador-ia">
              <Sparkles className="size-4" aria-hidden="true" />
              Simular com IA
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <Reveal>
          <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" center />
        </Reveal>
        <Reveal className="mt-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQ.map((item, i) => (
              <AccordionItem key={item.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-4 pb-4">
        <Reveal className="rounded-2xl border border-border bg-secondary/50 p-8 text-center sm:p-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Vamos planejar o seu móvel?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Orçamento sem compromisso. Atendemos {BRAND.region}.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/simulador-ia">
                <Sparkles className="size-4" aria-hidden="true" />
                Simular com IA
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contato">Pedir orçamento</Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {PHONES.map((p) => (
              <a
                key={p.wa}
                href={whatsappLink(p)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp {p.display}
              </a>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}