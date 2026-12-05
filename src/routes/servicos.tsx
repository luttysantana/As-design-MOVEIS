import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Home, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { SERVICOS_CASA, SERVICOS_ESCRITORIO } from "@/lib/site-content";
import { BRAND } from "@/lib/brand";
import { SITE_URL, breadcrumb, canonical } from "@/lib/seo";

const TITLE = "Marcenaria Sob Medida: Serviços | AS Móveis Design";
const DESCRIPTION =
  "Cozinhas planejadas, closets, painéis de TV, home office, recepções e estações de trabalho sob medida em Inhambupe-BA e região, do projeto à instalação.";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: canonical("/servicos") },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: canonical("/servicos") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumb("Serviços", "/servicos")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Móveis planejados sob medida",
          provider: { "@id": `${SITE_URL}/#negocio` },
          areaServed: BRAND.region,
          url: canonical("/servicos"),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Serviços de marcenaria sob medida",
            itemListElement: [...SERVICOS_CASA, ...SERVICOS_ESCRITORIO].map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.titulo, description: s.texto },
            })),
          },
        }),
      },
    ],
  }),
  component: ServicosPage,
});

function Grupo({
  icon,
  titulo,
  descricao,
  itens,
}: {
  icon: React.ReactNode;
  titulo: string;
  descricao: string;
  itens: { titulo: string; texto: string }[];
}) {
  return (
    <section className="mt-16">
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-lg bg-primary/12 text-primary">
            {icon}
          </span>
          <div>
            <h2 className="text-2xl font-bold">{titulo}</h2>
            <p className="text-sm text-muted-foreground">{descricao}</p>
          </div>
        </div>
      </Reveal>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {itens.map((item, i) => (
          <Reveal as="li" key={item.titulo} delay={i * 60}>
            <div className="lift h-full rounded-xl border border-border bg-card p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold">{item.titulo}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.texto}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function ServicosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Serviços"
          title="Móveis planejados para cada ambiente"
          description="Trabalhamos com muitos estilos — clean e moderno, clássico, industrial, rústico moderno — e também misturamos estilos no mesmo projeto."
        as="h1"
          />
      </Reveal>

      <Grupo
        icon={<Home className="size-5" aria-hidden="true" />}
        titulo="Casa"
        descricao="Da cozinha ao closet, com aproveitamento total do espaço."
        itens={SERVICOS_CASA}
      />

      <Grupo
        icon={<Briefcase className="size-5" aria-hidden="true" />}
        titulo="Escritório"
        descricao="Ambientes de trabalho funcionais e com a cara da sua empresa."
        itens={SERVICOS_ESCRITORIO}
      />

      <Reveal className="mt-16 rounded-xl border border-border bg-secondary/50 p-8 text-center">
        <h2 className="text-2xl font-bold">Não sabe como o móvel vai ficar?</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
          Envie fotos do seu ambiente e veja uma prévia gerada por IA antes de decidir.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link to="/simulador-ia">
            <Sparkles className="size-4" aria-hidden="true" />
            Simular com IA
          </Link>
        </Button>
      </Reveal>
    </div>
  );
}