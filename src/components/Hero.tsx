"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { buildWhatsappUrl, whatsappMessages } from "@/lib/whatsapp";

const FlameScene = dynamic(() => import("./FlameScene"), {
  ssr: false,
  loading: () => null,
});

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-[var(--color-ink)] text-[var(--color-bg)] min-h-screen flex flex-col"
    >
      {/* Background 3D scene */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-95">
        <FlameScene />
      </div>

      {/* Radial warmth overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(162,35,34,0.35) 0%, transparent 55%), radial-gradient(ellipse at 50% 20%, rgba(44,36,21,0.9) 0%, rgba(44,36,21,0.2) 60%)",
        }}
      />

      {/* Topbar */}
      <header className="relative z-20 flex items-center justify-between px-6 md:px-12 py-6">
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 md:h-14 md:w-14 rounded-2xl overflow-hidden ring-1 ring-[var(--color-gold)]/30">
            <Image
              src="/brand/logo-appicon.png"
              alt="La Victoire"
              fill
              className="object-cover drop-shadow-[0_0_20px_rgba(232,119,34,0.4)]"
              priority
            />
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="font-display text-lg md:text-xl tracking-wide">La Victoire</p>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Saveurs Braisées d&apos;Afrique
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#menu" className="hover:text-[var(--color-gold)] transition-colors">
            Le Menu
          </a>
          <a href="#commander" className="hover:text-[var(--color-gold)] transition-colors">
            Commander
          </a>
          <a href="#evenement" className="hover:text-[var(--color-gold)] transition-colors">
            Événements
          </a>
          <a href="#contact" className="hover:text-[var(--color-gold)] transition-colors">
            Contact
          </a>
        </nav>

        <a
          href={buildWhatsappUrl(whatsappMessages.heroCta)}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-2 rounded-full bg-[var(--color-flame)] px-4 md:px-5 py-2.5 text-xs md:text-sm font-medium text-[var(--color-bg)] transition-all hover:bg-[var(--color-flame-bright)] shadow-[0_0_30px_rgba(162,35,34,0.4)]"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4C7.58 4 3.96 7.62 3.96 12.09c0 1.43.37 2.82 1.08 4.05L3.9 20.2l4.16-1.09a8.04 8.04 0 0 0 3.99 1.02h.01c4.47 0 8.09-3.62 8.09-8.09a8.03 8.03 0 0 0-2.55-5.72Zm-5.55 12.44a6.72 6.72 0 0 1-3.42-.94l-.25-.14-2.47.65.66-2.41-.16-.25a6.66 6.66 0 0 1-1.02-3.58 6.72 6.72 0 0 1 6.73-6.72c1.8 0 3.49.7 4.76 1.97a6.7 6.7 0 0 1 1.97 4.76 6.72 6.72 0 0 1-6.8 6.66Z" />
          </svg>
          <span>Commander</span>
        </a>
      </header>

      {/* Main content */}
      <div className="relative z-20 flex-1 flex items-center px-6 md:px-12 pb-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full max-w-5xl"
        >
          <motion.div variants={item} className="mb-6 flex items-center gap-3">
            <span className="h-px w-12 bg-[var(--color-gold)]" />
            <span className="text-[11px] md:text-xs uppercase tracking-[0.3em] text-[var(--color-gold)]">
              Dark Kitchen · Port-Bouët · Abidjan
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-black tracking-tight text-[15vw] md:text-[10vw] lg:text-[8.5rem] leading-[0.88] mb-6"
          >
            <span className="block">Le Braisé</span>
            <span className="block italic text-[var(--color-gold)]">
              Authentique,
            </span>
            <span className="block">Livré Chaud.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-xl text-base md:text-lg text-[var(--color-bg)]/80 leading-relaxed mb-10"
          >
            Poisson et poulet braisés sur charbon, foutou, placali, garba. La cuisine
            ivoirienne de Nancy — servie par WhatsApp, Glovo et Jumia Food.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsappUrl(whatsappMessages.heroCta)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-bg)] px-7 py-4 font-medium text-[var(--color-ink)] transition-all hover:scale-[1.02] hover:shadow-[var(--shadow-ember)]"
            >
              <span>Commander sur WhatsApp</span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--color-flame)] text-[var(--color-bg)] transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-bg)]/30 px-6 py-4 text-sm font-medium text-[var(--color-bg)] transition-all hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              <span>Voir le menu</span>
              <span className="text-lg">↓</span>
            </a>
          </motion.div>

          {/* Key figures row */}
          <motion.div
            variants={item}
            className="mt-16 grid grid-cols-3 gap-6 max-w-2xl border-t border-[var(--color-bg)]/15 pt-8"
          >
            {[
              { k: "+10", v: "plats signature" },
              { k: "3", v: "canaux de commande" },
              { k: "4", v: "communes livrées" },
            ].map((stat) => (
              <div key={stat.v}>
                <p className="font-display text-3xl md:text-4xl text-[var(--color-gold)]">
                  {stat.k}
                </p>
                <p className="text-xs md:text-sm text-[var(--color-bg)]/60 mt-1">
                  {stat.v}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[var(--color-bg)]/50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="h-10 w-px bg-gradient-to-b from-[var(--color-gold)] to-transparent" />
      </motion.div>
    </section>
  );
}
