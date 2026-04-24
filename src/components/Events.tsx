"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { buildWhatsappUrl, whatsappMessages } from "@/lib/whatsapp";

const highlights = [
  { n: "10+", label: "personnes" },
  { n: "25k", label: "à partir de · FCFA" },
  { n: "48h", label: "de préavis" },
];

export default function Events() {
  return (
    <section
      id="evenement"
      className="relative bg-[var(--color-ink)] text-[var(--color-bg)] py-24 md:py-32 overflow-hidden"
    >
      {/* Decorative logo watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 opacity-[0.06] w-[700px] h-[700px]"
      >
        <Image
          src="/brand/logo-appicon.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Warm glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 100%, rgba(232,119,34,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 0%, rgba(162,35,34,0.18) 0%, transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 grid gap-16 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-px w-10 bg-[var(--color-gold)]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-gold)]">
              Traiteur · Événements · Entreprises
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl md:text-7xl leading-[0.95] mb-6"
          >
            Vos célébrations,
            <br />
            <span className="italic text-[var(--color-gold)]">nos braisés.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base md:text-lg text-[var(--color-bg)]/75 leading-relaxed max-w-xl mb-10"
          >
            Anniversaires, baptêmes, after-work, déjeuners d&apos;équipe.
            Plateaux pour 10, 30 ou 100 personnes — préparés avec le soin
            des grands jours.
          </motion.p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-6 border-y border-[var(--color-bg)]/15 py-8 mb-10 max-w-lg">
            {highlights.map((h) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="font-display text-3xl md:text-4xl text-[var(--color-gold)]">
                  {h.n}
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-bg)]/50 mt-1">
                  {h.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.a
            href={buildWhatsappUrl(whatsappMessages.eventQuote)}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-flame)] px-7 py-4 font-medium text-[var(--color-bg)] transition-all hover:bg-[var(--color-flame-bright)] shadow-[var(--shadow-ember)]"
          >
            <span>Demander un devis</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--color-bg)] text-[var(--color-flame)] transition-transform group-hover:translate-x-1">
              →
            </span>
          </motion.a>
        </div>

        {/* Right: testimonial-style card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative rounded-3xl border border-[var(--color-bg)]/10 bg-[var(--color-ink-soft)] p-8 md:p-10 backdrop-blur">
            <svg className="mb-6 h-10 w-10 text-[var(--color-gold)]" viewBox="0 0 32 32" fill="currentColor" aria-hidden>
              <path d="M13 18.8c0-3.4 1-6.3 2.9-8.6C17.9 7.9 20.5 6.4 24 6l.5 3c-2.4.4-4.3 1.3-5.7 2.9-1.3 1.5-2 3.4-2 5.7h4.4v9.4H13v-8.2zM1 18.8c0-3.4 1-6.3 2.9-8.6C5.9 7.9 8.5 6.4 12 6l.5 3c-2.4.4-4.3 1.3-5.7 2.9C5.5 13.4 4.8 15.3 4.8 17.6h4.4v9.4H1v-8.2z" />
            </svg>
            <p className="font-display text-2xl md:text-3xl italic leading-snug text-[var(--color-bg)] mb-8">
              &ldquo;Chaque plat est pensé pour rappeler la maison.
              Le feu, la patience, le partage — c&apos;est tout ce que
              la cuisine ivoirienne a de plus beau.&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 rounded-full overflow-hidden bg-[var(--color-gold)]/20 ring-1 ring-[var(--color-gold)]/30">
                <div className="absolute inset-0 grid place-items-center font-display text-xl text-[var(--color-gold)]">
                  N
                </div>
              </div>
              <div>
                <p className="font-medium text-[var(--color-bg)]">Nancy Djedje-Li</p>
                <p className="text-xs text-[var(--color-bg)]/60">Fondatrice & Cheffe cuisinière</p>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="absolute -left-3 top-10 h-16 w-1 bg-[var(--color-flame)] rounded-r" />
          </div>

          {/* Floating label */}
          <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6 rounded-2xl bg-[var(--color-gold)] px-4 py-3 text-[var(--color-ink)] shadow-[var(--shadow-lift)] rotate-3">
            <p className="font-display text-xs uppercase tracking-[0.2em] leading-tight">
              Sur devis<br />personnalisé
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
