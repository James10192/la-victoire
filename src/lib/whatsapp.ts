export const WHATSAPP_NUMBER = "2250142249553";
export const WHATSAPP_NUMBER_ALT = "2250708413484";

export const GLOVO_URL = "https://glovoapp.com/ci/fr/abidjan/";
export const YANGO_URL = "https://yango.com/en_ci/";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=100087233409218";

export const buildWhatsappUrl = (message: string, number = WHATSAPP_NUMBER) => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
};

export const whatsappMessages = {
  heroCta: "Bonjour La Victoire, je souhaite voir le menu du jour.",
  menuItem: (name: string) => `Bonjour La Victoire, je voudrais commander : ${name}.`,
  eventQuote: "Bonjour La Victoire, je souhaite un devis pour un événement (date, nombre de personnes, menu souhaité) :",
  partnership: "Bonjour La Victoire, je représente une entreprise et souhaite organiser des déjeuners d'équipe.",
  general: "Bonjour La Victoire !",
};
