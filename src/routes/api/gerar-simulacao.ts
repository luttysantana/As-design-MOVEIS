import { createFileRoute } from "@tanstack/react-router";

type Body = {
  image?: string;
  ambiente?: string;
  estilo?: string;
  intencao?: string;
  densidade?: string;
  acabamento?: string;
  medida?: string;
};

function montarPrompt(b: Body) {
  const partes = [
    `Transforme esta foto real de ${b.ambiente ?? "ambiente"} em uma prévia fotorrealista de marcenaria planejada sob medida.`,
    `Estilo: ${b.estilo ?? "clean e moderno"}.`,
    `Foco do projeto: ${b.intencao ?? "planejados sob medida"}.`,
    `Quantidade de elementos: ${b.densidade ?? "equilibrada"}.`,
    `Cor e acabamento predominante: ${b.acabamento ?? "madeira amadeirada clara"}.`,
    b.medida
      ? `Use apenas como referência de proporção (nunca escreva na imagem): ${b.medida}.`
      : "",
    "Mantenha exatamente a mesma perspectiva, janelas, portas, piso e proporções do ambiente original. Não invente paredes novas. Iluminação natural, acabamento premium, resultado realista de marcenaria brasileira.",
    "Não adicione nenhum texto, cota, medida, seta, marca d'água, legenda ou anotação sobre a imagem. Entregue apenas a fotografia limpa do ambiente.",
  ];
  return partes.filter(Boolean).join(" ");
}

function extrairImagem(json: unknown): string | null {
  const raiz = json as Record<string, unknown>;
  const data = raiz["data"] as Array<Record<string, unknown>> | undefined;
  if (data?.[0]) {
    const b64 = data[0]["b64_json"];
    if (typeof b64 === "string") return `data:image/png;base64,${b64}`;
    const url = data[0]["url"];
    if (typeof url === "string") return url;
  }
  const choices = raiz["choices"] as Array<Record<string, unknown>> | undefined;
  const message = choices?.[0]?.["message"] as Record<string, unknown> | undefined;
  const images = message?.["images"] as Array<Record<string, unknown>> | undefined;
  const first = images?.[0]?.["image_url"] as Record<string, unknown> | undefined;
  if (typeof first?.["url"] === "string") return first["url"] as string;
  return null;
}

export const Route = createFileRoute("/api/gerar-simulacao")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as Body;
        if (!body.image) {
          return Response.json({ error: "Envie ao menos uma foto do ambiente." }, { status: 400 });
        }

        const key = process.env["LOVABLE_API_KEY"];
        if (!key) {
          return Response.json({ error: "Serviço de IA não configurado." }, { status: 500 });
        }

        const upstream = await fetch("https://ai.gateway.lovable.dev/v1/images/generations", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${key}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "google/gemini-3.1-flash-image",
            messages: [
              {
                role: "user",
                content: [
                  { type: "text", text: montarPrompt(body) },
                  { type: "image_url", image_url: { url: body.image } },
                ],
              },
            ],
            modalities: ["image", "text"],
          }),
        });

        if (!upstream.ok) {
          const detalhe = await upstream.text();
          const mensagem =
            upstream.status === 429
              ? "Muitas simulações agora. Aguarde alguns instantes e tente novamente."
              : upstream.status === 402
                ? "Os créditos de IA acabaram. Fale com o Andre pelo WhatsApp."
                : "Não foi possível gerar a simulação agora.";
          console.error("gerar-simulacao upstream error", upstream.status, detalhe);
          return Response.json({ error: mensagem }, { status: upstream.status });
        }

        const json = await upstream.json();
        const imagem = extrairImagem(json);
        if (!imagem) {
          console.error("gerar-simulacao sem imagem", JSON.stringify(json).slice(0, 500));
          return Response.json({ error: "A IA não retornou uma imagem." }, { status: 502 });
        }

        return Response.json({ image: imagem });
      },
    },
  },
});