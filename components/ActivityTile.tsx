"use client";

import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { MotionTile } from "@/components/MotionTile";

const activity = [
  0, 1, 2, 0, 3, 1, 4, 2, 0, 1, 3, 4, 2, 2, 1, 0, 3, 4, 4, 2, 1, 3, 0, 2,
  4, 3, 1, 2, 0, 1, 2, 4, 3, 2, 1,
];

export function ActivityTile() {
  return (
    <MotionTile className="p-7 md:col-span-2 lg:col-span-2">
      <header className="flex items-start justify-between">
        <section>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Learning rhythm
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white">Recent activity</h2>
        </section>
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 text-slate-400">
          <CalendarDays size={19} />
        </span>
      </header>
      <section className="mt-8 grid grid-flow-col grid-rows-5 gap-2" aria-label="Activity heatmap">
        {activity.map((level, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35 + index * 0.018 }}
            className="aspect-square min-w-2 rounded-[4px]"
            style={{
              backgroundColor:
                level === 0 ? "rgba(255,255,255,0.05)" : `rgba(124,58,237,${0.2 + level * 0.18})`,
            }}
          />
        ))}
      </section>
      <footer className="mt-5 flex justify-between text-xs text-slate-500">
        <span>5 weeks ago</span>
        <span>Today</span>
      </footer>
    </MotionTile>
  );
}
