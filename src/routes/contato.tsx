import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { BRAND, PHONES, whatsappLink } from "@/lib/brand";
import { breadcrumb, canonical } from "@/lib/seo";
import andre from "@/assets/andre-santana.png.asset.json";

const TITLE = "Orçamento e Contato em Inhambupe-BA | AS Móveis Design";
const DESCRIPTION =
  "Peça orçamento grátis de móveis planejados sob medida com Andre Santana pelo WhatsApp (75) 99202-3578 ou pelo formulário. Inhambupe-BA e cidades ao redor.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: canonical("/contato") },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: canonical("/contato") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumb("Contato", "/contato")),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Contato"
          title="Pedir orçamento com Andre"
          description="Conte o que você precisa e receba uma proposta com materiais, acabamentos e prazos."
        as="h1"
          />
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={120} className="space-y-6">
          <img
            src={andre.url}
            alt="Andre Santana apresentando amostras de madeira e projeto para clientes na marcenaria"
            loading="lazy"
            width={1366}
            height={768}
            className="aspect-video w-full rounded-xl border border-border object-cover shadow-card"
          />

          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-lg font-semibold">Atendimento direto</h2>
            <ul className="mt-4 space-y-4 text-sm">
              {PHONES.map((p) => (
                <li key={p.wa} className="flex flex-wrap items-center gap-3">
                  <a href={`tel:${p.tel}`} className="flex items-center gap-2 font-medium">
                    <Phone className="size-4 text-primary" aria-hidden="true" />
                    {p.display}
                  </a>
                  <a
                    href={whatsappLink(p)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-primary underline-offset-4 hover:underline"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Chamar no WhatsApp
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                Área de cobertura: {BRAND.region}.
              </p>
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                Segunda a sábado, das 8h às 18h.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}