# Proposed Database Model (Refactored)

This refactor replaces the decentralized "Community" sprawl with the structured "Section/Category" model required for the Society Protocol Forum.

## 1. Primary Sections Table

Maps to the Root **Lens Groups** (e.g., General, Technical).

```sql
-- FILE: supabase/migrations/20260212_create_sections_table.sql
CREATE TABLE sections (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  lens_group_address TEXT UNIQUE NOT NULL, -- Target Lens Primitive
  is_gated BOOLEAN DEFAULT FALSE,
  is_encrypted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_sections_lens_group_address ON sections(lens_group_address);
```

## 2. Categories Table

Maps to **Lens Feeds** within those Groups.

```sql
-- FILE: supabase/migrations/20260212_create_categories_table.sql
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  section_id UUID NOT NULL REFERENCES sections(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  lens_feed_address TEXT UNIQUE NOT NULL, -- Target Lens Primitive
  topics_count INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_categories_section_id ON categories(section_id);
```

## 3. Topics Table (Formerly Community Threads)

Maps to **Lens Articles** (Posts).

```sql
-- FILE: supabase/migrations/20260212_create_topics_table.sql
CREATE TABLE topics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  root_post_id TEXT UNIQUE NOT NULL, -- Target Lens Primitive
  title TEXT NOT NULL,
  summary TEXT,
  author TEXT NOT NULL, -- Lens Account Address
  slug TEXT UNIQUE NOT NULL,
  replies_count INTEGER DEFAULT 0 NOT NULL,
  visible BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_topics_category_id ON topics(category_id);
CREATE INDEX idx_topics_slug ON topics(slug);
```
