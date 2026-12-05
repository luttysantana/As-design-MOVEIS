import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ImagePlus,
  Loader2,
  RefreshCw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { ContactForm } from "@/components/site/ContactForm";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { cn } from "@/lib/utils";
import { breadcrumb, canonical } from "@/lib/seo";

const SIM_DESCRIPTION =
  "Envie de 2 a 6 fotos do seu ambiente, escolha o estilo e veja em segundos uma prévia Antes/Depois do seu móvel planejado sob medida gerada por IA.";

export const Route = createFileRoute("/simulador-ia")({
  head: () => ({
    meta: [
      { title: "Simulador IA de Móveis Planejados | AS Móveis Design" },
      { name: "description", content: SIM_DESCRIPTION },
      { property: "og:title", content: "Simulador IA de Móveis Planejados | AS Móveis Design" },
      { property: "og:description", content: SIM_DESCRIPTION },
      { property: "og:url", content: canonical("/simulador-ia") },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Simulador IA de Móveis Planejados | AS Móveis Design" },
      { name: "twitter:description", content: SIM_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: canonical("/simulador-ia") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumb("Simulador IA", "/simulador-ia")),
      },
    ],
  }),
  component: SimuladorPage,
});

const AMBIENTES = [
  "Cozinha",
  "Quarto",
  "Sala de estar",
  "Closet",
  "Home office",
  "Área de serviço",
  "Banheiro",
  "Recepção",
  "Sala de reunião",
  "Loja / comércio",
];

const ESTILOS = [
  "Clean e moderno",
  "Clássico",
  "Industrial",
  "Rústico moderno",
  "Minimalista",
  "Mix de estilos",
];

const INTENCOES = [
  "Mais espaço de armazenamento",
  "Painel de TV e rack",
  "Guarda-roupa ou closet",
  "Bancada e mesa sob medida",
  "Cozinha completa",
  "Estação de trabalho",
];

const DENSIDADES = ["Discreta", "Equilibrada", "Marcante"];

const ACABAMENTOS = [
  "Madeira clara",
  "Madeira média (nogueira)",
  "Madeira escura",
  "Branco fosco",
  "Preto fosco",
  "Madeira + laca colorida",
];

const MAX_FOTOS = 6;
const MIN_FOTOS = 2;

type Foto = { id: string; dataUrl: string; nome: string };

type Etapa = 1 | 2 | 3 | 4;

function Chips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary/50 hover:bg-secondary",
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

async function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Falha ao ler a imagem."));
    reader.readAsDataURL(file);
  });
}

