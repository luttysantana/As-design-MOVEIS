export const BRAND = {
  name: "AS Móveis Design",
  owner: "Andre Santana",
  region: "Inhambupe-BA e cidades ao redor",
};

export type Phone = {
  display: string;
  wa: string;
  tel: string;
};

export const PHONES: Phone[] = [
  { display: "(75) 99202-3578", wa: "5575992023578", tel: "+5575992023578" },
  { display: "(75) 99821-9890", wa: "5575998219890", tel: "+5575998219890" },
];

export function whatsappLink(phone: Phone, message?: string) {
  const text = message ?? `Olá, Andre! Vi o site da ${BRAND.name} e gostaria de um orçamento.`;
  return `https://wa.me/${phone.wa}?text=${encodeURIComponent(text)}`;
}