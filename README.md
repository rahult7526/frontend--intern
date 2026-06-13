# Lumina Learning Dashboard

A production-focused student learning dashboard built with Next.js 14, strict
TypeScript, Tailwind CSS, Framer Motion, Lucide, and Supabase.

## Setup

```bash
git clone <repository-url>
cd learning-dashboard
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Without Supabase credentials, the app uses the
same four demo courses as the seed file so the interface remains previewable.

## Supabase Setup

1. Create a Supabase project.
2. Open the SQL editor and run [`supabase/seed.sql`](supabase/seed.sql).
3. Copy `.env.example` to `.env.local`.
4. Add the project URL and anonymous key from Supabase project settings.

The local environment file is gitignored. Never commit real credentials.

## Architecture

The page is a React Server Component and performs the course query on the
server. This keeps Supabase access and initial data work outside the browser,
reduces client JavaScript, and sends render-ready course data to the UI.

Interactive boundaries stay narrow. Course progress, activity, streak, and
navigation components are client components because they use Framer Motion or
state. Static structure and data orchestration remain server-rendered.

## Animation Decisions

Tile entrances use a 0.1 second stagger and a spring with stiffness 300 and
damping 20. It feels responsive without a long decorative delay. Hover effects
only animate transforms, opacity, border color, and shadow.

The active navigation background uses `layoutId`, allowing one highlight to
move between items with spring continuity. Progress bars use a motion value and
transform it into a percentage width, keeping the animation declarative.

## Responsive Strategy

- Mobile: one-column content with a fixed bottom navigation bar.
- Tablet: two-column grid and an automatically icon-only sidebar.
- Desktop: three-column bento grid and an expandable sidebar.

Tailwind breakpoints handle these states without runtime viewport detection,
which prevents hydration mismatches and layout flashes.

## Challenges and Solutions

**Server data with interactive cards:** Course records cross the server/client
boundary as typed serializable objects. Only the visual behavior hydrates.

**Missing development credentials:** A typed local dataset mirrors the SQL seed
when environment variables are absent. Configured deployments always query
Supabase, while failed database requests log the error and return an empty list.

**Dense content across screen sizes:** The bento layout uses explicit column
spans and a mobile-first grid. Navigation changes form at the `md` breakpoint,
leaving course content readable without horizontal compression.
