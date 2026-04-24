export type MenuCategory = "braise" | "africain" | "formule";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  priceMin: number;
  priceMax: number;
  category: MenuCategory;
  image?: string;
  accent?: "gold" | "flame" | "ember";
  signature?: boolean;
};

export const categories: Record<MenuCategory, { label: string; tagline: string; kicker: string }> = {
  braise: {
    label: "Braisés Signature",
    kicker: "01 — Le feu",
    tagline: "Cuits lentement sur charbon de bois, marinés aux épices de chez nous.",
  },
  africain: {
    label: "Plats Africains",
    kicker: "02 — L'héritage",
    tagline: "Les classiques de la cuisine ivoirienne, préparés à la main.",
  },
  formule: {
    label: "Formules & Plateaux",
    kicker: "03 — Le partage",
    tagline: "Pour déjeuner seul, en duo, en famille ou célébrer un événement.",
  },
};

export const menu: MenuItem[] = [
  {
    id: "poisson-attieke",
    name: "Poisson Braisé",
    description: "Tilapia ou carpe entier, mariné et braisé. Servi avec attiéké, piment pilé, oignons.",
    priceMin: 2500,
    priceMax: 4000,
    category: "braise",
    accent: "flame",
    signature: true,
  },
  {
    id: "poulet-attieke",
    name: "Poulet Braisé",
    description: "Demi-poulet fermier mariné 24h, braisé au charbon. Attiéké ou riz. Sauce maison.",
    priceMin: 2500,
    priceMax: 3500,
    category: "braise",
    accent: "gold",
    signature: true,
  },
  {
    id: "poisson-alloco",
    name: "Poisson Braisé & Alloco",
    description: "Poisson entier braisé, accompagné de bananes plantains dorées à l'huile de palme.",
    priceMin: 2500,
    priceMax: 4000,
    category: "braise",
    accent: "ember",
  },
  {
    id: "mix-braise",
    name: "Mix Braisé",
    description: "Poisson + poulet braisés, pour les indécis. Double garniture au choix.",
    priceMin: 5000,
    priceMax: 6000,
    category: "braise",
    accent: "flame",
    signature: true,
  },
  {
    id: "foutou-graine",
    name: "Foutou Sauce Graine",
    description: "Foutou banane igname, sauce graine onctueuse avec viande ou poisson fumé.",
    priceMin: 2000,
    priceMax: 3000,
    category: "africain",
    accent: "gold",
  },
  {
    id: "riz-arachide",
    name: "Riz Sauce Arachide",
    description: "Riz parfumé, sauce arachide crémeuse au poulet ou au bœuf mijoté.",
    priceMin: 2000,
    priceMax: 3000,
    category: "africain",
    accent: "ember",
  },
  {
    id: "placali-djoumble",
    name: "Placali Djoumblé",
    description: "Placali de manioc servi avec la sauce djoumblé aux feuilles et poisson fumé.",
    priceMin: 2000,
    priceMax: 2500,
    category: "africain",
    accent: "gold",
  },
  {
    id: "garba",
    name: "Garba Spécial",
    description: "Le garba revisité : thon frit, attiéké frais, piment, tomate, oignon, gingembre.",
    priceMin: 1500,
    priceMax: 2500,
    category: "africain",
    accent: "flame",
  },
  {
    id: "solo",
    name: "Formule Solo",
    description: "1 plat au choix + 1 boisson fraîche. Le déjeuner parfait, livré.",
    priceMin: 3000,
    priceMax: 4500,
    category: "formule",
    accent: "gold",
  },
  {
    id: "duo",
    name: "Formule Duo",
    description: "2 plats + 2 boissons. Pour partager à deux, au bureau ou à la maison.",
    priceMin: 5500,
    priceMax: 8000,
    category: "formule",
    accent: "ember",
  },
  {
    id: "famille",
    name: "Plateau Famille",
    description: "Assortiment généreux pour 4 personnes. Braisés, garnitures, boissons.",
    priceMin: 12000,
    priceMax: 18000,
    category: "formule",
    accent: "flame",
    signature: true,
  },
  {
    id: "evenement",
    name: "Plateau Événement",
    description: "Grand format traiteur pour 10 personnes. Anniversaires, baptêmes, after-work.",
    priceMin: 25000,
    priceMax: 40000,
    category: "formule",
    accent: "flame",
    signature: true,
  },
];

export const formatPrice = (item: MenuItem) =>
  item.priceMin === item.priceMax
    ? `${item.priceMin.toLocaleString("fr-FR")} FCFA`
    : `${item.priceMin.toLocaleString("fr-FR")} – ${item.priceMax.toLocaleString("fr-FR")} FCFA`;
