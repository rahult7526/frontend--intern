import type { Course } from "@/lib/types";
import { CourseCard } from "@/components/CourseCard";

interface CourseGridProps {
  courses: Course[];
}

export function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <article className="rounded-3xl border border-border bg-surface p-8 text-slate-300 md:col-span-2">
        <h2 className="font-display text-xl font-bold text-white">No courses yet</h2>
        <p className="mt-2 text-sm text-slate-400">
          Add a course in Supabase and it will appear here.
        </p>
      </article>
    );
  }

  return (
    <section className="contents" aria-label="Current courses">
      {courses.map((course, index) => (
        <CourseCard key={course.id} course={course} index={index} />
      ))}
    </section>
  );
}
