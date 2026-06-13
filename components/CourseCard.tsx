"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import type { Course } from "@/lib/types";
import { getIcon } from "@/utils/icons";
import { MotionTile } from "@/components/MotionTile";

const themes = [
  "from-violet-500/20 via-transparent to-cyan-400/10",
  "from-cyan-400/20 via-transparent to-blue-500/10",
  "from-amber-400/20 via-transparent to-orange-500/10",
  "from-fuchsia-500/20 via-transparent to-violet-500/10",
];

interface CourseCardProps {
  course: Course;
  index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
  const Icon = getIcon(course.icon_name);
  const progressValue = useMotionValue(0);
  const width = useTransform(progressValue, (value) => `${value}%`);
  const lessons = 8 + ((index * 5 + course.progress) % 17);

  useEffect(() => {
    const controls = animate(progressValue, course.progress, {
      duration: 1.2,
      ease: "easeOut",
      delay: 0.3,
    });
    return controls.stop;
  }, [course.progress, progressValue]);

  return (
    <MotionTile className="group min-h-64 p-7">
      <span
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-br ${themes[index % themes.length]}`}
      />
      <span className="grain pointer-events-none absolute inset-0 opacity-30" />
      <section className="relative flex h-full flex-col">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/10 text-white">
          <Icon size={23} strokeWidth={1.8} />
        </span>
        <h2 className="mt-8 max-w-xs font-display text-xl font-bold leading-tight text-white">
          {course.title}
        </h2>
        <p className="mt-2 text-sm text-slate-400">{lessons} lessons</p>
        <section className="mt-auto pt-8" aria-label={`${course.progress}% complete`}>
          <header className="mb-3 flex items-center justify-between text-xs">
            <span className="font-medium uppercase tracking-[0.18em] text-slate-500">
              Progress
            </span>
            <span className="font-semibold text-slate-200">{course.progress}%</span>
          </header>
          <span className="block h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.span
              style={{ width }}
              className="block h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
            />
          </span>
        </section>
      </section>
    </MotionTile>
  );
}
