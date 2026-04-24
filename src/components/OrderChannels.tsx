"use client";

import { motion } from "motion/react";
import {
  buildWhatsappUrl,
  whatsappMessages,
  GLOVO_URL,
  JUMIA_URL,
} from "@/lib/whatsapp";

type Channel = {
  key: "whatsapp" | "glovo" | "jumia";
  name: string;
  tagline: string;
  description: string;
  href: string;
  accent: string;
  bg: string;
  textColor: string;
  badge?: string;
  icon: React.ReactNode;
};

const channels: Channel[] = [
  {
    key: "whatsapp",
    name: "WhatsApp",
    tagline: "Direct, sans friction",
    description:
      "Commandez en discutant. Menu, prix, paiement — tout se fait dans une conversation.",
    href: buildWhatsappUrl(whatsappMessages.heroCta),
    accent: "#25D366",
    bg: "#2C2415",
    textColor: "#FAF4E8",
    badge: "Recommandé",
    icon: (
      <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7">
        <path d="M23.09 8.83A9.9 9.9 0 0 0 16.02 6C10.37 6 5.79 10.58 5.79 16.22c0 1.8.47 3.56 1.37 5.12L5.7 27.1l5.88-1.54a10.17 10.17 0 0 0 4.44 1.01h.01c5.64 0 10.23-4.58 10.23-10.22a10.14 10.14 0 0 0-3.17-7.52zM16.02 24.83a8.45 8.45 0 0 1-4.32-1.18l-.31-.18-3.14.82.84-3.05-.2-.32a8.43 8.43 0 0 1-1.29-4.5c0-4.68 3.81-8.48 8.49-8.48a8.43 8.43 0 0 1 6 2.49 8.4 8.4 0 0 1 2.48 5.99c0 4.68-3.88 8.41-8.55 8.41z" />
      </svg>
    ),
  },
  {
    key: "glovo",
    name: "Glovo",
    tagline: "Livraison express",
    description:
      "Retrouvez-nous sur l'app jaune. Livraison rapide dans toute la zone couverte.",
    href: GLOVO_URL,
    accent: "#FFC244",
    bg: "#FFC244",
    textColor: "#2C2415",
    icon: (
      <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7">
        <path d="M16 3C9.4 3 4 8.4 4 15c0 5 3.1 9.3 7.5 11v3h9v-3c4.4-1.7 7.5-6 7.5-11 0-6.6-5.4-12-12-12zm0 20a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" />
      </svg>
    ),
  },
  {
    key: "jumia",
    name: "Jumia Food",
    tagline: "Catalogue complet",
    description:
      "Parcourez notre menu complet, avis clients, et bons plans directement sur Jumia Food.",
    href: JUMIA_URL,
    accent: "#F68B1E",
    bg: "#F5EDD8",
    textColor: "#2C2415",
    icon: (
      <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7">
        <path d="M16 2L3 8v10c0 7.4 5.5 14 13 15 7.5-1 13-7.6 13-15V8L16 2zm0 2.8l10 4.7V18c0 5.9-4.3 11.3-10 12.1-5.7-.8-10-6.2-10-12.1V9.5l10-4.7z" />
        <circle cx="16" cy="16" r="4" />
      </svg>
    ),
  },
];

export default function OrderChannels() {
  return (
    <section
      id="commander"
      className="relative bg-[var(--color-paper-deep)] py-24 md:py-32 overflow-hidden"
    >
      <div className="divider-ethnic absolute left-0 right-0 top-10" aria-hidden />

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl mb-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-px w-10 bg-[var(--color-flame)]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-flame)]">
              Trois façons de commander
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl md:text-7xl leading-[0.95] text-[var(--color-ink)] mb-5"
          >
            Choisissez votre
            <br />
            <span className="italic text-[var(--color-flame)]">canal.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-[var(--color-muted)] leading-relaxed"
          >
            WhatsApp pour le contact direct. Glovo et Jumia Food pour la
            découverte et la livraison instantanée.
          </motion.p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {channels.map((ch, i) => (
            <motion.a
              key={ch.key}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.1,
              }}
              className="group relative flex flex-col overflow-hidden rounded-3xl p-8 md:p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]"
              style={{ backgroundColor: ch.bg, color: ch.textColor }}
            >
              {/* Giant watermark number */}
              <span
                aria-hidden
                className="absolute right-6 bottom-6 font-display text-[8rem] leading-none opacity-10 pointer-events-none"
              >
                0{i + 1}
              </span>

              {ch.badge && (
                <span className="mb-6 self-start inline-flex items-center gap-1.5 rounded-full bg-[var(--color-flame)] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[var(--color-bg)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-bg)] animate-pulse" />
                  {ch.badge}
                </span>
              )}

              <div
                className="mb-6 grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
                style={{ backgroundColor: ch.accent, color: ch.bg === ch.accent ? ch.textColor : "#fff" }}
              >
                {ch.icon}
              </div>

              <p className="text-[11px] uppercase tracking-[0.3em] opacity-70 mb-2">
                {ch.tagline}
              </p>
              <h3 className="font-display text-4xl md:text-5xl mb-4">
                {ch.name}
              </h3>
              <p className="text-sm leading-relaxed opacity-80 mb-8 max-w-xs">
                {ch.description}
              </p>

              <div className="mt-auto inline-flex items-center gap-2 text-sm font-medium">
                <span>Ouvrir {ch.name}</span>
                <svg className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Small notice */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center text-xs text-[var(--color-muted)]"
        >
          Prix légèrement majorés sur Glovo et Jumia pour couvrir les commissions plateformes.
        </motion.p>
      </div>
    </section>
  );
}