function SimuladorPage() {
  const [etapa, setEtapa] = useState<Etapa>(1);
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [ambiente, setAmbiente] = useState(AMBIENTES[0]!);
  const [estilo, setEstilo] = useState(ESTILOS[0]!);
  const [intencao, setIntencao] = useState(INTENCOES[0]!);
  const [densidade, setDensidade] = useState(DENSIDADES[1]!);
  const [acabamento, setAcabamento] = useState(ACABAMENTOS[1]!);
  const [medida, setMedida] = useState("");
  const [progresso, setProgresso] = useState(0);
  const [resultado, setResultado] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  async function adicionar(files: FileList | null) {
    if (!files?.length) return;
    const restantes = MAX_FOTOS - fotos.length;
    if (restantes <= 0) {
      toast.error(`Você pode enviar no máximo ${MAX_FOTOS} fotos.`);
      return;
    }
    const lista = Array.from(files).slice(0, restantes);
    const novas: Foto[] = [];
    for (const file of lista) {
      if (!file.type.startsWith("image/")) {
        toast.error(`"${file.name}" não é uma imagem.`);
        continue;
      }
      if (file.size > 8 * 1024 * 1024) {
        toast.error(`"${file.name}" passa de 8 MB. Envie uma foto menor.`);
        continue;
      }
      novas.push({
        id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
        dataUrl: await fileToDataUrl(file),
        nome: file.name,
      });
    }
    if (novas.length) setFotos((prev) => [...prev, ...novas].slice(0, MAX_FOTOS));
    if (inputRef.current) inputRef.current.value = "";
  }

  async function gerar() {
    setEtapa(3);
    setProgresso(8);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setProgresso((p) => (p < 92 ? p + Math.random() * 6 : p));
    }, 700);

    try {
      const res = await fetch("/api/gerar-simulacao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: fotos[0]!.dataUrl,
          ambiente,
          estilo,
          intencao,
          densidade,
          acabamento,
          medida,
        }),
      });
      const json = (await res.json()) as { image?: string; error?: string };
      if (!res.ok || !json.image) {
        throw new Error(json.error ?? "Não foi possível gerar a simulação agora.");
      }
      setProgresso(100);
      setResultado(json.image);
      setEtapa(4);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro inesperado na simulação.");
      setEtapa(2);
    } finally {
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }

  function reiniciar() {
    setResultado(null);
    setProgresso(0);
    setEtapa(1);
  }

  const resumo = [
    "Simulação IA gerada no site:",
    `Ambiente: ${ambiente}`,
    `Estilo: ${estilo}`,
    `Objetivo: ${intencao}`,
    `Presença do móvel: ${densidade}`,
    `Acabamento: ${acabamento}`,
    medida ? `Medidas informadas: ${medida}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Simulador IA"
          title="Veja seu ambiente com móveis sob medida"
          description="Envie fotos do espaço, escolha o estilo e receba uma prévia visual. É uma referência criativa — o projeto técnico é feito pelo Andre depois da medição."
        as="h1"
          />
      </Reveal>

      {/* Stepper */}
      <ol className="mt-10 flex items-center gap-2" aria-label="Etapas do simulador">
        {["Fotos", "Estilo", "Processando", "Resultado"].map((nome, i) => {
          const num = (i + 1) as Etapa;
          const done = etapa > num;
          const current = etapa === num;
          return (
            <li key={nome} className="flex flex-1 items-center gap-2">
              <span
                aria-current={current ? "step" : undefined}
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                  done || current
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground",
                )}
              >
                {num}
              </span>
              <span
                className={cn(
                  "hidden text-sm sm:inline",
                  current ? "font-semibold" : "text-muted-foreground",
                )}
              >
                {nome}
              </span>
              {i < 3 ? <span className="h-px flex-1 bg-border" aria-hidden="true" /> : null}
            </li>
          );
        })}
      </ol>

      <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
        {etapa === 1 ? (
          <div>
            <h2 className="font-display text-xl font-semibold">
              1. Envie de {MIN_FOTOS} a {MAX_FOTOS} fotos do ambiente
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Fotografe de pé, com boa luz, mostrando a parede inteira e os cantos. Nada de fotos
              muito escuras ou tremidas.
            </p>

            <label
              htmlFor="fotos"
              className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary/40 px-6 py-10 text-center transition-colors hover:border-primary/60"
            >
              <ImagePlus className="size-7 text-primary" aria-hidden="true" />
              <span className="mt-3 text-sm font-medium">Toque para escolher as fotos</span>
              <span className="mt-1 text-xs text-muted-foreground">
                JPG ou PNG, até 8 MB cada — {fotos.length}/{MAX_FOTOS} enviadas
              </span>
            </label>
            <input
              ref={inputRef}
              id="fotos"
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => void adicionar(e.target.files)}
            />

            {fotos.length ? (
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {fotos.map((foto) => (
                  <li key={foto.id} className="relative overflow-hidden rounded-lg border border-border">
                    <img
                      src={foto.dataUrl}
                      alt={`Foto enviada: ${foto.nome}`}
                      className="aspect-4/3 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setFotos((prev) => prev.filter((f) => f.id !== foto.id))}
                      className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-foreground/80 text-background"
                      aria-label={`Remover ${foto.nome}`}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-8 flex justify-end">
              <Button
                size="lg"
                disabled={fotos.length < MIN_FOTOS}
                onClick={() => setEtapa(2)}
              >
                Continuar
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
            {fotos.length < MIN_FOTOS ? (
              <p className="mt-3 text-right text-xs text-muted-foreground">
                Envie pelo menos {MIN_FOTOS} fotos para continuar.
              </p>
            ) : null}
          </div>
        ) : null}

        {etapa === 2 ? (
          <div className="space-y-7">
            <div>
              <h2 className="font-display text-xl font-semibold">2. Estilo e objetivo</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Essas escolhas orientam a prévia gerada pela IA.
              </p>
            </div>

            <Chips label="Ambiente" options={AMBIENTES} value={ambiente} onChange={setAmbiente} />
            <Chips label="Estilo" options={ESTILOS} value={estilo} onChange={setEstilo} />
            <Chips label="Objetivo do móvel" options={INTENCOES} value={intencao} onChange={setIntencao} />
            <Chips
              label="Presença do móvel no ambiente"
              options={DENSIDADES}
              value={densidade}
              onChange={setDensidade}
            />
            <Chips label="Cor e acabamento" options={ACABAMENTOS} value={acabamento} onChange={setAcabamento} />

            <div className="space-y-2">
              <Label htmlFor="medida">Medidas aproximadas (opcional)</Label>
              <Input
                id="medida"
                value={medida}
                onChange={(e) => setMedida(e.target.value)}
                placeholder="Ex.: parede de 3,20 m por 2,60 m de altura"
              />
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Button variant="outline" size="lg" onClick={() => setEtapa(1)}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Voltar
              </Button>
              <Button size="lg" onClick={() => void gerar()}>
                <Sparkles className="size-4" aria-hidden="true" />
                Gerar simulação
              </Button>
            </div>
          </div>
        ) : null}

        {etapa === 3 ? (
          <div className="py-8 text-center" aria-live="polite">
            <Loader2 className="mx-auto size-8 animate-spin text-primary motion-reduce:animate-none" aria-hidden="true" />
            <h2 className="mt-5 font-display text-xl font-semibold">Gerando sua simulação…</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A IA está desenhando a marcenaria no seu ambiente. Isso leva alguns segundos.
            </p>
            <Progress value={progresso} className="mx-auto mt-8 max-w-sm" />
          </div>
        ) : null}

        {etapa === 4 && resultado ? (
          <div>
            <h2 className="font-display text-xl font-semibold">4. Sua prévia está pronta</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Arraste o comparador para ver o antes e o depois.
            </p>

            <div className="mt-6">
              <BeforeAfter antes={fotos[0]!.dataUrl} depois={resultado} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <a href={resultado} download="simulacao-as-moveis.png">
                  <Download className="size-4" aria-hidden="true" />
                  Baixar imagem
                </a>
              </Button>
              <Button variant="outline" onClick={() => void gerar()}>
                <RefreshCw className="size-4" aria-hidden="true" />
                Gerar novamente
              </Button>
              <Button variant="ghost" onClick={reiniciar}>
                Começar de novo
              </Button>
            </div>

            <p className="mt-6 rounded-lg border border-border bg-secondary/50 p-4 text-xs text-muted-foreground">
              A imagem é uma referência criativa gerada por IA. Medidas, materiais e acabamentos
              finais são definidos no projeto técnico após a visita do Andre.
            </p>

            <div className="mt-10 border-t border-border pt-10">
              <h3 className="font-display text-lg font-semibold">
                Gostou? Envie para o Andre orçar
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Enviamos junto o resumo das suas escolhas. Depois você pode anexar a imagem baixada
                na conversa do WhatsApp.
              </p>
              <div className="mt-6">
                <ContactForm resumo={resumo} titulo="Enviar simulação para o Andre" />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}