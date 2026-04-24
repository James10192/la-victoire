"use client";

import { motion } from "motion/react";
import { buildWhatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { formatPrice, type MenuItem } from "@/data/menu";
import { cn } from "@/lib/cn";

const accentMap = {
  gold: "var(--color-gold)",
  flame: "var(--color-flame)",
  ember: "var(--color-ember)",
} as const;

type Props = {
  item: MenuItem;
  index: number;
};

export default function MenuCard({ item, index }: Props) {
  const accent = accentMap[item.accent ?? "gold"];

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 4) * 0.08,
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-[var(--color-paper)] p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
    >
      {/* Accent bar */}
      <div
        aria-hidden
        className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 transition-transform duration-700 ease-out group-hover:scale-y-100"
        style={{ backgroundColor: accent }}
      />

      {/* Signature badge */}
      {item.signature && (
        <span
          className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ink)] px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]"
        >
          <svg className="h-2.5 w-2.5" viewBox="0 0 10 10" fill="currentColor" aria-hidden>
            <path d="M5 0l1.5 3.2L10 4l-2.5 2.4L8 10 5 8.2 2 10l.5-3.6L0 4l3.5-.8L5 0z" />
          </svg>
          Signature
        </span>
      )}

      {/* Icon illustration */}
      <div
        aria-hidden
        className="mb-6 grid h-14 w-14 place-items-center rounded-xl"
        style={{
          backgroundColor: `color-mix(in oklab, ${accent} 14%, transparent)`,
          color: accent,
        }}
      >
        {item.category === "braise" && (
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2s3 3 3 6-3 4-3 7 3 4 3 7" />
            <path d="M8 6s2 2 2 4-2 3-2 5 2 3 2 4" />
            <path d="M16 8s1 1 1 3-1 2-1 4" />
          </svg>
        )}
        {item.category === "africain" && (
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="13" r="8" />
            <path d="M4 13h16" />
            <path d="M9 13v-3M15 13v-3M12 13v-5" />
          </svg>
        )}
        {item.category === "formule" && (
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="6" width="18" height="14" rx="2" />
            <path d="M7 2v4M17 2v4M3 11h18" />
          </svg>
        )}
      </div>

      {/* Content */}
      <h3 className="font-display text-2xl md:text-[1.6rem] leading-tight text-[var(--color-ink)] mb-2">
        {item.name}
      </h3>
      <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-6 flex-1">
        {item.description}
      </p>

      <div className="flex items-center justify-between gap-3 pt-4 border-t border-dashed border-[var(--color-ink)]/15">
        <span
          className={cn(
            "font-display text-lg font-semibold",
          )}
          style={{ color: accent }}
        >
          {formatPrice(item)}
        </span>
        <a
          href={buildWhatsappUrl(whatsappMessages.menuItem(item.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-flame)] transition-colors"
          aria-label={`Commander ${item.name} sur WhatsApp`}
        >
          Commander
          <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </motion.article>
  );
}
