import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PROJETOS, type Categoria, type Projeto } from "@/lib/site-content";
import { Reveal } from "@/components/site/Reveal";

type Filtro = "todos" | Categoria;

const FILTROS: { value: Filtro; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "casa", label: "Casa" },
  { value: "escritorio", label: "Escritório" },
];

export function PortfolioGallery({ limit }: { limit?: number }) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [aberto, setAberto] = useState<Projeto | null>(null);

  const projetos = useMemo(() => {
    const lista = filtro === "todos" ? PROJETOS : PROJETOS.filter((p) => p.categoria === filtro);
    return limit ? lista.slice(0, limit) : lista;
  }, [filtro, limit]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos">
        {FILTROS.map((f) => (
          <Button
            key={f.value}
            type="button"
            variant={filtro === f.value ? "default" : "outline"}
            size="sm"
            aria-pressed={filtro === f.value}
            onClick={() => setFiltro(f.value)}
          >
            {f.label}
          </Button>
        ))}
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projetos.map((projeto, i) => (
          <Reveal as="li" key={projeto.id} delay={i * 60}>
            <button
              type="button"
              onClick={() => setAberto(projeto)}
              className="lift group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-left shadow-card"
            >
              <img
                src={projeto.imagem}
                alt={`${projeto.titulo} — móvel planejado sob medida pela AS Móveis Design`}
                loading="lazy"
                width={1200}
                height={900}
                className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold">{projeto.titulo}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{projeto.descricao}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {projeto.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="font-normal">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </ul>

      <Dialog open={aberto !== null} onOpenChange={(o) => !o && setAberto(null)}>
        <DialogContent className="max-w-2xl">
          {aberto ? (
            <>
              <img
                src={aberto.imagem}
                alt={`${aberto.titulo} — projeto de marcenaria sob medida em detalhe`}
                loading="lazy"
                width={1200}
                height={900}
                className="aspect-4/3 w-full rounded-lg object-cover"
              />
              <DialogHeader className="text-left">
                <DialogTitle className="font-display">{aberto.titulo}</DialogTitle>
                <DialogDescription>{aberto.detalhe}</DialogDescription>
              </DialogHeader>
              <div className="flex flex-wrap gap-1.5">
                {aberto.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}