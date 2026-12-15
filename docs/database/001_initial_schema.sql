-- Hamyar Sang | Database schema v1 (DESIGN / REVIEW COPY)
-- PostgreSQL / Supabase. NOT executed. Review security policies before use.
-- All public tables have RLS enabled, with NO policies in this migration.
-- Thus anon/authenticated API access is denied by default.
-- Apply as a versioned migration only after review and testing.

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role text not null check (role in ('owner','stone_expert','content_editor')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.stone_families (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_fa text not null unique,
  summary text,
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.quarries (
  id uuid primary key default gen_random_uuid(),
  name_fa text not null,
  province text,
  county text,
  locality text,
  latitude numeric(10,7),
  longitude numeric(10,7),
  description text,
  source_note text,
  created_at timestamptz not null default now(),
  check (latitude is null or latitude between -90 and 90),
  check (longitude is null or longitude between -180 and 180)
);

create table public.stones (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.stone_families(id),
  slug text not null unique,
  commercial_name_fa text not null,
  short_description text,
  color_description text,
  pattern_description text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index stones_family_id_idx on public.stones(family_id);

create table public.stone_quarries (
  stone_id uuid not null references public.stones(id) on delete cascade,
  quarry_id uuid not null references public.quarries(id),
  notes text,
  primary key (stone_id, quarry_id)
);
create index stone_quarries_quarry_idx on public.stone_quarries(quarry_id);

create table public.stone_variants (
  id uuid primary key default gen_random_uuid(),
  stone_id uuid not null references public.stones(id),
  sku text unique,
  label_fa text,
  quality_tier text check (quality_tier in ('super','excellent','weak')),
  quality_grade smallint check (quality_grade between 1 and 3),
  cut_type text,
  finish_type text,
  thickness_mm numeric(7,2) check (thickness_mm > 0),
  resin_type text,
  mesh_backing boolean,
  processing_notes text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, stone_id)
);
create index stone_variants_stone_idx on public.stone_variants(stone_id);

create table public.data_sources (
  id uuid primary key default gen_random_uuid(),
  source_kind text not null check (source_kind in ('expert','lab_report','document','market','other')),
  title text not null,
  credited_to text,
  source_url text,
  document_path text,
  observed_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);

create table public.stone_measurements (
  id uuid primary key default gen_random_uuid(),
  stone_id uuid not null references public.stones(id),
  variant_id uuid,
  water_absorption_pct numeric(8,4) check (water_absorption_pct >= 0),
  compressive_strength_mpa numeric(12,3) check (compressive_strength_mpa >= 0),
  flexural_strength_mpa numeric(12,3) check (flexural_strength_mpa >= 0),
  density_kg_m3 numeric(12,3) check (density_kg_m3 >= 0),
  frost_resistance_notes text,
  test_method text,
  sample_reference text,
  tested_on date,
  source_id uuid references public.data_sources(id),
  verification_status text not null default 'unverified'
    check (verification_status in ('unverified','verified','rejected')),
  verified_by uuid references public.admin_users(user_id),
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (variant_id, stone_id) references public.stone_variants(id, stone_id),
  check (water_absorption_pct is not null or compressive_strength_mpa is not null
    or flexural_strength_mpa is not null or density_kg_m3 is not null
    or frost_resistance_notes is not null)
);
create index measurements_stone_idx on public.stone_measurements(stone_id);

create table public.application_categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.application_categories(id),
  code text not null unique,
  label_fa text not null,
  display_order integer not null default 0,
  is_active boolean not null default true,
  check (id is distinct from parent_id)
);
create index application_parent_idx on public.application_categories(parent_id);

create table public.project_types (
  code text primary key,
  label_fa text not null,
  is_active boolean not null default true
);

create table public.climate_zones (
  code text primary key,
  label_fa text not null
);

create table public.stone_application_assessments (
  id uuid primary key default gen_random_uuid(),
  stone_id uuid not null references public.stones(id),
  variant_id uuid,
  application_id uuid not null references public.application_categories(id),
  suitability text not null check (suitability in ('suitable','conditional','unsuitable','unknown')),
  rationale text,
  source_id uuid references public.data_sources(id),
  review_status text not null default 'draft' check (review_status in ('draft','approved','rejected')),
  reviewed_by uuid references public.admin_users(user_id),
  reviewed_at timestamptz,
  foreign key (variant_id, stone_id) references public.stone_variants(id, stone_id)
);
create index stone_application_lookup_idx
  on public.stone_application_assessments(application_id, stone_id);

create table public.stone_climate_assessments (
  id uuid primary key default gen_random_uuid(),
  stone_id uuid not null references public.stones(id),
  variant_id uuid,
  climate_code text not null references public.climate_zones(code),
  suitability text not null check (suitability in ('suitable','conditional','unsuitable','unknown')),
  rationale text,
  source_id uuid references public.data_sources(id),
  review_status text not null default 'draft' check (review_status in ('draft','approved','rejected')),
  reviewed_by uuid references public.admin_users(user_id),
  reviewed_at timestamptz,
  foreign key (variant_id, stone_id) references public.stone_variants(id, stone_id)
);
create index stone_climate_lookup_idx
  on public.stone_climate_assessments(climate_code, stone_id);

-- Append-only price snapshots: history is preserved as new rows, not overwritten.
create table public.stone_price_entries (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.stone_variants(id),
  min_toman bigint not null check (min_toman >= 0),
  max_toman bigint not null check (max_toman >= min_toman),
  basis text not null check (basis in ('per_square_meter','per_piece','whole_lot')),
  payment_terms text,
  market_location text,
  observed_on date not null,
  valid_until date,
  source_id uuid references public.data_sources(id),
  status text not null default 'draft' check (status in ('draft','approved','expired')),
  approved_by uuid references public.admin_users(user_id),
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  check (valid_until is null or valid_until >= observed_on)
);
create index price_entries_variant_date_idx
  on public.stone_price_entries(variant_id, observed_on desc);

create table public.knowledge_articles (
  id uuid primary key default gen_random_uuid(),
  family_id uuid references public.stone_families(id),
  stone_id uuid references public.stones(id),
  slug text not null unique,
  title_fa text not null,
  excerpt text,
  body_markdown text not null default '',
  seo_title text,
  seo_description text,
  status text not null default 'draft' check (status in ('draft','review','published','archived')),
  author_id uuid references public.admin_users(user_id),
  reviewed_by uuid references public.admin_users(user_id),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (num_nonnulls(family_id, stone_id) = 1)
);
create index knowledge_articles_family_idx on public.knowledge_articles(family_id);
create index knowledge_articles_stone_idx on public.knowledge_articles(stone_id);

create table public.article_source_links (
  article_id uuid not null references public.knowledge_articles(id) on delete cascade,
  source_id uuid not null references public.data_sources(id),
  section_anchor text,
  primary key (article_id, source_id)
);
create index article_source_links_source_idx on public.article_source_links(source_id);

create table public.grading_guidelines (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.stone_families(id),
  quality_tier text not null check (quality_tier in ('super','excellent','weak')),
  quality_grade smallint not null check (quality_grade between 1 and 3),
  version integer not null default 1 check (version >= 1),
  criteria_markdown text not null,
  source_id uuid references public.data_sources(id),
  status text not null default 'draft' check (status in ('draft','approved','retired')),
  reviewed_by uuid references public.admin_users(user_id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (family_id, quality_tier, quality_grade, version)
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  mime_type text,
  alt_text_fa text not null,
  caption_fa text,
  photographer_credit text,
  usage_rights text,
  uploaded_by uuid references public.admin_users(user_id),
  created_at timestamptz not null default now()
);

create table public.media_placements (
  id uuid primary key default gen_random_uuid(),
  media_id uuid not null references public.media_assets(id) on delete cascade,
  family_id uuid references public.stone_families(id) on delete cascade,
  stone_id uuid references public.stones(id) on delete cascade,
  variant_id uuid references public.stone_variants(id) on delete cascade,
  article_id uuid references public.knowledge_articles(id) on delete cascade,
  placement text not null default 'gallery',
  position integer not null default 0,
  check (num_nonnulls(family_id, stone_id, variant_id, article_id) = 1)
);
create index media_placements_article_idx on public.media_placements(article_id);
create index media_placements_stone_idx on public.media_placements(stone_id);

-- Expert rules are reviewed and versioned, never interpreted as uncontrolled AI instructions.
create table public.expert_rules (
  id uuid primary key default gen_random_uuid(),
  rule_code text not null,
  version integer not null default 1 check (version >= 1),
  title_fa text not null,
  application_id uuid references public.application_categories(id),
  climate_code text references public.climate_zones(code),
  conditions jsonb not null default '{}'::jsonb,
  outcome jsonb not null default '{}'::jsonb,
  rationale text not null,
  source_id uuid references public.data_sources(id),
  status text not null default 'draft' check (status in ('draft','approved','retired')),
  reviewed_by uuid references public.admin_users(user_id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (rule_code, version)
);

create table public.project_requests (
  id uuid primary key default gen_random_uuid(),
  province text not null,
  city text not null,
  climate_code text references public.climate_zones(code),
  project_type_code text not null references public.project_types(code),
  application_section_id uuid not null references public.application_categories(id),
  application_detail_id uuid references public.application_categories(id),
  budget_min_toman bigint check (budget_min_toman >= 0),
  budget_max_toman bigint check (budget_max_toman >= 0),
  budget_basis text check (budget_basis in ('per_square_meter','whole_project')),
  request_status text not null default 'draft'
    check (request_status in ('draft','submitted','in_review','closed')),
  created_at timestamptz not null default now(),
  check (budget_min_toman is null or budget_max_toman is null
    or budget_min_toman <= budget_max_toman),
  check ((budget_min_toman is null and budget_max_toman is null) or budget_basis is not null)
);

-- PII separate: never expose contact details via public read policies.
create table public.request_contacts (
  request_id uuid primary key references public.project_requests(id) on delete cascade,
  contact_name text,
  phone_e164 text,
  consent_recorded_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.recommendations (
  id uuid primary key default gen_random_uuid(),
  project_request_id uuid not null references public.project_requests(id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending','processing','completed','failed')),
  engine_version text,
  expert_summary text,
  model_provider text,
  model_name text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);
create index recommendations_request_idx on public.recommendations(project_request_id);

create table public.recommendation_items (
  id uuid primary key default gen_random_uuid(),
  recommendation_id uuid not null references public.recommendations(id) on delete cascade,
  stone_id uuid not null references public.stones(id),
  variant_id uuid,
  rank integer not null check (rank >= 1),
  score numeric(6,2) check (score between 0 and 100),
  reasons text[] not null default '{}',
  warnings text[] not null default '{}',
  evidence_notes text,
  foreign key (variant_id, stone_id) references public.stone_variants(id, stone_id),
  unique (recommendation_id, rank)
);

create table public.audit_events (
  id bigint generated always as identity primary key,
  actor_id uuid references public.admin_users(user_id),
  entity_table text not null,
  entity_id uuid,
  operation text not null,
  changed_fields jsonb,
  recorded_at timestamptz not null default now()
);

-- Deny-by-default API policy baseline. Access policies belong in a separate,
-- tested migration. No anon/authenticated write or read policies here.
do $$
declare tbl record;
begin
  for tbl in
    select tablename from pg_tables
    where schemaname = 'public'
      and tablename in (
        'admin_users','stone_families','quarries','stones','stone_quarries',
        'stone_variants','data_sources','stone_measurements',
        'application_categories','project_types','climate_zones','stone_application_assessments',
        'stone_climate_assessments','stone_price_entries','knowledge_articles',
        'article_source_links','grading_guidelines','media_assets','media_placements',
        'expert_rules','project_requests',
        'request_contacts','recommendations','recommendation_items','audit_events'
      )
  loop
    execute format('alter table public.%I enable row level security', tbl.tablename);
  end loop;
end $$;

-- NOTE: Seed data and validated RLS policies are deliberately NOT included.
-- NOTE: Run migrations against a disposable test project before any production environment.
