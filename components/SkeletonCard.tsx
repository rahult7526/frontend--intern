"use client";

import { motion } from "framer-motion";

export function SkeletonCard() {
  return (
    <motion.article
      animate={{ opacity: [0.4, 0.8, 0.4] }}
      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      className="min-h-64 rounded-3xl border border-border bg-surface p-7"
      aria-label="Loading course"
    >
      <span className="block h-12 w-12 rounded-2xl bg-white/10" />
      <span className="mt-10 block h-5 w-3/4 rounded bg-white/10" />
      <span className="mt-3 block h-4 w-1/3 rounded bg-white/5" />
      <span className="mt-12 block h-2 w-full rounded-full bg-white/10" />
    </motion.article>
  );
}

export function SkeletonGrid() {
  return (
    <section className="contents" aria-label="Loading courses">
      {Array.from({ length: 4 }, (_, index) => (
        <SkeletonCard key={index} />
      ))}
    </section>
  );
}
