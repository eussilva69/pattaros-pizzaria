import type { StaticImageData } from "next/image";

import caixaAberta from "@/assets/photos/caixa-aberta.jpg";
import caixa from "@/assets/photos/caixa.jpg";
import casal from "@/assets/photos/casal.jpg";
import fachada from "@/assets/photos/fachada.jpg";
import fatia from "@/assets/photos/fatia-margherita.jpg";
import galera from "@/assets/photos/galera.jpg";
import mona from "@/assets/photos/mona.jpg";
import mordida from "@/assets/photos/mordida.jpg";
import prato from "@/assets/photos/prato.jpg";
import vitrine from "@/assets/photos/vitrine.jpg";
import { brl } from "@/lib/money";

// Tudo o que é texto ou dado da casa mora aqui. Os componentes só leem.

export const site = {
  name: "Pattaro's",
  tagline: "pizza & slice",
  city: "Arujá – SP",
  description:
    "Pizza inteira ou por fatia, com massa de longa fermentação. Em Arujá, de quarta a domingo.",
  phoneDisplay: "(11) 96914-3860",
  phoneE164: "+5511969143860",
  instagram: {
    handle: "@pattarospizza",
    url: "https://www.instagram.com/pattarospizza/",
  },
  maps: {
    url: "https://maps.app.goo.gl/DGSFj46AoRgcLMf7A",
    embed: "https://www.google.com/maps?q=-23.3974974,-46.3206577&z=17&output=embed",
    lat: -23.3974974,
    lng: -46.3206577,
  },
};

export const nav = [
  { href: "#a-casa", label: "A casa" },
  { href: "#vitrine", label: "Na vitrine" },
  { href: "#cardapio", label: "Cardápio" },
  { href: "#massa", label: "A massa" },
  { href: "#quem-passou", label: "Quem passou" },
  { href: "#visite", label: "Como chegar" },
];

export type Photo = { src: StaticImageData; alt: string };

export const hero = {
  title: "Do forno pra sua melhor fatia",
  lead: "Massa de longa fermentação, vendida inteira ou por fatia. De quarta a domingo.",
  primary: "Pedir no WhatsApp",
  secondary: { href: "#cardapio", label: "Ver o cardápio" },
  // Cartão que troca sozinho no canto do hero. `position` enquadra a foto.
  slides: [
    {
      src: fatia,
      alt: "Fatia de marguerita com manjericão e queijo cremoso sobre papel xadrez",
      name: "Marguerita",
      tag: "na fatia",
      position: "50% 38%",
    },
    {
      src: casal,
      alt: "Fatia de pepperoni no papel xadrez, em cima da mesa",
      name: "Pepperoni",
      tag: "na fatia",
      position: "50% 96%",
    },
    {
      src: vitrine,
      alt: "Pizzas inteiras na vitrine de vidro",
      name: "Pizza inteira",
      tag: "na vitrine",
      position: "50% 55%",
    },
  ],
};

export const about = {
  title: "Pede uma fatia ou leva a pizza inteira",
  photoLeft: {
    src: caixa,
    alt: "Cliente comendo uma fatia sentado em frente aos pôsteres, com a caixa da Pattaro's aberta no colo",
  },
  photoRight: {
    src: galera,
    alt: "Dois amigos conversando e comendo pizza no prato de papel, com pôsteres coloridos na parede",
  },
  // Números que saem do horário e do cardápio. Nada de estimativa.
  stats: [
    { value: "5", suffix: "", label: "dias por semana com o forno aceso" },
    { value: "23", suffix: "h", label: "é a hora de fechar, de quarta a domingo" },
    { value: "2", suffix: "", label: "jeitos de levar: a fatia ou a pizza inteira" },
  ],
};

// Cardápio da casa. Preço em reais, como número (15 vira "R$ 15,00" na página).
// Item sem `price` aparece sem valor (é o caso do pudim, que o cardápio não informa).
export type MenuItem = { name: string; description?: string; price?: number; priceNote?: string };
export type MenuGroup = { id: string; title: string; items: MenuItem[]; extra?: MenuItem };

