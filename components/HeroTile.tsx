import { ArrowUpRight, Sparkles } from "lucide-react";

export function HeroTile() {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 md:col-span-2">
      <span className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />
      <span className="absolute bottom-0 right-24 h-36 w-36 rounded-full bg-cyan-500/10 blur-3xl" />
      <section className="relative flex h-full min-h-48 flex-col justify-between">
        <header>
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-violet-300">
            <Sparkles size={14} />
            Saturday, June 6
          </p>
          <h1 className="mt-5 max-w-xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-5xl">
            Build momentum,
            <span className="block text-slate-500">one lesson at a time.</span>
          </h1>
        </header>
        <footer className="mt-8 flex items-center gap-7">
          <p>
            <span className="block text-2xl font-semibold text-white">4</span>
            <span className="text-xs text-slate-500">Active courses</span>
          </p>
          <span className="h-8 w-px bg-white/10" />
          <p>
            <span className="flex items-center gap-1 text-2xl font-semibold text-white">
              67% <ArrowUpRight className="text-cyan-400" size={18} />
            </span>
            <span className="text-xs text-slate-500">Avg. completion</span>
          </p>
        </footer>
      </section>
    </article>
  );
}
