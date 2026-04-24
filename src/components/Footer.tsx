"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  buildWhatsappUrl,
  whatsappMessages,
  WHATSAPP_NUMBER,
} from "@/lib/whatsapp";

export default function Footer() {
  const formattedPhone = `+${WHATSAPP_NUMBER.slice(0, 3)} ${WHATSAPP_NUMBER.slice(3, 5)} ${WHATSAPP_NUMBER.slice(5, 7)} ${WHATSAPP_NUMBER.slice(7, 9)} ${WHATSAPP_NUMBER.slice(9)}`;

  return (
    <footer
      id="contact"
      className="relative bg-[var(--color-paper)] text-[var(--color-ink)] pt-20 md:pt-28 pb-10"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative h-16 w-48 mb-6">
              <Image
                src="/brand/logo-horizontal.png"
                alt="La Victoire"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="font-display italic text-xl leading-snug text-[var(--color-ink-soft)] max-w-md mb-6">
              Saveurs Braisées d&apos;Afrique. Cuisiné chaque jour à Port-Bouët,
              livré partout à Abidjan.
            </p>

            <div className="flex flex-wrap gap-3">
              {[
                { label: "Instagram", href: "https://instagram.com/lavictoire.ci" },
                { label: "TikTok", href: "https://tiktok.com/@lavictoire.ci" },
                { label: "Facebook", href: "https://facebook.com/lavictoire.ci" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-[var(--color-ink)]/20 px-4 py-2 text-xs font-medium transition-all hover:border-[var(--color-flame)] hover:text-[var(--color-flame)] hover:-translate-y-0.5"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-gold-deep)] mb-5">
              Contact
            </p>
            <ul className="space-y-4 text-sm">
              <li>
                <p className="text-[var(--color-muted)] mb-1">Adresse</p>
                <p className="font-medium">Port-Bouët, Abidjan<br />Côte d&apos;Ivoire</p>
              </li>
              <li>
                <p className="text-[var(--color-muted)] mb-1">Téléphone</p>
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="font-medium hover:text-[var(--color-flame)] transition-colors"
                >
                  {formattedPhone}
                </a>
              </li>
              <li>
                <p className="text-[var(--color-muted)] mb-1">WhatsApp</p>
                <a
                  href={buildWhatsappUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--color-flame)] hover:underline"
                >
                  Ouvrir la conversation →
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Hours + zones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-gold-deep)] mb-5">
              Horaires & Livraison
            </p>
            <ul className="space-y-4 text-sm">
              <li>
                <p className="text-[var(--color-muted)] mb-1">Service</p>
                <p className="font-medium">Lun — Sam</p>
                <p className="text-[var(--color-muted)]">10h30 — 21h00</p>
              </li>
              <li>
                <p className="text-[var(--color-muted)] mb-1">Zones livrées</p>
                <p className="font-medium">Port-Bouët · Koumassi<br />Marcory · Treichville</p>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Giant brand signature */}
        <div className="mt-20 md:mt-28 relative overflow-hidden">
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display italic text-[18vw] md:text-[14vw] leading-[0.8] tracking-tight text-[var(--color-ink)]"
          >
            La Victoire.
          </motion.p>
          <span
            aria-hidden
            className="pointer-events-none absolute right-0 bottom-4 md:bottom-10 text-[var(--color-flame)] text-3xl md:text-5xl rotate-[-8deg]"
          >
            ★
          </span>
        </div>

        {/* Legal */}
        <div className="mt-8 flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between border-t border-[var(--color-ink)]/10 pt-6 text-xs text-[var(--color-muted)]">
          <p>
            © {new Date().getFullYear()} La Victoire — Dark Kitchen.
            Tous droits réservés.
          </p>
          <p>
            Fait à Abidjan avec <span className="text-[var(--color-flame)]">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
