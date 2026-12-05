import { Link } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND, PHONES, whatsappLink } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-md bg-primary font-display text-sm font-bold text-primary-foreground">
              AS
            </span>
            <span className="font-display text-base font-bold">{BRAND.name}</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Marcenaria sob medida para casa e escritório, com {BRAND.owner} e cerca de 20 anos de
            experiência.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Navegação</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground">
                Início
              </Link>
            </li>
            <li>
              <Link to="/portfolio" className="hover:text-foreground">
                Portfólio
              </Link>
            </li>
            <li>
              <Link to="/servicos" className="hover:text-foreground">
                Serviços
              </Link>
            </li>
            <li>
              <Link to="/como-funciona" className="hover:text-foreground">
                Como Funciona
              </Link>
            </li>
            <li>
              <Link to="/simulador-ia" className="hover:text-foreground">
                Simulador IA
              </Link>
            </li>
            <li>
              <Link to="/contato" className="hover:text-foreground">
                Contato
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Telefones</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {PHONES.map((p) => (
              <li key={p.wa} className="flex flex-col gap-1">
                <a href={`tel:${p.tel}`} className="flex items-center gap-2 hover:text-primary">
                  <Phone className="size-4" aria-hidden="true" />
                  {p.display}
                </a>
                <a
                  href={whatsappLink(p)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Atendimento</h3>
          <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {BRAND.region}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Segunda a sábado, das 8h às 18h.
          </p>
        </div>
      </div>

      <div className="border-t border-border px-4 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AS Móveis Design — Andre Santana. Todos os direitos
        reservados.
      </div>
    </footer>
  );
}