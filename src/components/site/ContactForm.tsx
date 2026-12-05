import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PHONES, whatsappLink } from "@/lib/brand";

export function ContactForm({
  resumo,
  titulo = "Pedir orçamento com Andre",
}: {
  resumo?: string;
  titulo?: string;
}) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cidade, setCidade] = useState("");
  const [mensagem, setMensagem] = useState("");

  const texto = [
    `Olá, Andre! Meu nome é ${nome || "(nome)"}.`,
    cidade ? `Sou de ${cidade}.` : "",
    telefone ? `Meu telefone: ${telefone}.` : "",
    mensagem ? `Mensagem: ${mensagem}` : "",
    resumo ? `\n\n${resumo}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  function enviar(index: number) {
    if (!nome.trim() || !telefone.trim()) {
      toast.error("Preencha nome e telefone para continuar.");
      return;
    }
    const phone = PHONES[index]!;
    window.open(whatsappLink(phone, texto), "_blank", "noopener");
    toast.success("Abrimos o WhatsApp com sua mensagem pronta.");
  }

  return (
    <form
      className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-card"
      onSubmit={(e) => {
        e.preventDefault();
        enviar(0);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="nome">Nome</Label>
          <Input
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome completo"
            autoComplete="name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="telefone">Telefone</Label>
          <Input
            id="telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(75) 90000-0000"
            inputMode="tel"
            autoComplete="tel"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="cidade">Cidade</Label>
        <Input
          id="cidade"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
          placeholder="Inhambupe, Alagoinhas, Entre Rios..."
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="mensagem">Mensagem</Label>
        <Textarea
          id="mensagem"
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Conte o que você precisa: ambiente, medidas aproximadas e prazo."
          rows={4}
        />
      </div>

      <Button type="submit" size="lg" className="w-full">
        <MessageCircle className="size-4" aria-hidden="true" />
        {titulo}
      </Button>

      <div className="grid gap-2 sm:grid-cols-2">
        {PHONES.map((p, i) => (
          <Button key={p.wa} type="button" variant="outline" onClick={() => enviar(i)}>
            WhatsApp {p.display}
          </Button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Ao enviar, abrimos o WhatsApp com sua mensagem pronta para o Andre.
      </p>
    </form>
  );
}