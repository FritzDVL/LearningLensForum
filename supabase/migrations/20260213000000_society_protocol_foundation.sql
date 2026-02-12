-- Society Protocol Forum: Foundation Migration
-- This migration sets up the core Section/Category structure

-- 1. ROOT CATEGORIES (The main forum sections)
CREATE TABLE IF NOT EXISTS root_categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    lens_group_address TEXT UNIQUE NOT NULL,
    is_gated BOOLEAN DEFAULT FALSE,
    is_encrypted BOOLEAN DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- 2. SUB-CATEGORIES (The feeds within sections)
CREATE TABLE IF NOT EXISTS sub_categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    root_category_id UUID NOT NULL REFERENCES root_categories(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    lens_feed_address TEXT UNIQUE NOT NULL,
    topics_count INTEGER DEFAULT 0 NOT NULL,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- 3. TOPICS (The threads)
CREATE TABLE IF NOT EXISTS topics (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    sub_category_id UUID NOT NULL REFERENCES sub_categories(id) ON DELETE CASCADE,
    root_post_id TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    summary TEXT,
    author_address TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    replies_count INTEGER DEFAULT 0 NOT NULL,
    is_pinned BOOLEAN DEFAULT FALSE,
    is_locked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- 4. REPLIES
CREATE TABLE IF NOT EXISTS topic_replies (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
    post_id TEXT UNIQUE NOT NULL,
    author_address TEXT NOT NULL,
    content_preview TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_sub_categories_root_id ON sub_categories(root_category_id);
CREATE INDEX IF NOT EXISTS idx_topics_sub_cat_id ON topics(sub_category_id);
CREATE INDEX IF NOT EXISTS idx_topics_slug ON topics(slug);
CREATE INDEX IF NOT EXISTS idx_replies_topic_id ON topic_replies(topic_id);

-- RLS POLICIES (Read-only for public by default, managed by admin services)
ALTER TABLE root_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE sub_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE topic_replies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public Read Access" ON root_categories FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON sub_categories FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON topics FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON topic_replies FOR SELECT USING (true);
