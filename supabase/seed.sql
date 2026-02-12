-- Seed Data for Society Protocol Forum
-- Populates the initial hierarchy from ExampleUI.md

DO $$
DECLARE
    gen_soc_id UUID;
    partner_id UUID;
    levels_id UUID;
    tech_id UUID;
    other_id UUID;
    local_id UUID;
BEGIN
    -- 1. Create Root Categories
    INSERT INTO root_categories (name, description, lens_group_address, display_order)
    VALUES ('GENERAL DISCUSSION', 'Society Protocol Discussion & Help', '0x1111111111111111111111111111111111111111', 1)
    RETURNING id INTO gen_soc_id;

    INSERT INTO root_categories (name, description, lens_group_address, display_order)
    VALUES ('PARTNER COMMUNITIES', 'Discussion about SP partner communities and social proof', '0x2222222222222222222222222222222222222222', 2)
    RETURNING id INTO partner_id;

    INSERT INTO root_categories (name, description, lens_group_address, display_order)
    VALUES ('FUNCTIONS (VALUE SYSTEM)', 'Economic Game Theory, Levels, and Parenting', '0x3333333333333333333333333333333333333333', 3)
    RETURNING id INTO levels_id;

    -- THE GATED SECTION
    INSERT INTO root_categories (name, description, lens_group_address, is_gated, is_encrypted, display_order)
    VALUES ('SOCIETY PROTOCOL TECHNICAL SECTION', 'Architecture, Proof of Hunt, and Cryptography', '0x4444444444444444444444444444444444444444', TRUE, TRUE, 4)
    RETURNING id INTO tech_id;

    INSERT INTO root_categories (name, description, lens_group_address, display_order)
    VALUES ('OTHER TOPICS', 'Meta, Politics, and Off-topic', '0x5555555555555555555555555555555555555555', 5)
    RETURNING id INTO other_id;

    INSERT INTO root_categories (name, description, lens_group_address, display_order)
    VALUES ('LOCAL', 'Various Languages for regions', '0x6666666666666666666666666666666666666666', 6)
    RETURNING id INTO local_id;

    -- 2. Create Sub-Categories (General)
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (gen_soc_id, 'Beginners & Help', '0x11110001...'),
    (gen_soc_id, 'Web4 Concepts', '0x11110002...'),
    (gen_soc_id, 'Web3 Outpost', '0x11110003...'),
    (gen_soc_id, 'DAO Governance', '0x11110004...');

    -- 3. Create Sub-Categories (Technical - Gated)
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (tech_id, 'General Architecture Discussion', '0x44440001...'),
    (tech_id, 'State Machine', '0x44440002...'),
    (tech_id, 'Account System', '0x44440003...'),
    (tech_id, 'Consensus (Proof of Hunt)', '0x44440004...'),
    (tech_id, 'Security', '0x44440005...'),
    (tech_id, 'Cryptography', '0x44440006...');

    -- 4. Create Sub-Categories (Functions)
    INSERT INTO sub_categories (root_category_id, name, lens_feed_address) VALUES 
    (levels_id, 'Economic Game Theory', '0x33330001...'),
    (levels_id, 'Parenting', '0x33330002...'),
    (levels_id, 'Hunting', '0x33330003...');

END $$;
