import { Suspense } from "react";
import { ActivityTile } from "@/components/ActivityTile";
import { CourseGrid } from "@/components/CourseGrid";
import { DashboardMotion } from "@/components/DashboardMotion";
import { HeroTile } from "@/components/HeroTile";
import { SkeletonGrid } from "@/components/SkeletonCard";
import { StreakTile } from "@/components/StreakTile";
import { getCourses } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const courses = await getCourses();

  return (
    <main className="min-w-0 flex-1 px-4 pb-24 pt-5 sm:px-6 md:pb-8 lg:px-8 lg:py-8">
      <DashboardMotion>
        <HeroTile />
        <StreakTile />
        <Suspense fallback={<SkeletonGrid />}>
          <CourseGrid courses={courses} />
        </Suspense>
        <ActivityTile />
      </DashboardMotion>
    </main>
  );
}
