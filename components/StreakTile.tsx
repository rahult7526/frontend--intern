"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Flame } from "lucide-react";
import { useEffect } from "react";
import { MotionTile } from "@/components/MotionTile";

export function StreakTile() {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (value) => Math.round(value));

  useEffect(() => {
    const controls = animate(count, 12, { duration: 1.1, delay: 0.25 });
    return controls.stop;
  }, [count]);

  return (
    <MotionTile className="min-h-64 bg-gradient-to-br from-amber-500/15 to-surface p-7">
      <section className="flex h-full flex-col justify-between">
        <header className="flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-400/15 text-amber-300">
            <Flame size={22} fill="currentColor" />
          </span>
          <span className="rounded-full border border-amber-300/15 bg-amber-300/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">
            Personal best
          </span>
        </header>
        <section>
          <p className="text-sm text-slate-400">Current streak</p>
          <p className="mt-1 font-display text-5xl font-bold text-white">
            <motion.span>{rounded}</motion.span>
            <span className="ml-2 text-lg text-slate-400">days</span>
          </p>
          <p className="mt-4 text-xs text-slate-500">Keep showing up. You are on a roll.</p>
        </section>
      </section>
    </MotionTile>
  );
}
