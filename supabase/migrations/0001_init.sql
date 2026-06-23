-- 0001_init.sql
-- Database schema for GrowthPilot AI Operating System

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. WORKSPACES
create table if nulls distinct public.workspaces (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  owner_id uuid, -- Reference auth.users, will add FK after profiles
  plan text not null default 'starter', -- starter, growth, professional, agency, enterprise
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. PROFILES
create table if nulls distinct public.profiles (
  id uuid primary key, -- FK auth.users
  workspace_id uuid references public.workspaces(id) on delete set null,
  full_name text,
  email text,
  role text default 'member', -- owner, admin, member
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Complete workspaces foreign key to profiles/auth.users
alter table public.workspaces add constraint fk_workspaces_owner foreign key (owner_id) references public.profiles(id) on delete set null;

-- 3. WEBSITES
create table if nulls distinct public.websites (
  id uuid default gen_random_uuid() primary key,
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
  url text not null,
  business_summary text,
  services jsonb default '[]'::jsonb,
  target_audience text,
  location text,
  scraped_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. SEO REPORTS
create table if nulls distinct public.seo_reports (
  id uuid default gen_random_uuid() primary key,
  website_id uuid references public.websites(id) on delete cascade not null,
  seo_score integer default 0 not null,
  meta_title_suggestions jsonb default '[]'::jsonb,
  meta_description_suggestions jsonb default '[]'::jsonb,
  keywords jsonb default '[]'::jsonb,
  long_tail_keywords jsonb default '[]'::jsonb,
  blog_opportunities jsonb default '[]'::jsonb,
  competitor_keywords jsonb default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. AEO REPORTS
create table if nulls distinct public.aeo_reports (
  id uuid default gen_random_uuid() primary key,
  website_id uuid references public.websites(id) on delete cascade not null,
  aeo_score integer default 0 not null,
  ai_search_visibility_score integer default 0 not null,
  faq_database jsonb default '[]'::jsonb,
  answer_snippets jsonb default '[]'::jsonb,
  schema_recommendations jsonb default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. CONTENT CALENDAR
create table if nulls distinct public.content_calendar (
  id uuid default gen_random_uuid() primary key,
  website_id uuid references public.websites(id) on delete cascade not null,
  day_number integer not null,
  post_topic text not null,
  caption text,
  cta text,
  hashtags jsonb default '[]'::jsonb,
  best_posting_time text,
  platform text not null, -- instagram, facebook
  type text not null, -- post, reel, story
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. BLOG IDEAS
create table if nulls distinct public.blog_ideas (
  id uuid default gen_random_uuid() primary key,
  website_id uuid references public.websites(id) on delete cascade not null,
  title text not null,
  summary text,
  target_keyword text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. SOCIAL POSTS
create table if nulls distinct public.social_posts (
  id uuid default gen_random_uuid() primary key,
  website_id uuid references public.websites(id) on delete cascade not null,
  platform text not null,
  headline text,
  visual_idea text,
  caption text,
  cta text,
  status text not null default 'draft', -- draft, scheduled, published
  scheduled_date text,
  scheduled_time text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. INQUIRIES
create table if nulls distinct public.inquiries (
  id uuid default gen_random_uuid() primary key,
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
  platform text not null, -- instagram, facebook
  customer_name text,
  message text,
  ai_reply text,
  reply_confidence_score integer default 0 not null,
  lead_intent_score integer default 0 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. LEADS
create table if nulls distinct public.leads (
  id uuid default gen_random_uuid() primary key,
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
  inquiry_id uuid references public.inquiries(id) on delete set null,
  name text,
  message text,
  platform text,
  status text not null default 'new', -- new, interested, hot_lead, booked
  timestamp timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. ANALYTICS SNAPSHOTS
create table if nulls distinct public.analytics_snapshots (
  id uuid default gen_random_uuid() primary key,
  workspace_id uuid references public.workspaces(id) on delete cascade not null,
  seo_score integer default 0 not null,
  aeo_score integer default 0 not null,
  posts_generated integer default 0 not null,
  scheduled_posts integer default 0 not null,
  leads_generated integer default 0 not null,
  ai_replies_sent integer default 0 not null,
  snapshot_date date default current_date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 12. INDEXES FOR PERFORMANCE
create index idx_profiles_workspace_id on public.profiles(workspace_id);
create index idx_websites_workspace_id on public.websites(workspace_id);
create index idx_seo_reports_website_id on public.seo_reports(website_id);
create index idx_aeo_reports_website_id on public.aeo_reports(website_id);
create index idx_content_calendar_website_id on public.content_calendar(website_id);
create index idx_blog_ideas_website_id on public.blog_ideas(website_id);
create index idx_social_posts_website_id on public.social_posts(website_id);
create index idx_inquiries_workspace_id on public.inquiries(workspace_id);
create index idx_leads_workspace_id on public.leads(workspace_id);
create index idx_analytics_snapshots_workspace_id on public.analytics_snapshots(workspace_id);

-- 13. AUTOMATED UPDATED_AT TRIGGER
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger tr_workspaces_updated_at before update on public.workspaces for each row execute function public.update_updated_at_column();
create trigger tr_profiles_updated_at before update on public.profiles for each row execute function public.update_updated_at_column();
create trigger tr_websites_updated_at before update on public.websites for each row execute function public.update_updated_at_column();
create trigger tr_seo_reports_updated_at before update on public.seo_reports for each row execute function public.update_updated_at_column();
create trigger tr_aeo_reports_updated_at before update on public.aeo_reports for each row execute function public.update_updated_at_column();
create trigger tr_content_calendar_updated_at before update on public.content_calendar for each row execute function public.update_updated_at_column();
create trigger tr_blog_ideas_updated_at before update on public.blog_ideas for each row execute function public.update_updated_at_column();
create trigger tr_social_posts_updated_at before update on public.social_posts for each row execute function public.update_updated_at_column();
create trigger tr_inquiries_updated_at before update on public.inquiries for each row execute function public.update_updated_at_column();
create trigger tr_leads_updated_at before update on public.leads for each row execute function public.update_updated_at_column();

-- 14. ROW LEVEL SECURITY (RLS)
alter table public.workspaces enable row level security;
alter table public.profiles enable row level security;
alter table public.websites enable row level security;
alter table public.seo_reports enable row level security;
alter table public.aeo_reports enable row level security;
alter table public.content_calendar enable row level security;
alter table public.blog_ideas enable row level security;
alter table public.social_posts enable row level security;
alter table public.inquiries enable row level security;
alter table public.leads enable row level security;
alter table public.analytics_snapshots enable row level security;

-- RLS Policies helpers
-- In a multi-tenant DB, a user can access data if it matches their workspace_id in profiles.
-- We declare policies mapping these permissions.

create policy select_workspace on public.workspaces
  for all using (
    id in (select workspace_id from public.profiles where id = auth.uid())
  );

create policy select_profile on public.profiles
  for all using (
    id = auth.uid() or workspace_id in (select workspace_id from public.profiles where id = auth.uid())
  );

create policy website_access on public.websites
  for all using (
    workspace_id in (select workspace_id from public.profiles where id = auth.uid())
  );

create policy seo_report_access on public.seo_reports
  for all using (
    website_id in (
      select id from public.websites where workspace_id in (
        select workspace_id from public.profiles where id = auth.uid()
      )
    )
  );

create policy aeo_report_access on public.aeo_reports
  for all using (
    website_id in (
      select id from public.websites where workspace_id in (
        select workspace_id from public.profiles where id = auth.uid()
      )
    )
  );

create policy content_calendar_access on public.content_calendar
  for all using (
    website_id in (
      select id from public.websites where workspace_id in (
        select workspace_id from public.profiles where id = auth.uid()
      )
    )
  );

create policy blog_ideas_access on public.blog_ideas
  for all using (
    website_id in (
      select id from public.websites where workspace_id in (
        select workspace_id from public.profiles where id = auth.uid()
      )
    )
  );

create policy social_posts_access on public.social_posts
  for all using (
    website_id in (
      select id from public.websites where workspace_id in (
        select workspace_id from public.profiles where id = auth.uid()
      )
    )
  );

create policy inquiries_access on public.inquiries
  for all using (
    workspace_id in (select workspace_id from public.profiles where id = auth.uid())
  );

create policy leads_access on public.leads
  for all using (
    workspace_id in (select workspace_id from public.profiles where id = auth.uid())
  );

create policy analytics_snapshots_access on public.analytics_snapshots
  for all using (
    workspace_id in (select workspace_id from public.profiles where id = auth.uid())
  );

-- 15. AUTOMATIC SIGNUP TRIGGER (CREATE WORKSPACE & PROFILE)
-- This function handles auto-creation of a workspace and a user profile upon user signup in Supabase Auth.
create or replace function public.handle_new_user()
returns trigger as $$
declare
  default_workspace_id uuid;
begin
  -- Create a new default workspace
  insert into public.workspaces (name, plan)
  values ('Default Workspace', 'starter')
  returning id into default_workspace_id;

  -- Create a profile for the user linking them to their default workspace
  insert into public.profiles (id, workspace_id, full_name, email, role)
  values (
    new.id,
    default_workspace_id,
    coalesce(new.raw_user_meta_data->>'full_name', 'User'),
    new.email,
    'owner'
  );

  -- Set owner of the workspace to the newly created profile
  update public.workspaces
  set owner_id = new.id
  where id = default_workspace_id;

  return new;
end;
$$ language plpgsql security definer;

-- Trigger to run handle_new_user() when a user is created in auth.users
-- Un-comment/run in Supabase when connecting auth.users:
-- create trigger on_auth_user_created
--   after insert on auth.users
--   for each row execute procedure public.handle_new_user();
