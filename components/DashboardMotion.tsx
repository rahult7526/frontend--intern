"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

export function DashboardMotion({ children }: PropsWithChildren) {
  return (
    <motion.div
      variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      initial="hidden"
      animate="show"
      className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      {children}
    </motion.div>
  );
}
