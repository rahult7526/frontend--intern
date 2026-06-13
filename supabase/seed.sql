create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress between 0 and 100),
  icon_name text not null,
  created_at timestamptz default now()
);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code'),
  ('Machine Learning Fundamentals', 48, 'Brain'),
  ('Python for Data Science', 91, 'Terminal'),
  ('System Design & Architecture', 32, 'Globe');
