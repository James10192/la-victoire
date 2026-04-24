import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { menu, formatPrice } from "@/data/menu";

export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "La Victoire",
    alternateName: "La Victoire — Saveurs Braisées d'Afrique",
    description:
      "Dark kitchen à Port-Bouët, Abidjan. Poisson et poulet braisés, cuisine ivoirienne authentique. Livraison via WhatsApp, Glovo, Jumia Food.",
    url: "https://lavictoire-abidjan.vercel.app",
    telephone: `+${WHATSAPP_NUMBER}`,
    priceRange: "$$",
    servesCuisine: ["African", "Ivorian", "West African"],
    acceptsReservations: false,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Port-Bouët",
      addressRegion: "Abidjan",
      addressCountry: "CI",
    },
    areaServed: [
      { "@type": "City", name: "Port-Bouët" },
      { "@type": "City", name: "Koumassi" },
      { "@type": "City", name: "Marcory" },
      { "@type": "City", name: "Treichville" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:30",
      closes: "21:00",
    },
    hasMenu: {
      "@type": "Menu",
      name: "Menu La Victoire",
      hasMenuSection: [
        {
          "@type": "MenuSection",
          name: "Braisés",
          hasMenuItem: menu
            .filter((m) => m.category === "braise")
            .map((m) => ({
              "@type": "MenuItem",
              name: m.name,
              description: m.description,
              offers: {
                "@type": "Offer",
                price: m.priceMin,
                priceCurrency: "XOF",
                priceSpecification: {
                  "@type": "PriceSpecification",
                  minPrice: m.priceMin,
                  maxPrice: m.priceMax,
                  priceCurrency: "XOF",
                },
              },
            })),
        },
      ],
    },
    sameAs: [
      "https://instagram.com/lavictoire.ci",
      "https://tiktok.com/@lavictoire.ci",
      "https://facebook.com/lavictoire.ci",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
