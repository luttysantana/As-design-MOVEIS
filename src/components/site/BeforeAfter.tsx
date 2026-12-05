import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfter({ antes, depois }: { antes: string; depois: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-4/3 w-full touch-none overflow-hidden rounded-xl border border-border select-none"
      onPointerDown={(e) => {
        dragging.current = true;
        move(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerLeave={() => (dragging.current = false)}
    >
      <img src={antes} alt="Antes: foto original do ambiente" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <img
          src={depois}
          alt="Depois: prévia gerada com IA do ambiente planejado"
          className="size-full object-cover"
        />
      </div>

      <span className="absolute top-3 left-3 rounded-full bg-foreground/80 px-3 py-1 text-xs font-medium text-background">
        Antes
      </span>
      <span className="absolute top-3 right-3 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
        Depois
      </span>

      <div className="absolute inset-y-0 w-0.5 bg-background" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-lift">
          <MoveHorizontal className="size-4" aria-hidden="true" />
        </span>
      </div>

      <label className="sr-only" htmlFor="comparador">
        Comparar antes e depois
      </label>
      <input
        id="comparador"
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute bottom-3 left-1/2 w-2/3 -translate-x-1/2 accent-primary"
      />
    </div>
  );
}