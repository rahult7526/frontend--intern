"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { cn } from "@/utils/cn";

interface MotionTileProps extends PropsWithChildren {
  className?: string;
}

export const tileVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function MotionTile({ children, className }: MotionTileProps) {
  return (
    <motion.article
      variants={tileVariants}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl transition-colors duration-300 hover:border-violet-500/40 hover:shadow-glow",
        className,
      )}
    >
      {children}
    </motion.article>
  );
}
