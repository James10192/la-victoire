import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lavictoire-abidjan.vercel.app"),
  title: {
    default: "La Victoire — Poisson & Poulet Braisés à Port-Bouët",
    template: "%s · La Victoire",
  },
  description:
    "Dark kitchen à Port-Bouët, Abidjan. Poisson et poulet braisés sur charbon, cuisine ivoirienne authentique. Commande directe via WhatsApp, Glovo et Yango Food.",
  keywords: [
    "braisé Port-Bouët",
    "poisson braisé Abidjan",
    "poulet braisé Abidjan",
    "dark kitchen Côte d'Ivoire",
    "cuisine africaine livraison",
    "attiéké poisson",
    "garba Abidjan",
    "traiteur événement Abidjan",
  ],
  authors: [{ name: "Nancy Djedje-Li" }],
  creator: "La Victoire",
  publisher: "La Victoire",
  openGraph: {
    type: "website",
    locale: "fr_CI",
    url: "https://lavictoire-abidjan.vercel.app",
    siteName: "La Victoire",
    title: "La Victoire — Saveurs Braisées d'Afrique",
    description:
      "Poisson et poulet braisés, plats ivoiriens. Livré à Port-Bouët, Koumassi, Marcory, Treichville.",
    images: [
      {
        url: "/brand/logo-badge-dark.png",
        width: 1200,
        height: 1200,
        alt: "La Victoire — Dark Kitchen à Abidjan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "La Victoire — Saveurs Braisées d'Afrique",
    description:
      "Poisson et poulet braisés à Port-Bouët, Abidjan. Commande WhatsApp, Glovo, Yango Food.",
    images: ["/brand/logo-badge-dark.png"],
  },
  icons: {
    icon: [
      { url: "/brand/logo-appicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/brand/logo-appicon.png", sizes: "180x180" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  category: "restaurant",
};

export const viewport: Viewport = {
  themeColor: "#2C2415",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-screen">
        <SmoothScroll />
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
