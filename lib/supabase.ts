import { createServerClient } from "@supabase/ssr";
import type { Course } from "@/lib/types";

const fallbackCourses: Course[] = [
  {
    id: "demo-react",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Code",
    created_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "demo-ml",
    title: "Machine Learning Fundamentals",
    progress: 48,
    icon_name: "Brain",
    created_at: "2026-01-02T00:00:00.000Z",
  },
  {
    id: "demo-python",
    title: "Python for Data Science",
    progress: 91,
    icon_name: "Terminal",
    created_at: "2026-01-03T00:00:00.000Z",
  },
  {
    id: "demo-system-design",
    title: "System Design & Architecture",
    progress: 32,
    icon_name: "Globe",
    created_at: "2026-01-04T00:00:00.000Z",
  },
];

export async function getCourses(): Promise<Course[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return fallbackCourses;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => [],
      setAll: () => undefined,
    },
  });

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Unable to fetch courses:", error.message);
    return [];
  }

  return (data ?? []) as Course[];
}
