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
  { href: "#massa", label: "A massa" },
  { href: "#quem-passou", label: "Quem passou" },
  { href: "#visite", label: "Como chegar" },
];

export type Photo = { src: StaticImageData; alt: string };

export const hero = {
  title: "Do forno pra sua melhor fatia",
  lead: "Massa de longa fermentação, vendida inteira ou por fatia. De quarta a domingo.",
  primary: "Pedir no WhatsApp",
  secondary: { href: "#vitrine", label: "Ver a vitrine" },
  // Cartão que troca sozinho no canto do hero. `position` enquadra a foto.
  slides: [
    {
      src: fatia,
      alt: "Fatia de margherita com manjericão e queijo cremoso sobre papel xadrez",
      name: "Margherita",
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

// Preencha `price` (ex.: "R$ 14 a fatia") quando quiser mostrar preço no card.
export type Flavor = { name: string; description: string; price?: string; message: string };

const flavorItems: Flavor[] = [
  {
    name: "Pepperoni",
    description: "Molho de tomate, mussarela e pepperoni cobrindo a fatia de ponta a ponta.",
    message: "Oi, Pattaro's! Quero pedir pizza de pepperoni.",
  },
  {
    name: "Margherita",
    description:
      "Molho de tomate, mussarela, folhas de manjericão e colheradas de queijo cremoso. Parmesão ralado por cima.",
    message: "Oi, Pattaro's! Quero pedir pizza margherita.",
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