const slices: MenuGroup = {
  id: "slices",
  title: "Slices",
  items: [
    { name: "Castelões", price: 15, description: "Muçarela, molho de tomate e calabresa especial." },
    { name: "Muçarela", price: 15, description: "Molho de tomate e muçarela." },
    { name: "Marguerita", price: 15, description: "Molho de tomate, muçarela, parmesão, manjericão e azeite." },
    { name: "Pepperoni", price: 16, description: "Molho de tomate, muçarela e pepperoni." },
    { name: "Milho com Bacon", price: 16, description: "Creme de limão, alho, muçarela, milho e bacon." },
  ],
  extra: {
    name: "Adicionais",
    price: 6,
    priceNote: "cada",
    description: "Parmesão, molho de parmesão, mel apimentado, molho de tomate, stracciatella e molho pesto.",
  },
};

const combos: MenuGroup = {
  id: "combos",
  title: "Combos",
  items: [
    { name: "Solo", price: 22, description: "1 slice + refrigerante em lata ou água." },
    { name: "Duo", price: 33, description: "2 slices + refrigerante em lata ou água." },
    { name: "Duo & Beer", price: 38, description: "2 slices + cerveja long neck." },
  ],
};

const savory: MenuGroup = {
  id: "salgadas",
  title: "Pizzas salgadas",
  items: [
    { name: "4 Formaggi", price: 90, description: "Molho de tomate, muçarela, parmesão, provolone e gorgonzola." },
    { name: "Abobrinha", price: 90, description: "Molho de tomate, muçarela, abobrinha e parmesão." },
    {
      name: "Atum",
      price: 90,
      description: "Molho de tomate, muçarela, Catupiry Original, atum e finalizada com picles de cebola roxa.",
    },
    { name: "Bella Poró", price: 85, description: "Molho de tomate, muçarela, alho-poró, Catupiry Original e bacon." },
    {
      name: "Di Calabria",
      price: 75,
      description: "Molho de tomate, calabresa especial, finalizada com picles de cebola roxa ou picles de vegetais.",
    },
    { name: "Di Viele", price: 85, description: "Molho de tomate, muçarela, Catupiry, tomate e parmesão." },
    { name: "Frango", price: 85, description: "Molho de tomate, frango e Catupiry Original." },
    { name: "Mozzarela", price: 75, description: "Molho de tomate, muçarela e molho artesanal." },
    { name: "Napolitana", price: 80, description: "Molho de tomate, muçarela, tomate, parmesão e manjericão." },
    {
      name: "Calabria & Crema",
      price: 90,
      description: "Molho de tomate, calabresa especial, Catupiry Original e picles de cebola roxa.",
    },
    { name: "Castelões", price: 90, description: "Muçarela, molho de tomate, calabresa especial e picles de cebola roxa." },
    { name: "Pepperoni", price: 80, description: "Molho de tomate, muçarela e pepperoni." },
  ],
};

const sweet: MenuGroup = {
  id: "doces",
  title: "Pizzas doces",
  items: [
    { name: "Pizza Nutella", price: 75, description: "Massa de longa fermentação, cobertura de Nutella." },
    { name: "Pizza Chocolate Branco", price: 75, description: "Massa de longa fermentação, cobertura de Galak." },
  ],
  extra: { name: "Adicional de Negresco", price: 10 },
};

const desserts: MenuGroup = {
  id: "sobremesas",
  title: "Sobremesa",
  items: [{ name: "Pudim", description: "Da @purapudim." }],
};

const drinks: MenuGroup = {
  id: "bebidas",
  title: "Bebidas",
  items: [
    { name: "Refrigerante em lata", price: 8 },
    { name: "Água mineral", price: 6 },
    { name: "Sucos", price: 8 },
    { name: "Cervejas long neck", price: 13 },
    { name: "Refrigerante 2 litros", price: 16 },
  ],
};

export const menu = {
  title: "Cardápio",
  lead: "Fatia, combo ou pizza inteira. Escolhe aqui e manda o pedido no WhatsApp.",
  button: "Pedir no WhatsApp",
  // No desktop o cardápio vira duas colunas; no celular segue esta ordem.
  columns: [
    [slices, combos, sweet, desserts],
    [savory, drinks],
  ],
  order: [slices, combos, savory, sweet, desserts, drinks],
};

// O preço dos cartões de destaque vem do cardápio: mudou lá, muda aqui.
function priceOf(group: MenuGroup, name: string): string {
  const item = group.items.find((i) => i.name === name);
  if (item?.price === undefined) throw new Error(`"${name}" não tem preço em ${group.title}`);
  return brl(item.price);
}

