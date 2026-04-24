"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { categories, menu, type MenuCategory } from "@/data/menu";
import MenuCard from "./MenuCard";
import { cn } from "@/lib/cn";

const CAT_ORDER: MenuCategory[] = ["braise", "africain", "formule"];

export default function Menu() {
  const [active, setActive] = useState<MenuCategory>("braise");
  const visible = menu.filter((m) => m.category === active);
  const cat = categories[active];

  return (
    <section
      id="menu"
      className="relative bg-[var(--color-bg)] bg-grain py-24 md:py-32 overflow-hidden"
    >
      {/* Marquee band */}
      <div className="absolute left-0 right-0 top-0 overflow-hidden border-y border-[var(--color-ink)]/10 bg-[var(--color-paper)]/60 py-3">
        <div className="flex whitespace-nowrap animate-marquee text-xs uppercase tracking-[0.3em] text-[var(--color-ink-soft)]">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-8 px-4">
              {[
                "Poisson braisé",
                "·",
                "Poulet mariné 24h",
                "·",
                "Charbon de bois",
                "·",
                "Attiéké frais",
                "·",
                "Livré chaud",
                "·",
                "Port-Bouët",
                "·",
                "Made in Abidjan",
                "·",
              ].map((w, i) => (
                <span key={`${dup}-${i}`} className="inline-block">
                  {w}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 pt-20">
        {/* Section header */}
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="h-px w-10 bg-[var(--color-flame)]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-flame)]">
                La Carte
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl md:text-7xl leading-[0.95] text-[var(--color-ink)]"
            >
              Des saveurs<br />
              <span className="italic text-gradient-gold">brûlantes</span> et
              <br />
              franches.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-[var(--color-muted)] leading-relaxed max-w-md md:ml-auto"
          >
            Chaque plat est cuisiné à la commande, depuis notre cuisine à
            Port-Bouët. Produits frais du marché, charbon de bois, zéro
            raccourci — juste le goût que vous aimez.
          </motion.p>
        </div>

        {/* Category tabs */}
        <div className="sticky top-3 z-30 mb-12 flex flex-wrap gap-2 justify-center md:justify-start backdrop-blur">
          <div className="inline-flex rounded-full bg-[var(--color-ink)] p-1 shadow-[var(--shadow-soft)]">
            {CAT_ORDER.map((key) => {
              const c = categories[key];
              const isActive = active === key;
              return (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={cn(
                    "relative rounded-full px-4 md:px-6 py-2.5 text-xs md:text-sm font-medium transition-colors",
                    isActive
                      ? "text-[var(--color-ink)]"
                      : "text-[var(--color-bg)]/70 hover:text-[var(--color-bg)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 rounded-full bg-[var(--color-gold)]"
                      transition={{ type: "spring", duration: 0.55, bounce: 0.18 }}
                    />
                  )}
                  <span className="relative">{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active cat kicker + tagline */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-xl"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--color-gold-deep)] mb-2">
            {cat.kicker}
          </p>
          <p className="font-display text-xl md:text-2xl italic text-[var(--color-ink)] leading-snug">
            {cat.tagline}
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          key={`grid-${active}`}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05 } },
          }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
