import { SkeletonGrid } from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <main className="min-w-0 flex-1 px-4 pb-24 pt-5 sm:px-6 md:pb-8 lg:px-8 lg:py-8">
      <section className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <SkeletonGrid />
      </section>
    </main>
  );
}