export type Flavor = { name: string; description: string; price?: string; message: string };

const flavorItems: Flavor[] = [
  {
    name: "Pepperoni",
    description: "Molho de tomate, muçarela e pepperoni cobrindo a fatia de ponta a ponta.",
    price: `${priceOf(slices, "Pepperoni")} a fatia ou ${priceOf(savory, "Pepperoni")} a inteira`,
    message: "Oi, Pattaro's! Quero pedir pizza de pepperoni.",
  },
  {
    name: "Marguerita",
    description: "Molho de tomate, muçarela, parmesão, manjericão e azeite.",
    price: `${priceOf(slices, "Marguerita")} a fatia`,
    message: "Oi, Pattaro's! Quero pedir uma fatia de marguerita.",
  },
  {
    name: "E o que tem hoje?",
    description:
      "A vitrine vai mudando ao longo do dia. Manda uma mensagem e a gente conta o que acabou de sair do forno.",
    message: "Oi, Pattaro's! O que tem na vitrine hoje?",
  },
];

export const flavors = {
  title: "Escolhe com os olhos",
  lead: "A pizza sai do forno e vai direto pro balcão de vidro.",
  items: flavorItems,
  order: "Pedir",
  ask: "Perguntar",
  sizes: "Fatia ou inteira",
  photo: {
    src: vitrine,
    alt: "Pizzas inteiras na vitrine de vidro, com uma de pepperoni ao fundo",
  },
};

export const process = {
  title: "Da massa à sua mão",
  steps: [
    {
      title: "A massa descansa",
      text: "Longa fermentação quer dizer massa com tempo pra descansar antes de abrir. É isso que faz a borda crescer no forno.",
      photo: { src: fatia, position: "50% 14%" },
    },
    {
      title: "Do forno pra vitrine",
      text: "A pizza sai do forno e vai direto pro balcão de vidro, onde você escolhe.",
      photo: { src: vitrine, position: "50% 42%" },
    },
    {
      title: "A fatia é sua",
      text: "Vem no papel xadrez ou no prato de papel. A pizza inteira vai na caixa.",
      photo: { src: casal, position: "50% 90%" },
    },
  ],
};

export const gallery = {
  title: "Veio comer uma fatia? Marca a gente",
  background: vitrine,
  photos: [
    { src: casal, alt: "Casal dividindo fatias, com uma de pepperoni no papel xadrez", caption: "Dividir é opcional" },
    { src: mona, alt: "Cliente mordendo uma fatia em frente ao pôster da Mona Lisa", caption: "Com a Mona Lisa de testemunha" },
    { src: prato, alt: "Cliente sorrindo com um prato de papel com pizza na mão", caption: "No prato de papel" },
    { src: mordida, alt: "Cliente dando uma mordida grande numa fatia", caption: "A primeira mordida" },
  ] satisfies (Photo & { caption: string })[],
  note: "Posta e marca",
  // Bloco com o perfil do Instagram. O texto vem das legendas dos reels da casa.
  follow: {
    title: "Sem hora, sem regra, sem cerimônia",
    text: "Na rua, no trampo, no rolê ou naquele momento aleatório da fome. Fatia é pra comer onde quiser, quando quiser.",
    signoff: "Pattaro's. Grab a slice.",
    button: "Seguir no Instagram",
    embedTitle: "Perfil @pattarospizza no Instagram",
  },
};

export const visit = {
  title: "Passa aqui e come na calçada",
  storefront: {
    src: fachada,
    alt: "Fachada da Pattaro's ao entardecer, com a placa amarela acesa, varal de lâmpadas e mesas na calçada",
  },
  place: "Procura a placa amarela acesa",
  text: "Tem mesa na calçada, embaixo do varal de lâmpadas. Dá pra comer ali mesmo ou levar na caixa.",
  directions: "Como chegar",
  hoursTitle: "Quando a porta abre",
  whatsapp: "Chamar no WhatsApp",
};

export const cta = {
  title: "Bateu a fome?",
  text: "Manda o pedido no WhatsApp ou passa aqui.",
  button: "Pedir no WhatsApp",
  // A janela de papel do CTA enquadra o meio das duas fatias (ajuste em cta-band.tsx).
  photo: {
    src: caixaAberta,
    alt: "Duas fatias com presunto e fios de molho cremoso, na caixa aberta da Pattaro's sobre papel xadrez",
  },
};
