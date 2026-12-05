import { Link } from "@tanstack/react-router";
import { Menu, Phone, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { BRAND, PHONES } from "@/lib/brand";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/portfolio", label: "Portfólio" },
  { to: "/servicos", label: "Serviços" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/simulador-ia", label: "Simulador IA" },
  { to: "/contato", label: "Contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary font-display text-sm font-bold text-primary-foreground">
            AS
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-tight">{BRAND.name}</span>
            <span className="text-[11px] text-muted-foreground">Móveis sob medida</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-foreground font-semibold" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="text-sm transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PHONES[0]!.tel}`}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <Phone className="size-4" aria-hidden="true" />
            {PHONES[0]!.display}
          </a>
          <Button asChild>
            <Link to="/simulador-ia">
              <Sparkles className="size-4" aria-hidden="true" />
              Simular com IA
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="sm">
            <Link to="/simulador-ia">
              <Sparkles className="size-4" aria-hidden="true" />
              Simular com IA
            </Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Abrir menu">
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="mt-8 flex flex-col gap-1 px-4">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: item.to === "/" }}
                    activeProps={{ className: "bg-secondary font-semibold" }}
                    className="rounded-md px-3 py-3 text-base transition-colors hover:bg-secondary"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-6 space-y-2 border-t border-border px-3 pt-6 text-sm">
                  <p className="text-muted-foreground">Fale com o Andre:</p>
                  {PHONES.map((p) => (
                    <a key={p.wa} href={`tel:${p.tel}`} className="block font-medium">
                      {p.display}
                    </a>
                  ))}
                  <p className="pt-2 text-xs text-muted-foreground">{BRAND.region}</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}