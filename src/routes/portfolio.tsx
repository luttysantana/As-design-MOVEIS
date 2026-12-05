import { createFileRoute } from "@tanstack/react-router";
import { PortfolioGallery } from "@/components/site/PortfolioGallery";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { breadcrumb, canonical } from "@/lib/seo";

const TITLE = "Portfólio de Móveis Planejados | AS Móveis Design";
const DESCRIPTION =
  "Fotos de projetos de marcenaria sob medida em Inhambupe-BA: cozinhas planejadas, closets, painéis de TV, home office, recepções e salas de reunião.";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: canonical("/portfolio") },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: canonical("/portfolio") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumb("Portfólio", "/portfolio")),
      },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Portfólio"
          title="Projetos feitos sob medida"
          description="Cada móvel é desenhado para o espaço, o uso e o estilo do cliente. Toque em um projeto para ver os detalhes."
        as="h1"
          />
      </Reveal>
      <div className="mt-10">
        <PortfolioGallery />
      </div>
    </div>
  );
}