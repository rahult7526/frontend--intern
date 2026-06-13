"use client";

import { AlertTriangle } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-screen flex-1 place-items-center p-6">
      <article className="w-full max-w-lg rounded-3xl border border-rose-400/20 bg-surface p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-rose-400/10 text-rose-300">
          <AlertTriangle size={26} />
        </span>
        <h1 className="mt-6 font-display text-2xl font-bold text-white">Something went off course</h1>
        <p className="mt-3 text-sm text-slate-400">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-7 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-500"
        >
          Try again
        </button>
      </article>
    </main>
  );
}
