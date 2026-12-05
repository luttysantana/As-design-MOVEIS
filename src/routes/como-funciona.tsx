import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ETAPAS } from "@/lib/site-content";
import { breadcrumb, canonical } from "@/lib/seo";

const TITLE = "Como Funciona o Móvel Planejado | AS Móveis Design";
const DESCRIPTION =
  "As 4 etapas do móvel planejado sob medida: conversa e visita com medidas, projeto e simulação, produção na marcenaria e instalação em Inhambupe-BA.";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: canonical("/como-funciona") },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: canonical("/como-funciona") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumb("Como funciona", "/como-funciona")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como funciona o projeto de móveis planejados sob medida",
          description: DESCRIPTION,
          step: ETAPAS.map((etapa, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: etapa.titulo.replace(/^\d+\.\s*/, ""),
            text: etapa.texto,
          })),
        }),
      },
    ],
  }),
  component: ComoFuncionaPage,
});

function ComoFuncionaPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Como funciona"
          title="Do primeiro contato ao móvel instalado"
          description="Um processo simples, transparente e acompanhado de perto pelo Andre em todas as etapas."
        as="h1"
          />
      </Reveal>

      <ol className="mt-12 space-y-4">
        {ETAPAS.map((etapa, i) => (
          <Reveal as="li" key={etapa.titulo} delay={i * 80}>
            <div className="relative flex gap-5 rounded-xl border border-border bg-card p-6 shadow-card">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-primary-foreground">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">
                  {etapa.titulo.replace(/^\d+\.\s*/, "")}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{etapa.texto}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-14 text-center">
        <Button asChild size="lg">
          <Link to="/simulador-ia">
            <Sparkles className="size-4" aria-hidden="true" />
            Simular com IA
          </Link>
        </Button>
        <p className="mt-4 text-sm text-muted-foreground">
          Ou fale direto com o Andre pelo{" "}
          <Link to="/contato" className="font-medium text-primary underline-offset-4 hover:underline">
            formulário de contato
          </Link>
          .
        </p>
      </Reveal>
    </div>
  );
}